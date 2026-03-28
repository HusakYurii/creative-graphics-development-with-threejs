import { createApp } from './createApp';
import { useOrbitControls } from './useOrbitControls';
import * as THREE from 'three';
import { useResize } from './useResize';
import { useUpdate } from './useUpdate';
import { useLights } from './useLights';

// 1. Setup the core
const app = createApp({
    backgroundColor: 0x0a0a0a,
    cameraPosition: new THREE.Vector3(0, 5, 10)
});
const updater = useUpdate(app);
const resizer = useResize({ ...app, ...updater, useResizeWithFOVAdjustments: false });

// 2. Add Orbit Controls
const orbitControls = useOrbitControls({ ...app, ...updater });
// 3. Add lights
const { directionalLight, ambientLight } = useLights(app)
// 4. Add a visual helper so you can see the rotation
const grid = new THREE.GridHelper(10, 10);
app.scene.add(grid);

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(),
    new THREE.MeshLambertMaterial()
);
cube.position.set(0, 1, 0);
cube.castShadow = true;
cube.receiveShadow = true;
app.scene.add(cube);
app.camera.lookAt(cube.position);

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshLambertMaterial({ color: 'green' })
);
plane.receiveShadow = true;
plane.rotation.set(-Math.PI / 2, 0, 0);
app.scene.add(plane);


resizer.onResize((sizes) => {
    // console.log(sizes)
});

updater.onUpdate((deltaMS) => {
    // console.log(deltaMS)
});

