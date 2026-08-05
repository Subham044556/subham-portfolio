import * as THREE from "three";
import { Particle } from "./Particle";

export function createParticles(count: number) {
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {

    const radius = 1.25 + Math.random() * 0.25;

    const theta = Math.random() * Math.PI * 2;

    const phi = Math.acos(2 * Math.random() - 1);

    const target = new THREE.Vector3(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );

    particles.push({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12
      ),

      velocity: new THREE.Vector3(),

      target,

      speed: 0.01 + Math.random() * 0.02,

      noiseOffset: Math.random() * 1000,

      size: 1 + Math.random(),

      angle: theta,

      radius,

      phi,
    });
  }

  return particles;
}