import * as THREE from "three";
import { Particle } from "./Particle";

const PETAL_COUNT = 6;

export function createParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  const coreCount = Math.floor(count * 0.15);

  for (let i = 0; i < count; i++) {
    let tx: number;
    let ty: number;
    let tz: number;
    let theta: number;
    let radius: number;
    let size: number;

    if (i < coreCount) {
      // ~15% dense circular core (r <= 0.38) with slight Z-thickness
      radius = 0.38 * Math.sqrt(Math.random());
      theta = Math.random() * Math.PI * 2;
      tx = radius * Math.cos(theta);
      ty = radius * Math.sin(theta);
      tz =
        Math.cos((radius / 0.38) * Math.PI * 0.5) * 0.08 +
        (Math.random() - 0.5) * 0.14;
      size = 1.2 + Math.random() * 0.9;
    } else {
      // ~85% across 6 elongated, rounded petals at 60deg intervals
      const k = (i - coreCount) % PETAL_COUNT;
      const asymmetry = Math.sin(k * 2.3 + 0.4) * 0.035;
      const baseAngle = (k * Math.PI) / 3 + Math.PI / 6 + asymmetry;
      const petalLength = 1.42 * (1 + Math.cos(k * 1.9) * 0.045);

      const t = Math.pow(Math.random(), 0.78);
      const radial = 0.22 + t * petalLength;

      // Parametric petal envelope: r(t) = sin(t*PI)^0.65 * width
      const contour = Math.pow(Math.sin(Math.pow(t, 0.82) * Math.PI), 0.65);
      const halfWidth = 0.52 * contour;

      const u = Math.random() * 2 - 1;
      const edgeBias = Math.random() < 0.34;
      const lateralNorm = edgeBias
        ? Math.sign(u || 1) * (0.74 + 0.26 * Math.random())
        : Math.sign(u) * Math.pow(Math.abs(u), 0.72);
      const lateral = lateralNorm * halfWidth;

      const cosA = Math.cos(baseAngle);
      const sinA = Math.sin(baseAngle);

      tx = radial * cosA - lateral * sinA;
      ty = radial * sinA + lateral * cosA;

      // Subtle 3D cup curvature along Z + alternating overlap layer depth
      const zCup = Math.sin(t * Math.PI * 0.9) * 0.22 - t * 0.08;
      const zCross = (1 - lateralNorm * lateralNorm) * 0.07 * Math.sin(t * Math.PI);
      const zOverlap = (k % 2 === 0 ? 1 : -1) * 0.06 * Math.sin(t * Math.PI * 0.7);
      const zThickness = (Math.random() - 0.5) * 0.1;
      tz = zCup + zCross + zOverlap + zThickness;

      theta = Math.atan2(ty, tx);
      radius = Math.hypot(tx, ty);
      size = 0.9 + Math.random() * 0.95;
    }

    const target = new THREE.Vector3(tx, ty, tz);

    // Chaotic initial positions for spiral-in assembly
    const chaosRadius = 4.2 + Math.random() * 5.0;
    const chaosTheta = theta + (Math.random() - 0.5) * Math.PI * 1.6;
    const chaosPhi = Math.acos(2 * Math.random() - 1);

    const position = new THREE.Vector3(
      chaosRadius * Math.sin(chaosPhi) * Math.cos(chaosTheta),
      chaosRadius * Math.cos(chaosPhi),
      chaosRadius * Math.sin(chaosPhi) * Math.sin(chaosTheta)
    );

    particles.push({
      position,
      velocity: new THREE.Vector3(),
      target,
      speed: 0.01 + Math.random() * 0.02,
      noiseOffset: Math.random() * 1000,
      size,
      angle: theta,
      radius,
      phi: Math.acos(THREE.MathUtils.clamp(tz / (radius || 1), -1, 1)),
    });
  }

  return particles;
}