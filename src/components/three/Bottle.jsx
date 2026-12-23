import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

// Procedural bottle: every part is a lathe or cylinder, so the site ships with zero model files.
// Profiles are [radius, height] pairs; each one starts and ends on the axis to make a closed solid.
const GLASS_PROFILE = [
  [0.0, -0.9], [0.5, -0.9], [0.56, -0.86], [0.58, -0.8], [0.58, 0.45],
  [0.56, 0.52], [0.46, 0.56], [0.3, 0.6], [0.22, 0.66], [0.2, 0.72], [0.0, 0.72],
].map(([x, y]) => new THREE.Vector2(x, y));

const LIQUID_PROFILE = [
  [0.0, -0.84], [0.45, -0.84], [0.52, -0.8], [0.53, -0.72], [0.53, 0.38], [0.5, 0.42], [0.0, 0.42],
].map(([x, y]) => new THREE.Vector2(x, y));

const CAP_PROFILE = [
  [0.0, 0.0], [0.27, 0.0], [0.29, 0.03], [0.29, 0.4], [0.27, 0.44], [0.0, 0.44],
].map(([x, y]) => new THREE.Vector2(x, y));

const CAP_BASE_Y = 0.7;
const COLLAR_Y = 0.72;

// Draws the label onto a canvas. Redraws once the display font is ready, so the
// first draw can fall back to a serif without the label staying wrong.
function makeLabelTexture({ label, accent }) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');

  const draw = () => {
    ctx.fillStyle = label;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // Two copies, so the wordmark reads from the front whichever way the bottle is turned.
    for (const x of [512, 1536]) {
      ctx.font = '600 118px "Cormorant Garamond", Georgia, serif';
      ctx.letterSpacing = '24px';
      ctx.fillText('NOCTE', x, 170);
      ctx.font = '500 38px Inter, system-ui, sans-serif';
      ctx.letterSpacing = '12px';
      ctx.fillText('EAU DE PARFUM · 100 ML', x, 310);
      ctx.letterSpacing = '0px';
    }
  };

  draw();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  document.fonts?.load('600 118px "Cormorant Garamond"').then(() => {
    draw();
    texture.needsUpdate = true;
  });

  return texture;
}

function useBottleMaterials(variant) {
  // Created once and recoloured in useFrame, so variant changes ease instead of snapping.
  const materials = useMemo(
    () => ({
      glass: new THREE.MeshPhysicalMaterial({
        color: variant.glass,
        transmission: 0.95,
        roughness: 0.04,
        thickness: 0.9,
        ior: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      }),
      liquid: new THREE.MeshPhysicalMaterial({
        color: variant.liquid,
        roughness: 0.15,
        transmission: 0.4,
        thickness: 0.6,
        ior: 1.33,
      }),
      metal: new THREE.MeshStandardMaterial({
        color: variant.cap,
        metalness: 1,
        roughness: 0.22,
      }),
    }),
    // Initial colours only; later changes are applied by lerp in the frame loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    const list = Object.values(materials);
    return () => list.forEach((m) => m.dispose());
  }, [materials]);

  return materials;
}

export default function Bottle({ variant, stateRef }) {
  const materials = useBottleMaterials(variant);
  const cap = useRef(null);
  const collar = useRef(null);
  const label = useRef(null);

  const labelTexture = useMemo(() => makeLabelTexture(variant), [variant]);
  useEffect(() => () => labelTexture.dispose(), [labelTexture]);

  const target = useMemo(
    () => ({
      glass: new THREE.Color(variant.glass),
      liquid: new THREE.Color(variant.liquid),
      metal: new THREE.Color(variant.cap),
    }),
    [variant],
  );

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 6);
    materials.glass.color.lerp(target.glass, k);
    materials.liquid.color.lerp(target.liquid, k);
    materials.metal.color.lerp(target.metal, k);

    // e = 0 assembled, e = 1 exploded. Driven by the scroll rig.
    const e = stateRef.current.explode;
    if (cap.current) {
      cap.current.position.y = CAP_BASE_Y + e * 0.85;
      cap.current.rotation.y = e * 0.9;
    }
    if (collar.current) collar.current.position.y = COLLAR_Y + e * 0.45;
    if (label.current) label.current.scale.set(1 + e * 0.14, 1, 1 + e * 0.14);
  });

  return (
    <group>
      <mesh material={materials.glass}>
        <latheGeometry args={[GLASS_PROFILE, 96]} />
      </mesh>
      <mesh material={materials.liquid}>
        <latheGeometry args={[LIQUID_PROFILE, 96]} />
      </mesh>
      <mesh ref={label} position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.595, 0.595, 0.7, 96, 1, true]} />
        <meshStandardMaterial map={labelTexture} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={collar} position={[0, COLLAR_Y, 0]} material={materials.metal}>
        <cylinderGeometry args={[0.23, 0.23, 0.12, 64]} />
      </mesh>
      <mesh ref={cap} position={[0, CAP_BASE_Y, 0]} material={materials.metal}>
        <latheGeometry args={[CAP_PROFILE, 64]} />
      </mesh>
    </group>
  );
}
