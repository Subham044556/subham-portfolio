"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Core() {
  const crystal = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!crystal.current) return;

    // Slow rotation
    crystal.current.rotation.y = state.clock.elapsedTime * 0.25;

    // Gentle floating
    crystal.current.position.y =
      0.8 + Math.sin(state.clock.elapsedTime * 1.2) * 0.08;

    // Slight tilt
    crystal.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
  });

  return (
    <mesh ref={crystal} position={[0, 1.6, 0]} scale={0.65}>
      <icosahedronGeometry args={[0.7, 0]} />

      <meshPhysicalMaterial
        color="#8b5cf6"
        transmission={1}
        roughness={0.05}
        metalness={0.2}
        clearcoat={1}
        clearcoatRoughness={0}
        thickness={1.5}
        ior={1.5}
      />
    </mesh>
  );
}
