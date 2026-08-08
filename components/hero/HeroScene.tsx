"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial } from "@react-three/drei";
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "@/lib/random";
import ParticleSystem from "@/components/three/ParticleSystem";
import EnergyCore from "@/components/three/EnergyCore";
import { useState } from "react";
import CrystalShards from "@/components/three/CrystalShards";

type IntroRef = {
  current: number;
};

function CameraRig({ intro }: { intro: IntroRef }) {
  useFrame((state, delta) => {
    // Intro animation progress
    intro.current = THREE.MathUtils.damp(intro.current, 1, 0.45, delta);

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      state.pointer.x * 0.4,
      4,
      delta,
    );

    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      state.pointer.y * 0.25,
      4,
      delta,
    );

    state.camera.lookAt(0, 1.5, 0);
  });

  return null;
}

function Crystal({
  intro,
  onExplode,
}: {
  intro: IntroRef;
  onExplode: () => void;
}) {
  const group = useRef<THREE.Group>(null!);
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    const progress = intro.current;

    const mx = state.pointer.x;
    const my = state.pointer.y;

    // Intro scale
    const scale = THREE.MathUtils.lerp(0.1, 1, progress);

    mesh.current.scale.setScalar(scale);

    // Movement
    mesh.current.position.x = THREE.MathUtils.damp(
      mesh.current.position.x,
      Math.sin(t * 0.8) * 0.18 + mx * 0.35,
      3,
      delta,
    );

    mesh.current.position.y = THREE.MathUtils.damp(
      mesh.current.position.y,
      (1 - progress) * 4 + Math.cos(t * 0.7) * 0.12 + my * 0.18,
      3,
      delta,
    );

    mesh.current.position.z = THREE.MathUtils.damp(
      mesh.current.position.z,
      (1 - progress) * 3 + Math.sin(t * 0.5) * 0.08,
      3,
      delta,
    );

    // Cursor tilt
    mesh.current.rotation.y = THREE.MathUtils.damp(
      mesh.current.rotation.y,
      mx * 0.8,
      5,
      delta,
    );

    mesh.current.rotation.x = THREE.MathUtils.damp(
      mesh.current.rotation.x,
      -my * 0.5,
      5,
      delta,
    );

    // Slow natural rotation
    mesh.current.rotation.z += delta * 0.12;
  });

  return (
    <group ref={group} position={[0, 1.5, 0]}>
      <mesh
        ref={mesh}
        onClick={(event) => {
          event.stopPropagation();
          onExplode();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
        }}
      >
        <icosahedronGeometry args={[1.05, 1]} />

        <MeshTransmissionMaterial
          backside
          samples={16}
          resolution={1024}
          transmission={1}
          roughness={0.08}
          thickness={2}
          ior={1.45}
          chromaticAberration={0.04}
          anisotropy={0.25}
          distortion={0.08}
          distortionScale={0.2}
          temporalDistortion={0.05}
          color="#11131f"
        />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const intro = useRef(0);
  const [exploded, setExploded] = useState(false);

  return (
    <div className="absolute inset-0 z-10">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>

        {/* Camera movement + intro animation */}
        <CameraRig intro={intro} />

        <Environment preset="night" />

        <ambientLight intensity={0.15} />

        <pointLight
          position={[3, 2, 2]}
          intensity={18}
          color="#8b5cf6"
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={10}
          color="#2563eb"
        />

        {/* Background particles */}
        <ParticleSystem intro={intro} />

        {/* Main crystal */}
        {!exploded && (
          <Crystal
            intro={intro}
            onExplode={() => setExploded(true)}
          />
        )}

        {/* Only show shards AFTER clicking crystal */}
        {exploded && (
          <CrystalShards exploded={exploded} />
        )}

      </Canvas>
    </div>
  );
}
