"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createParticles } from "@/lib/particle/createParticles";

const COUNT = 5000;



export default function ParticleSystem({
  intro,
}: {
  intro: React.MutableRefObject<number>;
}) {
  const points = useRef<THREE.Points>(null!);

  // Create particles once
  const particles = useMemo(() => createParticles(COUNT), []);

  // GPU buffer
  const positionsRef = useRef(new Float32Array(COUNT * 3));

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();

    g.setAttribute(
      "position",
      new THREE.BufferAttribute(positionsRef.current, 3)
    );

    return g;
  }, []);

  // reusable vector
  const swirl = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock, pointer }, delta) => {
    const time = clock.elapsedTime;

    const positions = positionsRef.current;

    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];

      const progress = intro.current;

      // random motion
      swirl.set(
        Math.sin(time * 2 + p.noiseOffset),
        Math.cos(time * 1.7 + p.noiseOffset),
        Math.sin(time * 1.5 + p.noiseOffset)
      );

      swirl.multiplyScalar((1 - progress) * 0.08);

      p.position.add(swirl);

      // move toward target
      p.position.lerp(
        p.target,
        THREE.MathUtils.lerp(0.002, 0.08, progress)
      );

      const id = i * 3;

      positions[id] = p.position.x;
      positions[id + 1] = p.position.y;
      positions[id + 2] = p.position.z;
    }

    (
      geometry.attributes.position as THREE.BufferAttribute
    ).needsUpdate = true;

    // whole cloud rotation
    points.current.rotation.y += delta * 0.12;
    points.current.rotation.x = Math.sin(time * 0.3) * 0.06;

    // opposite mouse movement
    points.current.rotation.y += -pointer.x * delta * 0.6;
    points.current.rotation.x += pointer.y * delta * 0.4;

    // floating
    points.current.position.y = Math.sin(time * 0.6) * 0.05;
  });

  return (
    <group position={[0, 1.5, 0]}>
      <points
        ref={points}
        geometry={geometry}
        frustumCulled={false}
      >
        <pointsMaterial
          color="#d8ccff"
          size={0.012}
          transparent
          opacity={0.9}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}