import {
    type Vector3Like,
    Scene,
    PerspectiveCamera,
    WebGLRenderer,
    Color,
} from 'three';

interface Deoendenceis {
    canvas?: HTMLCanvasElement;
    backgroundColor?: number;
    cameraPosition?: Vector3Like;
}

interface ApplicationAPI {
    scene: Scene;
    camera: PerspectiveCamera;
    renderer: WebGLRenderer;
}

export function createApp(params: Deoendenceis = {}): ApplicationAPI {
    // --- Core Setup ---
    const scene = new Scene();
    scene.background = new Color(params.backgroundColor ?? 0x111111);

    const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    if (params.cameraPosition) {
        camera.position.copy(params.cameraPosition);
    }

    const canvas = params.canvas ?? document.createElement('canvas');
    if (!canvas.parentElement) document.body.appendChild(canvas);

    const renderer = new WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    return { scene, camera, renderer };
}