import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ACCENT } from '../../data/theme';

// A sphere of evenly spaced points. It turns slowly on its own; everything else
// is driven by the visitor: the surface lifts and ripples under the cursor, and
// dragging spins it with a little inertia.
const COUNT = 1500;
const RADIUS = 2.25;

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  varying float vLift;
  varying float vDepth;

  void main() {
    vec3 n = normalize(position);
    float d = distance(n, uPointer);
    float lift = uHover * exp(-d * d * 7.0);
    float ripple = uHover * 0.05 * sin(d * 16.0 - uTime * 3.2) * exp(-d * 2.2);
    vec3 p = position + n * (lift * 0.42 + ripple);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = mix(2.9, 6.4, lift) * uPixelRatio * (6.5 / -mv.z);

    vLift = lift;
    vDepth = smoothstep(-8.6, -4.4, mv.z);
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  varying float vLift;
  varying float vDepth;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float disc = smoothstep(0.5, 0.3, r);
    vec3 color = mix(uColor, vec3(1.0), 0.3 + 0.7 * max(vLift, vDepth * 0.6));
    float alpha = disc * max(mix(0.2, 1.0, vDepth), vLift);
    gl_FragColor = vec4(color, alpha);
  }
`;

function PointSphere() {
  const group = useRef();
  const material = useRef();
  const { gl } = useThree();

  const geometry = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const v = new THREE.Vector3().setFromSphericalCoords(RADIUS, phi, theta);
      positions.set([v.x, v.y, v.z], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector3(0, 0, 1) },
      uColor: { value: new THREE.Color(ACCENT) },
    }),
    []
  );

  // Interaction state lives in refs so pointer events never re-render React.
  const state = useRef({
    hover: 0,
    pointer: new THREE.Vector3(0, 0, 1),
    dragging: false,
    lastX: 0,
    lastY: 0,
    spinX: 0,
    spinY: 0,
  });

  useEffect(() => () => geometry.dispose(), [geometry]);

  // Drag anywhere on the canvas to spin the sphere. The grab cursor and the
  // touch behaviour are set in Hero.jsx's CSS.
  useEffect(() => {
    const el = gl.domElement;
    const s = state.current;
    const down = (e) => {
      s.dragging = true;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      el.classList.add('is-dragging');
      el.setPointerCapture?.(e.pointerId);
    };
    const move = (e) => {
      if (!s.dragging) return;
      s.spinY += (e.clientX - s.lastX) * 0.0016;
      s.spinX += (e.clientY - s.lastY) * 0.0016;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
    };
    const up = (e) => {
      s.dragging = false;
      el.classList.remove('is-dragging');
      el.releasePointerCapture?.(e.pointerId);
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [gl]);

  useFrame((frame, dt) => {
    const g = group.current;
    const s = state.current;

    g.rotation.y += dt * 0.1 + s.spinY;
    g.rotation.x = THREE.MathUtils.clamp(g.rotation.x + s.spinX, -0.9, 0.9);
    s.spinX *= 0.9;
    s.spinY *= 0.9;

    const u = material.current.uniforms;
    u.uTime.value = frame.clock.elapsedTime;
    u.uPixelRatio.value = frame.viewport.dpr;
    u.uHover.value = THREE.MathUtils.lerp(u.uHover.value, s.hover, 0.08);
    u.uPointer.value.lerp(s.pointer, 0.18).normalize();
  });

  const trackPointer = (e) => {
    state.current.hover = 1;
    state.current.pointer.copy(group.current.worldToLocal(e.point.clone())).normalize();
  };

  return (
    <group ref={group} rotation={[0.25, 0, 0]}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={material}
          vertexShader={VERTEX}
          fragmentShader={FRAGMENT}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>
      {/* Invisible surface that tells us where on the sphere the cursor is. */}
      <mesh
        onPointerMove={trackPointer}
        onPointerOver={trackPointer}
        onPointerOut={() => {
          state.current.hover = 0;
        }}
      >
        <sphereGeometry args={[RADIUS, 32, 32]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6.5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <PointSphere />
    </Canvas>
  );
}
