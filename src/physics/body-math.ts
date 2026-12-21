// Small pure helpers: ignition thresholds, habitable range, life levels, seeded noise, formatting, spin.
import * as THREE from 'three';
import { modelMassLabel } from '../black-hole-catalog.ts';
import { stellarBirthStage } from '../simulation-model.ts';
import {
  BLACK_HOLE_VARIANTS,
  DWARF_VARIANTS,
  GAS_VARIANTS,
  MOON_VARIANTS,
  NEBULA_VARIANTS,
  ROCKY_VARIANTS,
  TYPES,
} from '../celestial-catalog.ts';
import type { Body, LifeLevel, Stage } from '../state/types.ts';

/** Members of a preset exhibit system (e.g. Our Solar System, a galaxy) do not tug, tidally shred or strip one another;
 * the exhibit's compressed scale would otherwise destroy them within seconds. Outsiders still interact fully. */
export function sameExhibitSystem(a: Body, b: Body) {
  return a.exhibitSystemId !== undefined && a.exhibitSystemId === b.exhibitSystemId;
}
/** The body an exhibit system orbits (the Sun, a galaxy's central black hole). */
export function isExhibitAnchor(b: Body) {
  return b.exhibitSystemId !== undefined && !!b.exhibitAnchor;
}
export function brownIgnitionMass(b: Body) {
  return 150 + (b.id % 3) * 12;
}
export function protoIgnitionMass(b: Body) {
  return 145 + (b.id % 4) * 18;
}
export function ignitionStage(mass: number): Stage {
  return stellarBirthStage(mass);
}
export function stellarEvolutionRate(b: Body) {
  return THREE.MathUtils.clamp(Math.pow(Math.max(0.15, b.mass / 210), 0.33), 0.72, 3.25);
}
export function habitableRange(star: Body) {
  const ranges: Record<Stage, [number, number]> = {
      'red dwarf': [5.2, 8.2],
      'yellow star': [9, 15],
      'white star': [12, 20],
      'blue star': [17, 27],
      giant: [22, 34],
      hypergiant: [28, 42],
      'white dwarf': [2.2, 3.8],
    },
    base = ranges[star.stage ?? 'red dwarf'],
    massFactor = THREE.MathUtils.clamp(Math.sqrt(star.mass / 210), 0.7, 2);
  return { inner: base[0] * massFactor, outer: base[1] * massFactor };
}
export function lifeFromScore(score: number): LifeLevel {
  return score >= 55
    ? 'technological'
    : score >= 28
      ? 'complex'
      : score >= 12
        ? 'simple'
        : score >= 3
          ? 'microbial'
          : score > 0.25
            ? 'habitable'
            : 'none';
}
export function seeded(seed: number, salt = 0) {
  const n = Math.sin(seed * 127.1 + salt * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}
export function formatMass(mass: number) {
  return mass < 1 ? mass.toFixed(2) : mass < 10 ? mass.toFixed(1) : mass.toFixed(0);
}
/** Planet-scale bodies keep the existing Earth-mass readout; black holes say plainly that they use model units. */
export function massText(b: Pick<Body, 'kind' | 'mass'>) {
  return b.kind === 'blackhole' ? modelMassLabel(b.mass, formatMass(b.mass)) : `${formatMass(b.mass)} M⊕`;
}
export function planetSubtype(b: Body) {
  return b.kind === 'rocky'
    ? ROCKY_VARIANTS[b.variant % ROCKY_VARIANTS.length]
    : b.kind === 'gas'
      ? GAS_VARIANTS[b.variant % GAS_VARIANTS.length]
      : b.kind === 'moon'
        ? MOON_VARIANTS[b.variant % MOON_VARIANTS.length]
        : b.kind === 'dwarf'
          ? DWARF_VARIANTS[b.variant % DWARF_VARIANTS.length]
          : b.kind === 'blackhole'
            ? BLACK_HOLE_VARIANTS[b.variant % BLACK_HOLE_VARIANTS.length]
            : b.kind === 'nebula'
              ? NEBULA_VARIANTS[b.variant % NEBULA_VARIANTS.length]
              : TYPES[b.kind].label;
}
/** Base spin in radians per simulated second at 1×, by kind. Exhibit pacing: fast enough to read on screen. */
const SPIN_RATES: Partial<Record<Body['kind'], number>> = {
  pulsar: 3.8,
  gas: 1.25,
  rocky: 0.8,
  dwarf: 0.6,
  moon: 0.35,
  asteroid: 1.4,
  comet: 0.9,
  brown: 0.9,
  star: 0.3,
  protostar: 1,
  blackhole: 0,
};
/** Each body turns at its own rate (±25% around its kind's base) so a field of worlds never spins in lockstep. */
export function spinRate(b: Body) {
  const base = SPIN_RATES[b.kind] ?? 0.25;
  return b.kind === 'pulsar' || b.kind === 'blackhole' ? base : base * (0.75 + seeded(b.id, 17) * 0.5);
}
