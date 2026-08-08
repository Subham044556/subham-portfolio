"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

type IntroRef = React.MutableRefObject<number>;

export default function EnergyCore({
  intro,
}: {
  intro: IntroRef;
}) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (!mesh.current) return;

    const time = state.clock.elapsedTime;
    const progress = intro.current;

    const pulse = 0.22 + Math.sin(t * 3) * 0.03;

    const scale = THREE.MathUtils.lerp(0, pulse, progress);

    mesh.current.scale.setScalar(scale);

    light.current.intensity =
      THREE.MathUtils.lerp(0, 18, progress) +
      Math.sin(t * 3) * 3;
  });

  return (
    <>
      <mesh ref={mesh}>
        <sphereGeometry args={[1, 32, 32]} />

        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.9}
        />
      </mesh>

      <pointLight
        ref={light}
        color="#8b5cf6"
        intensity={0}
        distance={8}
      />
    </>
  );
}