"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createParticles } from "@/lib/particle/createParticles";

const COUNT = 5000;
const COLS = 28;
const ROWS = 18;
const TILE_SIZE = 0.85;
const TILE_GAP = 0.016;
const TOTAL_TILES = COLS * ROWS;

const BASE_COLOR = new THREE.Color("#c7d2fe");
const CORE_GLOW_COLOR = new THREE.Color("#f4f4f0");

export default function ParticleSystem({
  introRef,
  exploded,
  paused,
}: {
  introRef: React.RefObject<number>;
  exploded: boolean;
  paused: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null!);
  const materialRef = useRef<THREE.PointsMaterial>(null!);
  const gridRef = useRef<THREE.InstancedMesh>(null!);
  const transitionRef = useRef(exploded ? 1 : 0);

  const particles = useMemo(() => createParticles(COUNT), []);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const initialPositions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];
      const id = i * 3;
      initialPositions[id] = p.position.x;
      initialPositions[id + 1] = p.position.y;
      initialPositions[id + 2] = p.position.z;
    }
    g.setAttribute("position", new THREE.BufferAttribute(initialPositions, 3));
    return g;
  }, [particles]);

  const tiles = useMemo(() => {
    const data: { x: number; y: number; delay: number }[] = [];
    const maxDist = Math.hypot((COLS * TILE_SIZE) / 2, (ROWS * TILE_SIZE) / 2);

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = (c - (COLS - 1) / 2) * TILE_SIZE;
        const y = (r - (ROWS - 1) / 2) * TILE_SIZE;
        const dist = Math.hypot(x, y);
        data.push({
          x,
          y,
          delay: (dist / maxDist) * 0.55,
        });
      }
    }
    return data;
  }, []);

  const swirl = useMemo(() => new THREE.Vector3(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const center = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame(({ clock, pointer }, rawDelta) => {
    if (paused) return;

    const delta = Math.min(rawDelta, 0.05);
    const time = clock.elapsedTime;
    const progress = introRef.current;

    transitionRef.current = THREE.MathUtils.damp(
      transitionRef.current,
      exploded ? 1 : 0,
      exploded ? 2.8 : 3.2,
      delta
    );
    const tr = transitionRef.current;

    const pts = pointsRef.current;
    if (pts) {
      if (tr < 0.96) {
        pts.visible = true;

        const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
        const positions = posAttr.array as Float32Array;
        const spiralStrength = (1 - progress) * (1 - tr);
        const pullRate = 1 - Math.exp(-8.5 * delta);
        const assembleRate = Math.min(
          THREE.MathUtils.lerp(0.015, 0.1, progress) * (delta * 60),
          0.35
        );

        for (let i = 0; i < COUNT; i++) {
          const p = particles[i];
          const id = i * 3;

          if (!exploded) {
            if (spiralStrength > 0.01) {
              const px = p.position.x;
              const py = p.position.y;
              swirl.set(
                -py * 0.35 + Math.sin(time * 1.8 + p.noiseOffset) * 0.24,
                px * 0.35 + Math.cos(time * 1.6 + p.noiseOffset) * 0.24,
                Math.sin(time * 1.4 + p.noiseOffset) * 0.18
              );
              swirl.multiplyScalar(spiralStrength * delta * 3.4);
              p.position.add(swirl);
            }
            p.position.lerp(p.target, assembleRate);
          } else {
            // Pull inward cleanly to [0, 0, 0]
            p.position.lerp(center, pullRate);
          }

          positions[id] = p.position.x;
          positions[id + 1] = p.position.y;
          positions[id + 2] = p.position.z;
        }

        posAttr.needsUpdate = true;

        if (materialRef.current) {
          materialRef.current.color.lerpColors(BASE_COLOR, CORE_GLOW_COLOR, tr);
          materialRef.current.opacity = Math.max(0, 0.9 * (1 - tr * 1.55));
        }

        const active = 1 - tr;
        pts.rotation.z += delta * 0.06 * active;
        pts.rotation.y = THREE.MathUtils.damp(
          pts.rotation.y,
          Math.sin(time * 0.25) * 0.14 - pointer.x * 0.32 * active,
          4,
          delta
        );
        pts.rotation.x = THREE.MathUtils.damp(
          pts.rotation.x,
          Math.cos(time * 0.22) * 0.08 + pointer.y * 0.24 * active,
          4,
          delta
        );
        pts.position.x = THREE.MathUtils.damp(
          pts.position.x,
          -pointer.x * 0.26 * active,
          4,
          delta
        );
        pts.position.y = THREE.MathUtils.damp(
          pts.position.y,
          (Math.sin(time * 0.7) * 0.06 - pointer.y * 0.18) * active,
          4,
          delta
        );
      } else {
        pts.visible = false;
      }
    }

    // 28x18 InstancedMesh grid of #0b0f1c tiles rippling outward at z = -1.9
    if (gridRef.current) {
      gridRef.current.visible = tr > 0.01;
      if (tr > 0.01 && (tr < 0.999 || !exploded)) {
        for (let i = 0; i < TOTAL_TILES; i++) {
          const tile = tiles[i];
          const localT = THREE.MathUtils.clamp(
            (tr - tile.delay) / (1 - tile.delay),
            0,
            1
          );
          const eased = 1 - Math.pow(1 - localT, 3);
          const scale = eased * (TILE_SIZE - TILE_GAP);

          dummy.position.set(
            tile.x * (0.25 + 0.75 * eased),
            tile.y * (0.25 + 0.75 * eased),
            -1.9
          );
          dummy.scale.set(scale, scale, 1);
          dummy.updateMatrix();
          gridRef.current.setMatrixAt(i, dummy.matrix);
        }
        gridRef.current.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <group position={[0, 1.5, 0]}>
      <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
        <pointsMaterial
          ref={materialRef}
          color="#c7d2fe"
          size={0.017}
          transparent
          opacity={0.9}
          depthWrite={false}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      <instancedMesh
        ref={gridRef}
        args={[undefined, undefined, TOTAL_TILES]}
        frustumCulled={false}
        visible={exploded}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#0b0f1c" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}