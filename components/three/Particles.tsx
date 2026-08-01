"use client";

import { useRef } from "react";
import { Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { generateParticles } from "@/lib/utils/generateParticles";

const positions = generateParticles(2500);

export default function Particles() {
  const ref = useRef<THREE.Points>(null!);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    ref.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
  });

  return (
    <Points
      ref={ref}
      positions={positions}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        color="white"
        size={0.02}
        depthWrite={false}
      />
    </Points>
  );
}