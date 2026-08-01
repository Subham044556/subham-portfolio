"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraRig() {
  useFrame((state, delta) => {
    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.2;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetX,
      4,
      delta
    );

    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetY,
      4,
      delta
    );

    state.camera.lookAt(0, 1.5, 0);
  });

  return null;
}