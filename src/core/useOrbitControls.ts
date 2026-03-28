import { PerspectiveCamera, WebGLRenderer } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Defining the shape of the App based on your previous file
interface Dependencies {
    camera: PerspectiveCamera;
    renderer: WebGLRenderer;
    onUpdate: (callback: (deltaMS: number) => void) => () => void;
}

interface OrbitControlsAPI {
    controls: OrbitControls;
    enable: () => void;
    disable: () => void;
    dispose: () => void;
}
export function useOrbitControls(app: Dependencies): OrbitControlsAPI {
    const controls = new OrbitControls(app.camera, app.renderer.domElement);

    // Smooth out the movement (optional but highly recommended)
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // We subscribe to the update loop so damping works correctly
    const unsubscribeUpdate = app.onUpdate(() => {
        if (controls.enabled) {
            controls.update();
        }
    });

    const enable = () => {
        controls.enabled = true;
    };

    const disable = () => {
        controls.enabled = false;
    };

    const dispose = () => {
        controls.dispose();
        unsubscribeUpdate();
    }

    return {
        controls, // Exporting the raw instance in case you need to tweak limits
        enable,
        disable,
        dispose
    };
}