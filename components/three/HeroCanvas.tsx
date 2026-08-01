"use client";

import { Canvas } from "@react-three/fiber";

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0">
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
    >
      <mesh>
        <boxGeometry />
        <meshNormalMaterial />
      </mesh>
    </Canvas>
    </div>
  );
}