import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ACCENT } from '../../data/theme';

function Network({ count = 28 }) {
  const group = useRef();

  const nodes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return new THREE.Vector3().setFromSphericalCoords(2.2, phi, theta);
      }),
    [count]
  );

  const links = useMemo(
    () =>
      nodes.flatMap((a, i) =>
        nodes.slice(i + 1).filter((b) => a.distanceTo(b) < 1.7).map((b) => [a, b])
      ),
    [nodes]
  );

  useFrame((state, dt) => {
    const g = group.current;
    g.rotation.y += dt * 0.12;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.25, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.15, 0.05);
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[0.9, 1]} />
          {/* Emissive so the wireframe stays readable on the navy hero. */}
          <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.9} wireframe />
        </mesh>
      </Float>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#ffffff" emissive={ACCENT} emissiveIntensity={0.6} />
        </mesh>
      ))}
      {links.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color={ACCENT} lineWidth={1} transparent opacity={0.35} />
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.5], fov: 45 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 6]} intensity={40} />
      <Network />
    </Canvas>
  );
}
