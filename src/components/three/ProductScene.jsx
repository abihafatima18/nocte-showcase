import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import Bottle from './Bottle.jsx';
import { sample } from '../../utils/math.js';

// Camera and explode keyframes, keyed by scroll progress (0 to 1).
// Panel centres sit at 0.125, 0.375, 0.625 and 0.875.
const DIST_KEYS = [[0, 7.4], [0.125, 7.0], [0.375, 5.8], [0.625, 5.6], [0.76, 5.6], [0.84, 5.6], [1, 6.8]];
const HEIGHT_KEYS = [[0, 0.4], [0.125, 0.5], [0.375, 1.0], [0.625, 0.4], [0.76, 0.4], [0.84, 0.8], [1, 1.2]];
const LOOK_Y = 0.4;
const EXPLODE_KEYS = [[0, 0], [0.5, 0], [0.6, 1], [0.76, 1], [0.84, 0], [1, 0]];
// Narrow screens only: the camera pulls back and the bottle rises through the scroll,
// so every copy panel has clear space below the bottle and the header stays clear above it.
const NARROW_ZOOM_KEYS = [[0, 1], [0.5, 1], [0.56, 1.5], [1, 1.5]];
const NARROW_LIFT_KEYS = [[0, 0.8], [0.5, 0.8], [0.56, 0.95], [0.84, 1.3], [1, 1.3]];

// Lights the glass with a built-in room environment. Nothing is fetched over the network.
function LocalEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    return () => {
      scene.environment = null;
      envTexture.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

// Reads scroll progress each frame, damps toward the keyframes, then moves the camera and bottle.
function Rig({ progressRef, stateRef, onReady, children }) {
  const group = useRef(null);
  const current = useRef({ dist: 6.5, height: 0.4, rot: 0, explode: 0, zoom: 1, lift: 0.8 });
  const frames = useRef(0);

  useFrame((state, dt) => {
    const p = progressRef.current;
    const c = current.current;
    const k = 1 - Math.exp(-dt * 5);

    c.dist += (sample(DIST_KEYS, p) - c.dist) * k;
    c.height += (sample(HEIGHT_KEYS, p) - c.height) * k;
    c.explode += (sample(EXPLODE_KEYS, p) - c.explode) * k;
    c.rot += (p * Math.PI * 3 - c.rot) * k;
    c.zoom += (sample(NARROW_ZOOM_KEYS, p) - c.zoom) * k;
    c.lift += (sample(NARROW_LIFT_KEYS, p) - c.lift) * k;

    // Wide screens: the bottle sits right of centre, leaving room for the copy on the left.
    // The offset scales with distance so it stays in the right half at every zoom level.
    // Narrow screens: the camera pulls back and the bottle rises, so the copy panel never covers it.
    const wide = state.size.width >= 768;
    state.camera.position.set(0, c.height, wide ? c.dist : c.dist * c.zoom);
    state.camera.lookAt(0, LOOK_Y, 0);

    group.current.rotation.y = c.rot;
    group.current.position.set(wide ? 0.15 * c.dist : 0, wide ? 0 : c.lift, 0);
    group.current.scale.setScalar(wide ? 1 : 0.7);

    stateRef.current.explode = c.explode;

    // Report ready after two rendered frames, once shaders have compiled.
    frames.current += 1;
    if (frames.current === 2) onReady?.();
  });

  return <group ref={group}>{children}</group>;
}

export default function ProductScene({ progressRef, variant, onReady, frameloop }) {
  const stateRef = useRef({ explode: 0 });
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

  return (
    <Canvas
      className="absolute inset-0"
      frameloop={frameloop}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ fov: 32, near: 0.1, far: 50, position: [0, 0.4, 6.5] }}
      gl={{ antialias: !isMobile, alpha: true }}
    >
      <LocalEnvironment />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} />
      <pointLight position={[-3, 1.5, 3]} intensity={8} color="#ffd9a8" />

      <Rig progressRef={progressRef} stateRef={stateRef} onReady={onReady}>
        <Bottle variant={variant} stateRef={stateRef} />
        <ContactShadows position={[0, -0.92, 0]} opacity={0.45} scale={6} blur={2.6} far={2} />
      </Rig>
    </Canvas>
  );
}
