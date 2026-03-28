import {
    type Vector3Like,
    type Scene,
    type WebGLRenderer,
    AmbientLight,
    DirectionalLight,
    PCFSoftShadowMap,
    type Vector2Like,
    Vector2,
} from 'three';

interface Deoendenceis {
    scene: Scene;
    renderer: WebGLRenderer;
    ambientLight?: {
        color: number;
        intensity: number;
    };
    directionalLight?: {
        color: number;
        intensity: number;
        position: Vector3Like;
    };
    shadowConfig?: {
        top: number;
        bottom: number;
        left: number;
        right: number;
        near: number;
        far: number;
        mapSize: Vector2Like;
    }
}

interface LightsAPI {
    ambientLight: AmbientLight;
    directionalLight: DirectionalLight;
}

const DEFAULT_CONFIG: Required<Omit<Deoendenceis, 'scene' | 'renderer'>> = {
    ambientLight: {
        color: 0xa2d7fa,
        intensity: 0.5,
    },
    directionalLight: {
        color: 0xf1f584,
        intensity: 2,
        position: { x: 3, y: 10, z: 10 }
    },
    shadowConfig: {
        top: 2,
        bottom: -2,
        left: -2,
        right: 2,
        near: 0.1,
        far: 20,
        mapSize: { x: 512, y: 512 }
    }
}

export function useLights({ scene, renderer, ...config }: Deoendenceis): LightsAPI {
    const mergedConfig = { ...DEFAULT_CONFIG, ...config };

    const ambientLight = new AmbientLight(
        mergedConfig.ambientLight.color,
        mergedConfig.ambientLight.intensity
    );
    scene.add(ambientLight);

    const directionalLight = new DirectionalLight(
        mergedConfig.directionalLight.color,
        mergedConfig.directionalLight.intensity
    );

    directionalLight.castShadow = true;
    directionalLight.shadow.camera.top = mergedConfig.shadowConfig.top;
    directionalLight.shadow.camera.bottom = mergedConfig.shadowConfig.bottom;
    directionalLight.shadow.camera.left = mergedConfig.shadowConfig.left;
    directionalLight.shadow.camera.right = mergedConfig.shadowConfig.right;
    directionalLight.shadow.camera.near = mergedConfig.shadowConfig.near;
    directionalLight.shadow.camera.far = mergedConfig.shadowConfig.far;
    directionalLight.shadow.mapSize = new Vector2(
        mergedConfig.shadowConfig.mapSize.x,
        mergedConfig.shadowConfig.mapSize.y,
    )
    directionalLight.position.copy(mergedConfig.directionalLight.position);


    scene.add(directionalLight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;

    return { ambientLight, directionalLight };
}