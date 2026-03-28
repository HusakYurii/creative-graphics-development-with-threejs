
import { PerspectiveCamera, Vector2, WebGLRenderer } from 'three';

interface ResizeDimensions {
    screenWidth: number;
    screenHeight: number;
    canvasWidth: number;
    canvasHeight: number;
}

type ResizeCallback = (dims: ResizeDimensions) => void;

interface Dependencies {
    useResizeWithFOVAdjustments?: boolean;
    renderer: WebGLRenderer;
    camera: PerspectiveCamera;
    onUpdate?: (callback: (deltaMS: number) => void) => () => void;
}

interface ResizerAPI {
    onResize: (callback: ResizeCallback) => () => void;
}
export const useResize = (props: Dependencies): ResizerAPI => {
    const { camera, renderer, onUpdate, useResizeWithFOVAdjustments } = props;
    const resizeListeners = new Set<ResizeCallback>();

    const onResize = (callback: ResizeCallback) => {
        resizeListeners.add(callback);
        return () => resizeListeners.delete(callback);
    };

    const updateRendererAndDispatchEvents = (screenWidth: number, screenHeight: number) => {
        renderer.setSize(screenWidth, screenHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Use a Vector2 to capture the ACTUAL buffer size
        const bufferSize = new Vector2();
        renderer.getDrawingBufferSize(bufferSize);

        const dimensions: ResizeDimensions = {
            screenWidth,                    // window.innerWidth
            screenHeight,                   // window.innerHeight
            canvasWidth: bufferSize.width,  // Actual pixels (e.g., 2000px)
            canvasHeight: bufferSize.height // Actual pixels (e.g., 1600px)
        };

        resizeListeners.forEach(cb => cb(dimensions));
    }
    // this one will make the renderer update its data based on width and height
    const handleResizeWithFOVAdjustments = () => {
        const screenWidth = Math.floor(window.innerWidth);
        const screenHeight = Math.floor(window.innerHeight);
        const aspect = screenWidth / screenHeight;

        // 1. Update the Aspect Ratio
        camera.aspect = aspect;

        // 2. Adjust FOV to prevent horizontal cropping (Hor+ Scaling)
        // Let's say 75 is your "ideal" FOV for a desktop aspect ratio
        const initialFOV = 75;

        if (aspect < 1) {
            // Window is portrait (skinny)
            // Increase FOV so objects "shrink" to fit horizontally
            camera.fov = initialFOV / aspect;
        } else {
            // Window is landscape
            camera.fov = initialFOV;
        }

        camera.updateProjectionMatrix();

        // ... rest of your renderer logic
        updateRendererAndDispatchEvents(screenWidth, screenHeight)

    };

    // classic resize
    const handleClassicResize = () => {
        const screenWidth = Math.floor(window.innerWidth);
        const screenHeight = Math.floor(window.innerHeight);

        camera.aspect = screenWidth / screenHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(screenWidth, screenHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        updateRendererAndDispatchEvents(screenWidth, screenHeight);
    };

    const handleResize = () => {
        if (useResizeWithFOVAdjustments) {
            handleResizeWithFOVAdjustments();
        } else {
            handleClassicResize();
        }
    }

    if (onUpdate) {
        let needUpdate = false;
        let timeEllapsed = 0;

        const unsubscribe = onUpdate((ms) => {
            if (!needUpdate) {
                return;
            }
            timeEllapsed += ms;
            if (timeEllapsed >= 100) {
                handleResize();
                needUpdate = false;
                timeEllapsed = 0;
            }
        })

        const resize = () => {
            needUpdate = true;
            timeEllapsed = 0;
        }

        window.addEventListener('resize', resize);
    }
    else {
        window.addEventListener('resize', handleResize);
    }

    handleResize();

    return {
        onResize
    }
}