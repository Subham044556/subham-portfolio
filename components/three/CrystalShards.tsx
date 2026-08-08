"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Shard = {
  direction: THREE.Vector3;
  rotation: THREE.Vector3;
  speed: number;
  rotationSpeed: THREE.Vector3;
};

const SHARD_COUNT = 12;

export default function CrystalShards({
  exploded,
  onComplete,
}: {
  exploded: boolean;
  onComplete?: () => void;
}) {
  const group = useRef<THREE.Group>(null!);

  const shards = useMemo<Shard[]>(() => {
    return Array.from({ length: SHARD_COUNT }, () => {
      const direction = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();

      return {
        direction,
        rotation: new THREE.Vector3(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        speed: 2 + Math.random() * 2,
        rotationSpeed: new THREE.Vector3(
          Math.random() * 4 - 2,
          Math.random() * 4 - 2,
          Math.random() * 4 - 2
        ),
      };
    });
  }, []);

  const progress = useRef(0);
  const completed = useRef(false);

  useFrame((_, delta) => {
    if (!exploded) return;

    progress.current += delta;

    const p = Math.min(progress.current / 0.9, 1);

    shards.forEach((shard, index) => {
      const mesh = group.current.children[index] as THREE.Mesh;

      if (!mesh) return;

      const distance = THREE.MathUtils.lerp(
        0,
        shard.speed,
        THREE.MathUtils.smoothstep(p, 0, 1)
      );

      mesh.position.copy(
        shard.direction.clone().multiplyScalar(distance)
      );

      mesh.rotation.x += shard.rotationSpeed.x * delta;
      mesh.rotation.y += shard.rotationSpeed.y * delta;
      mesh.rotation.z += shard.rotationSpeed.z * delta;

      const scale = THREE.MathUtils.lerp(1, 0.2, p);

      mesh.scale.setScalar(scale);
    });

    if (p >= 1 && !completed.current) {
      completed.current = true;
      onComplete?.();
    }
  });

  return (
    <group ref={group}>
      {shards.map((shard, index) => (
        <mesh
          key={index}
          position={[0, 0, 0]}
          rotation={[
            shard.rotation.x,
            shard.rotation.y,
            shard.rotation.z,
          ]}
        >
          <tetrahedronGeometry args={[0.35, 0]} />

          <meshPhysicalMaterial
            transmission={0.9}
            thickness={0.8}
            roughness={0.08}
            metalness={0.05}
            ior={1.45}
            transparent
            opacity={0.9}
            color="#171326"
          />
        </mesh>
      ))}
    </group>
  );
}