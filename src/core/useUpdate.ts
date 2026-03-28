
import { Clock, PerspectiveCamera, Scene, WebGLRenderer } from 'three';


type UpdateCallback = (deltaMS: number) => void;
type UnsubscribeCallback = () => void;

interface Dependencies {
    renderer: WebGLRenderer;
    camera: PerspectiveCamera;
    scene: Scene;
}

interface UpdaterAPI {
    onUpdate: (callback: UpdateCallback) => UnsubscribeCallback;
}
export const useUpdate = ({ camera, renderer, scene }: Dependencies): UpdaterAPI => {
    // --- State & Callbacks ---
    const updateListeners = new Set<UpdateCallback>();

    const clock = new Clock();

    const onUpdate = (callback: UpdateCallback) => {
        updateListeners.add(callback);
        return () => updateListeners.delete(callback);
    };

    // --- Animation Loop ---
    const tick = () => {
        const deltaMS = clock.getDelta() * 1000;
        updateListeners.forEach(cb => cb(deltaMS));
        renderer.render(scene, camera);
        window.requestAnimationFrame(tick);
    };
    tick();

    return {
        onUpdate
    }

}