"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, Html } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const SHARD_COUNT = 20;
const SEGMENTS = 48;

const INDEX_CARDS = [
  {
    index: "01",
    label: "Work",
    subtitle: "Industrial CAD & AI Systems",
    targetState: 2,
  },
  {
    index: "02",
    label: "Experience",
    subtitle: "Engineering & Research",
    targetState: 3,
  },
  {
    index: "03",
    label: "Projects",
    subtitle: "Software & Hardware Labs",
    targetState: 4,
  },
];

const MATERIAL_STATES = [
  // 0: Idle — Satin dark-titanium CNC core
  { color: new THREE.Color("#475569"), metalness: 0.78, roughness: 0.22, iridescence: 0.25 },
  // 1: Work — Iridescent dark-pearl torus-loop
  { color: new THREE.Color("#1e293b"), metalness: 0.45, roughness: 0.1, iridescence: 1.0 },
  // 2: Experience — Terraced obsidian monolith
  { color: new THREE.Color("#0f172a"), metalness: 0.74, roughness: 0.26, iridescence: 0.18 },
  // 3: Projects — Pulsing liquid-chrome organic blob
  { color: new THREE.Color("#cbd5e1"), metalness: 0.98, roughness: 0.04, iridescence: 0.45 },
];

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function MorphingSculpture({
  targetIdx,
  paused,
}: {
  targetIdx: number;
  paused: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const idleRingRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const blobWeightRef = useRef(0);

  const { geometry, targets, baseNormals } = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.8, SEGMENTS, SEGMENTS);
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const uv = geom.attributes.uv as THREE.BufferAttribute;
    const count = pos.count;

    const idleTarget = new Float32Array(count * 3);
    const workTarget = new Float32Array(count * 3);
    const expTarget = new Float32Array(count * 3);
    const projTarget = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);

    const v = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      const id = i * 3;
      const u = uv.getX(i);
      const w = uv.getY(i);

      v.fromBufferAttribute(pos, i).normalize();
      normals[id] = v.x;
      normals[id + 1] = v.y;
      normals[id + 2] = v.z;

      const theta = u * Math.PI * 2;
      const phi = w * Math.PI * 2;

      // State 0 (Idle): Fluted, twisted CNC-style satin dark-titanium core
      const flute = 0.72 + 0.075 * Math.cos(theta * 6) * Math.sin(w * Math.PI);
      const twist = v.y * 0.65;
      const ix = v.x * Math.cos(twist) - v.z * Math.sin(twist);
      const iz = v.x * Math.sin(twist) + v.z * Math.cos(twist);
      idleTarget[id] = ix * flute;
      idleTarget[id + 1] = v.y * 0.84;
      idleTarget[id + 2] = iz * flute;

      // State 1 (Work): Twisted sculptural torus-loop
      const R = 0.62;
      const r = 0.23 + 0.04 * Math.sin(theta * 3);
      workTarget[id] = (R + r * Math.cos(phi)) * Math.cos(theta);
      workTarget[id + 1] = (R + r * Math.cos(phi)) * Math.sin(theta);
      workTarget[id + 2] = r * Math.sin(phi) + 0.14 * Math.sin(theta * 2);

      // State 2 (Experience): Terraced obsidian architectural monolith
      const p = 0.55;
      const sx = Math.sign(v.x) * Math.pow(Math.abs(v.x), p) * 0.72;
      const sy = Math.sign(v.y) * Math.pow(Math.abs(v.y), p) * 0.86;
      const sz = Math.sign(v.z) * Math.pow(Math.abs(v.z), p) * 0.72;
      const tier = 1 + 0.07 * Math.sin(sy * 13);
      expTarget[id] = sx * tier;
      expTarget[id + 1] = sy;
      expTarget[id + 2] = sz * tier;

      // State 3 (Projects): Base sphere for pulsing liquid-chrome blob
      projTarget[id] = v.x * 0.74;
      projTarget[id + 1] = v.y * 0.74;
      projTarget[id + 2] = v.z * 0.74;
    }

    pos.array.set(idleTarget);
    pos.needsUpdate = true;
    geom.computeVertexNormals();

    return {
      geometry: geom,
      targets: [idleTarget, workTarget, expTarget, projTarget],
      baseNormals: normals,
    };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, rawDelta) => {
    if (paused) return;

    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const geom = meshRef.current?.geometry;
    if (!geom) return;

    const pos = geom.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const target = targets[targetIdx];

    blobWeightRef.current = THREE.MathUtils.damp(
      blobWeightRef.current,
      targetIdx === 3 ? 1 : 0,
      5,
      delta
    );
    const bw = blobWeightRef.current;
    const morphRate = 1 - Math.exp(-6.5 * delta);
    let maxDiff = 0;

    for (let i = 0; i < pos.count; i++) {
      const id = i * 3;
      let tx = target[id];
      let ty = target[id + 1];
      let tz = target[id + 2];

      if (bw > 0.005) {
        const nx = baseNormals[id];
        const ny = baseNormals[id + 1];
        const nz = baseNormals[id + 2];
        const wave =
          Math.sin(nx * 3.2 + t * 2.2) *
          Math.cos(ny * 3.2 - t * 1.8) *
          Math.sin(nz * 3.2 + t * 1.5);
        const disp = wave * 0.22 * bw;
        tx += nx * disp;
        ty += ny * disp;
        tz += nz * disp;
      }

      const dx = (tx - arr[id]) * morphRate;
      const dy = (ty - arr[id + 1]) * morphRate;
      const dz = (tz - arr[id + 2]) * morphRate;

      arr[id] += dx;
      arr[id + 1] += dy;
      arr[id + 2] += dz;

      const absDiff = Math.abs(dx) + Math.abs(dy) + Math.abs(dz);
      if (absDiff > maxDiff) maxDiff = absDiff;
    }

    if (bw > 0.005 || maxDiff > 0.0003) {
      pos.needsUpdate = true;
      geom.computeVertexNormals();
    }

    if (matRef.current) {
      const matTarget = MATERIAL_STATES[targetIdx];
      matRef.current.color.lerp(matTarget.color, morphRate);
      matRef.current.metalness = THREE.MathUtils.damp(
        matRef.current.metalness,
        matTarget.metalness,
        5,
        delta
      );
      matRef.current.roughness = THREE.MathUtils.damp(
        matRef.current.roughness,
        matTarget.roughness,
        5,
        delta
      );
      matRef.current.iridescence = THREE.MathUtils.damp(
        matRef.current.iridescence,
        matTarget.iridescence,
        5,
        delta
      );
    }

    if (idleRingRef.current) {
      const idleScale = THREE.MathUtils.damp(
        idleRingRef.current.scale.x,
        targetIdx === 0 ? 1 : 0.0001,
        6,
        delta
      );
      idleRingRef.current.scale.setScalar(idleScale);
      idleRingRef.current.visible = idleScale > 0.02;
      idleRingRef.current.rotation.z += delta * 0.25;
    }

    if (cageRef.current) {
      const cageScale = THREE.MathUtils.damp(
        cageRef.current.scale.x,
        targetIdx === 2 ? 1.15 : 0.0001,
        6,
        delta
      );
      cageRef.current.scale.setScalar(cageScale);
      cageRef.current.visible = cageScale > 0.02;
      cageRef.current.rotation.y -= delta * 0.35;
      cageRef.current.rotation.x += delta * 0.15;
    }

    if (ringsRef.current) {
      const ringsScale = THREE.MathUtils.damp(
        ringsRef.current.scale.x,
        targetIdx === 3 ? 1 : 0.0001,
        6,
        delta
      );
      ringsRef.current.scale.setScalar(ringsScale);
      ringsRef.current.visible = ringsScale > 0.02;
      ringsRef.current.rotation.z += delta * 0.4;
      ringsRef.current.rotation.x += delta * 0.25;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          ref={matRef}
          color="#475569"
          metalness={0.78}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.25}
          iridescenceIOR={1.38}
        />
      </mesh>

      <mesh ref={idleRingRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[1.04, 0.02, 20, 64]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.14} />
      </mesh>

      <mesh ref={cageRef} scale={0.0001} visible={false}>
        <icosahedronGeometry args={[0.98, 1]} />
        <meshStandardMaterial
          color="#818cf8"
          wireframe
          roughness={0.25}
          metalness={0.85}
        />
      </mesh>

      <group ref={ringsRef} scale={0.0001} visible={false}>
        <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
          <torusGeometry args={[1.02, 0.026, 20, 64]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.1} />
        </mesh>
        <mesh rotation={[-Math.PI / 2.6, -0.4, Math.PI / 3]}>
          <torusGeometry args={[1.02, 0.026, 20, 64]} />
          <meshStandardMaterial color="#818cf8" metalness={0.9} roughness={0.14} />
        </mesh>
      </group>
    </group>
  );
}

export default function CrystalShards({
  exploded,
  paused,
  onSelectState,
}: {
  exploded: boolean;
  paused: boolean;
  onSelectState: (state: number) => void;
}) {
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);
  const heroGroupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showUI, setShowUI] = useState(false);

  const targetIdx = hoveredIdx === null ? 0 : hoveredIdx + 1;

  const shards = useMemo(() => {
    return Array.from({ length: SHARD_COUNT }, (_, i) => {
      const angle = (i / SHARD_COUNT) * Math.PI * 2;
      const radius = 1.35 + (i % 4) * 0.28;
      const yOffset = ((i % 5) - 2) * 0.42;

      return {
        angle,
        radius,
        yOffset,
        orbitSpeed: 0.14 + (i % 3) * 0.05,
        rotSpeedX: (seeded(i * 3 + 1) - 0.5) * 1.4,
        rotSpeedY: (seeded(i * 3 + 2) - 0.5) * 1.4,
        rotSpeedZ: (seeded(i * 3 + 3) - 0.5) * 1.4,
        dimensions: [
          0.09 + seeded(i * 5 + 1) * 0.12,
          0.09 + seeded(i * 5 + 2) * 0.16,
          0.09 + seeded(i * 5 + 3) * 0.12,
        ] as [number, number, number],
        dark: i % 2 === 0,
      };
    });
  }, []);

  useFrame((state, rawDelta) => {
    if (!exploded || paused) return;

    const delta = Math.min(rawDelta, 0.05);
    elapsedRef.current += delta;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < shards.length; i++) {
      const s = shards[i];
      const mesh = shardRefs.current[i];
      if (!mesh) continue;

      const currentAngle = s.angle + t * s.orbitSpeed;
      const spread = targetIdx === 3 ? 1.15 : targetIdx === 2 ? 0.92 : 1;
      const targetX = 1.35 + Math.cos(currentAngle) * s.radius * spread;
      const targetY = s.yOffset + Math.sin(t * 0.9 + i) * 0.12;
      const targetZ = Math.sin(currentAngle) * s.radius * 0.65 - 0.15;

      mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 3.2, delta);
      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 3.2, delta);
      mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 3.2, delta);

      mesh.rotation.x += s.rotSpeedX * delta;
      mesh.rotation.y += s.rotSpeedY * delta;
      mesh.rotation.z += s.rotSpeedZ * delta;

      const nextScale = THREE.MathUtils.damp(mesh.scale.x, 1, 4, delta);
      mesh.scale.setScalar(nextScale);
    }

    if (elapsedRef.current > 0.3 && !showUI) {
      setShowUI(true);
    }

    if (heroGroupRef.current && elapsedRef.current > 0.2) {
      const nextScale = THREE.MathUtils.damp(
        heroGroupRef.current.scale.x,
        1,
        5,
        delta
      );
      heroGroupRef.current.scale.setScalar(nextScale);

      heroGroupRef.current.position.x = THREE.MathUtils.damp(
        heroGroupRef.current.position.x,
        1.35,
        4,
        delta
      );
      heroGroupRef.current.position.y = THREE.MathUtils.damp(
        heroGroupRef.current.position.y,
        Math.sin(t * 1.1) * 0.08,
        4,
        delta
      );

      heroGroupRef.current.rotation.y += delta * 0.3;
      heroGroupRef.current.rotation.x = THREE.MathUtils.damp(
        heroGroupRef.current.rotation.x,
        -state.pointer.y * 0.35,
        4,
        delta
      );
    }
  });

  const handleCardMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <group position={[0, 1.5, 0]}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#f4f4f0" />
      <directionalLight position={[-4, -2, 3]} intensity={1.35} color="#818cf8" />
      <pointLight position={[2.2, 2.2, 2.5]} intensity={8} color="#8b5cf6" />

      {shards.map((s, i) => (
        <mesh
          key={`shard-${i}`}
          ref={(el) => {
            shardRefs.current[i] = el;
          }}
          position={[0, 0, 0]}
          scale={0.0001}
        >
          <boxGeometry args={s.dimensions} />
          <meshPhysicalMaterial
            color={s.dark ? "#111827" : "#94a3b8"}
            roughness={s.dark ? 0.24 : 0.16}
            metalness={s.dark ? 0.82 : 0.88}
            clearcoat={1}
          />
        </mesh>
      ))}

      <group ref={heroGroupRef} position={[0, 0, 0]} scale={0.0001}>
        <MorphingSculpture targetIdx={targetIdx} paused={paused} />
      </group>

      {showUI && (
        <ContactShadows
          position={[1.35, -1.2, 0]}
          frames={1}
          resolution={256}
          opacity={0.55}
          scale={5.5}
          blur={2.4}
          far={3}
          color="#020308"
        />
      )}

      {showUI && !paused && (
        <Html fullscreen style={{ pointerEvents: "none" }}>
          <div className="flex h-full w-full items-center px-6 md:px-16 lg:px-24">
            <nav
              onMouseLeave={() => setHoveredIdx(null)}
              className="pointer-events-auto flex w-full max-w-md flex-col gap-4"
            >
              <div className="mb-1 flex items-center justify-between px-1">
                <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                  Selected Index
                </p>
                <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                  NIT Rourkela · ID &apos;27
                </p>
              </div>

              {INDEX_CARDS.map((card, i) => {
                const isHovered = hoveredIdx === i;
                const isDimmed = hoveredIdx !== null && !isHovered;

                return (
                  <button
                    key={card.label}
                    type="button"
                    data-cursor="OPEN"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onMouseMove={handleCardMove}
                    onClick={() => onSelectState(card.targetState)}
                    style={
                      {
                        backgroundImage: isHovered
                          ? "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(129, 140, 248, 0.12), transparent 65%)"
                          : undefined,
                      } as React.CSSProperties
                    }
                    className={`group relative overflow-hidden rounded-2xl border p-6 text-left backdrop-blur-xl transition-all duration-300 ease-out md:p-7 ${
                      isHovered
                        ? "-translate-y-1 translate-x-2 border-white/[0.22] bg-[#0d1221]/80 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                        : "border-white/[0.08] bg-[#0d1221]/55"
                    } ${isDimmed ? "opacity-50" : "opacity-100"}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                            isHovered ? "text-[#818cf8]" : "text-slate-400"
                          }`}
                        >
                          {card.index}
                        </span>

                        <div>
                          <div
                            className={`font-display text-3xl leading-[0.95] font-bold tracking-[-0.04em] transition-transform duration-300 md:text-4xl ${
                              isHovered
                                ? "translate-x-1 text-[#f4f4f0]"
                                : "text-[#f4f4f0]/90"
                            }`}
                          >
                            {card.label}
                          </div>
                          <p className="mt-1.5 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm transition-all duration-300 ${
                          isHovered
                            ? "border-white/[0.28] bg-[#f4f4f0] text-[#05070e]"
                            : "border-white/[0.1] bg-white/[0.04] text-[#94a3b8]"
                        }`}
                      >
                        ↗
                      </span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </Html>
      )}
    </group>
  );
}