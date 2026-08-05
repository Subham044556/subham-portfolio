import * as THREE from "three";

export interface Particle {
  position: THREE.Vector3;

  velocity: THREE.Vector3;

  target: THREE.Vector3;

  speed: number;

  noiseOffset: number;

  size: number;

  angle: number;

  radius: number;

  phi: number;
}