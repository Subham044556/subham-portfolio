"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial } from "@react-three/drei";
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "@/lib/random";
import ParticleSystem from "@/components/three/ParticleSystem";
import EnergyCore from "@/components/three/EnergyCore";

function CameraRig({
  intro,
}: {
  intro: React.MutableRefObject<number>;
}) {
  useFrame((state, delta) => {
    // Intro animation progress
    intro.current = THREE.MathUtils.damp(
      intro.current,
      1,
      0.45,
      delta
    );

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

function Crystal({ intro }: { intro: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null!);
  const mesh = useRef<THREE.Mesh>(null!);
  // const particles = useRef<THREE.Points>(null!);

  const particleCount = 3000;

  // const particleGeometry = useMemo(() => {
  //   const geometry = new THREE.BufferGeometry();
  //   const positions = new Float32Array(particleCount * 3);

  //   for (let i = 0; i < particleCount; i++) {
  //     const radius = 1.4 + random(0, 0.3);

  //     const theta = random(0, Math.PI * 2);
  //     const phi = Math.acos(2 * random() - 1);

  //     positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
  //     positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
  //     positions[i * 3 + 2] = radius * Math.cos(phi);
  //   }

  //   geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  //   return geometry;
  // }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    const progress = intro.current;

    const mx = state.pointer.x;
    const my = state.pointer.y;

    // Crystal scales up during intro
    const scale = THREE.MathUtils.lerp(0.1, 1, progress);

    mesh.current.scale.setScalar(scale);

    // Crystal moves in a small orbit
    // Crystal starts floating in from above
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

    // Crystal tilts toward cursor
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

    // Very slow natural spin
    mesh.current.rotation.z += delta * 0.12;

    // //Particle cloud reacts opposite
    // //Always rotating
    // particles.current.rotation.y += delta * 0.12;
    // particles.current.rotation.z += delta * 0.05;

    // // Mouse influence
    // particles.current.rotation.y += -mx * 0.4 * delta;
    // particles.current.rotation.x = THREE.MathUtils.damp(
    //   particles.current.rotation.x,
    //   my * 0.3,
    //   3,
    //   delta,
    // );

    // Gentle floating
    // particles.current.position.y = Math.sin(t * 0.6) * 0.04;
  });

  return (
    <group ref={group} position={[0, 1.5, 0]}>
      {/* Crystal */}
      <mesh ref={mesh}>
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

      {/* Particle Cloud */}
      {/* <points ref={particles} geometry={particleGeometry}> */}
      <pointsMaterial
        color="#d8ccff"
        size={0.012}
        transparent
        opacity={0.85}
        depthWrite={false}
      />
      {/* </points> */}
    </group>
  );
}

export default function HeroScene() {
  const intro = useRef(0);
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <CameraRig intro={intro} />

        <Environment preset="night" />

        <ambientLight intensity={0.15} />

        <pointLight position={[3, 2, 2]} intensity={18} color="#8b5cf6" />

        <pointLight position={[-3, -2, 2]} intensity={10} color="#2563eb" />

        <ParticleSystem intro={intro} />
        
        <Crystal intro={intro} />
      </Canvas>
    </div>
  );
}
