import type { DecidingFactor, MascotPhysics } from '../types.js';

// ─── Physical matchup factor (returns A's share: 0–1) ────────────────────────

export function calculatePhysical(a: MascotPhysics, b: MascotPhysics, fightDuration: number): number {
  // Quick fight: speed + agility dominate
  const quickA = (a.speed * 0.4) + (a.agility * 0.4) + (a.weaponry * 0.2);
  const quickB = (b.speed * 0.4) + (b.agility * 0.4) + (b.weaponry * 0.2);

  // Long grind: size + weaponry + intelligence dominate
  const longA = (a.size * 0.4) + (a.weaponry * 0.3) + (a.intelligence * 0.3);
  const longB = (b.size * 0.4) + (b.weaponry * 0.3) + (b.intelligence * 0.3);

  const rawA = (quickA * (1 - fightDuration)) + (longA * fightDuration);
  const rawB = (quickB * (1 - fightDuration)) + (longB * fightDuration);

  return rawA / (rawA + rawB);
}

// ─── Ranking factor (returns A's share: ~0.3–0.7) ────────────────────────────

export function calculateRanking(rankA: number, rankB: number): number {
  // Lower rank number = better school. Positive gap means A is better.
  return 0.5 + (rankB - rankA) / 100;
}

// ─── Chaos factor (returns A's share: 0–1) ───────────────────────────────────

export function calculateChaos(chaosA: number, chaosB: number): number {
  return chaosA / (chaosA + chaosB);
}

// ─── Deciding factor (which of the three mattered most) ──────────────────────

export function getDecidingFactor(physical: number, ranking: number, chaos: number): DecidingFactor {
  const factors: { name: DecidingFactor; contribution: number }[] = [
    { name: 'physical', contribution: Math.abs(physical - 0.5) * 0.40 },
    { name: 'ranking',  contribution: Math.abs(ranking  - 0.5) * 0.35 },
    { name: 'chaos',    contribution: Math.abs(chaos    - 0.5) * 0.25 },
  ];
  return factors.sort((a, b) => b.contribution - a.contribution)[0].name;
}
