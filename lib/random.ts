// lib/random.ts

export function random(min = 0, max = 1): number {
  return min + (max - min) * Math.random();
}

export function randomSigned(range = 1): number {
  return (Math.random() * 2 - 1) * range;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(random(min, max + 1));
}