"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Stars, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Knot() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
    // gentle mouse parallax
    ref.current.rotation.y += state.pointer.x * 0.01;
    ref.current.rotation.x += state.pointer.y * 0.01;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.1, 0.34, 220, 32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7c3aed"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.8}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function Orbiters() {
  return (
    <>
      {[
        { pos: [2.6, 1.2, -1] as const, color: "#22d3ee" },
        { pos: [-2.8, -0.8, -1.5] as const, color: "#e879f9" },
        { pos: [2.2, -1.6, 0.5] as const, color: "#818cf8" },
      ].map((o, i) => (
        <Float key={i} speed={2 + i} floatIntensity={2}>
          <Icosahedron args={[0.22, 0]} position={o.pos}>
            <meshStandardMaterial
              color={o.color}
              emissive={o.color}
              emissiveIntensity={0.6}
              roughness={0.3}
            />
          </Icosahedron>
        </Float>
      ))}
    </>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={120} color="#a855f7" />
      <pointLight position={[-5, -3, 2]} intensity={80} color="#22d3ee" />
      <Stars radius={50} depth={40} count={1200} factor={3} fade speed={1} />
      <Knot />
      <Orbiters />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}
