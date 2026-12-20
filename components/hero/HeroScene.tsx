"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import ParticleSystem from "@/components/three/ParticleSystem";
import CrystalShards from "@/components/three/CrystalShards";

type IntroRef = React.RefObject<number>;

function CameraRig({
  introRef,
  paused,
}: {
  introRef: IntroRef;
  paused: boolean;
}) {
  useFrame((state, rawDelta) => {
    if (paused) return;

    const delta = Math.min(rawDelta, 0.05);
    introRef.current = THREE.MathUtils.damp(introRef.current, 1, 0.45, delta);

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      state.pointer.x * 0.4,
      4,
      delta
    );

    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      state.pointer.y * 0.25,
      4,
      delta
    );

    state.camera.lookAt(0, 1.5, 0);
  });

  return null;
}

function Crystal({
  introRef,
  paused,
  onExplode,
}: {
  introRef: IntroRef;
  paused: boolean;
  onExplode: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "default";
    };
  }, []);

  useFrame((state, rawDelta) => {
    if (paused) return;

    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const progress = introRef.current;
    const mx = state.pointer.x;
    const my = state.pointer.y;

    const scale = THREE.MathUtils.lerp(0.1, 1, progress);
    meshRef.current.scale.setScalar(scale);

    meshRef.current.position.x = THREE.MathUtils.damp(
      meshRef.current.position.x,
      Math.sin(t * 0.8) * 0.14 + mx * 0.28,
      3,
      delta
    );

    meshRef.current.position.y = THREE.MathUtils.damp(
      meshRef.current.position.y,
      (1 - progress) * 4 + Math.cos(t * 0.7) * 0.1 + my * 0.16,
      3,
      delta
    );

    meshRef.current.position.z = THREE.MathUtils.damp(
      meshRef.current.position.z,
      (1 - progress) * 3 + Math.sin(t * 0.5) * 0.08,
      3,
      delta
    );

    meshRef.current.rotation.y = THREE.MathUtils.damp(
      meshRef.current.rotation.y,
      mx * 0.8,
      5,
      delta
    );

    meshRef.current.rotation.x = THREE.MathUtils.damp(
      meshRef.current.rotation.x,
      -my * 0.5,
      5,
      delta
    );

    meshRef.current.rotation.z += delta * 0.12;
  });

  return (
    <group ref={groupRef} position={[0, 1.5, 0]}>
      <mesh
        ref={meshRef}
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
        <icosahedronGeometry args={[0.76, 1]} />

        <MeshTransmissionMaterial
          backside
          samples={6}
          resolution={256}
          transmission={1}
          roughness={0.08}
          thickness={2}
          ior={1.45}
          chromaticAberration={0.04}
          anisotropy={0.25}
          distortion={0.08}
          distortionScale={0.2}
          temporalDistortion={0.05}
          color="#0b0f1c"
        />
      </mesh>
    </group>
  );
}

export default function HeroScene({
  activeState,
  onExplode,
  onSelectState,
}: {
  activeState: number;
  onExplode: () => void;
  onSelectState: (state: number) => void;
}) {
  const introRef = useRef(0);
  const exploded = activeState >= 1;
  const paused = activeState >= 2;

  return (
    <div className="fixed inset-0 z-10">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={activeState >= 2 ? "demand" : "always"}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <CameraRig introRef={introRef} paused={paused} />

        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#05070e"]} />
          {/* Soft overhead key light */}
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#f4f4f0"
            scale={[8, 4, 1]}
            position={[0, 5, 2]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Subtle indigo/violet rim panels */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#8b5cf6"
            scale={[5, 6, 1]}
            position={[5, 1, -2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#818cf8"
            scale={[5, 6, 1]}
            position={[-5, -1, -2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Subtle front specular fill */}
          <Lightformer
            form="ring"
            intensity={0.9}
            color="#cbd5e1"
            scale={3.5}
            position={[0, 0, 5]}
          />
        </Environment>

        {!exploded && (
          <>
            <ambientLight intensity={0.14} />
            <pointLight position={[3, 2, 2]} intensity={16} color="#8b5cf6" />
            <pointLight position={[-3, -2, 2]} intensity={10} color="#818cf8" />
          </>
        )}

        <ParticleSystem
          introRef={introRef}
          exploded={exploded}
          paused={paused}
        />

        {!exploded && (
          <Crystal
            introRef={introRef}
            paused={paused}
            onExplode={onExplode}
          />
        )}
        {exploded && (
          <CrystalShards
            exploded={exploded}
            paused={paused}
            onSelectState={onSelectState}
          />
        )}
      </Canvas>
    </div>
  );
}