"use client";

import { useFrame } from "@react-three/fiber";
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "@/lib/random";

const COUNT = 5000;

type Particle = {
  radius: number;
  angle: number;
  speed: number;
  height: number;
  offset: number;
};

export default function ParticleSystem() {
  const points = useRef<THREE.Points>(null!);

  // Geometry
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();

    const positions = new Float32Array(COUNT * 3);

    g.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return g;
  }, []);

  // Particle data
  const particles = useMemo(() => {
    const data: Particle[] = [];

    for (let i = 0; i < COUNT; i++) {
      data.push({
        radius: 1.8 + random() * 0.8,
        angle: random() * Math.PI * 2,
        speed: 0.2 + random() * 0.8,
        height: (random() - 0.5) * 2,
        offset: random() * Math.PI * 2,
      });
    }

    return data;
  }, []);

  useFrame(({ clock, pointer }) => {
    const time = clock.elapsedTime;

    const positions =
      geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];

      p.angle += p.speed * 0.002;

      const x =
        Math.cos(p.angle) * p.radius +
        pointer.x * 0.3;

      const z =
        Math.sin(p.angle) * p.radius;

      const y =
        p.height +
        Math.sin(time + p.offset) * 0.08 +
        pointer.y * 0.15;

      positions[i * 3] = x;

      positions[i * 3 + 1] = y;

      positions[i * 3 + 2] = z;
    }

    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#d8ccff"
        size={0.018}
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}