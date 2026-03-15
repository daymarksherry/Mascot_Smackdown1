import type { School, BattleResult, OutcomeDriver, DecidingFactor } from '../types.js';
import { calculatePhysical, calculateRanking, calculateChaos, getDecidingFactor } from './stats.js';
import { generateBattleEvents } from './events.js';

// ─── Driver selection ─────────────────────────────────────────────────────────

function determineDriver(
  winner: School,
  loser: School,
  isUpset: boolean,
  decidingFactor: DecidingFactor,
  fightDuration: number,
): OutcomeDriver {
  if (isUpset) {
    const rankingGap = Math.abs(winner.stats.ranking - loser.stats.ranking);
    if (rankingGap > 20) return 'underdog_surge';
    if (decidingFactor === 'chaos') return 'myth_anomaly';
    return 'belief_surge';
  }

  if (decidingFactor === 'physical') {
    return fightDuration > 0.6 ? 'endurance_grind' : 'earnest_holdout';
  }
  if (decidingFactor === 'chaos') return 'myth_anomaly';

  // ranking dominated
  if (winner.stats.ranking <= 5) return 'prestige_weight';
  const endowmentGap = Math.abs(winner.stats.endowment - loser.stats.endowment);
  if (endowmentGap > 1.0) return 'institutional_intervention';
  if (loser.stats.chaosVariance >= 0.7) return 'anxiety_collapse';
  return 'prestige_weight';
}

// ─── Main battle function ─────────────────────────────────────────────────────

export function runBattle(schoolA: School, schoolB: School): BattleResult {
  const events = generateBattleEvents(schoolA, schoolB);

  // Roll fight duration once — shapes physics AND narration style
  const fightDuration = Math.random();

  // Three-factor scores for school A
  const physicalA  = calculatePhysical(schoolA.physics, schoolB.physics, fightDuration);
  const rankingA   = calculateRanking(schoolA.stats.ranking, schoolB.stats.ranking);
  const chaosA     = calculateChaos(schoolA.physics.chaos, schoolB.physics.chaos);

  const decidingFactor = getDecidingFactor(physicalA, rankingA, chaosA);

  let scoreA = (physicalA * 0.40) + (rankingA * 0.35) + (chaosA * 0.25);

  // Anti-streak bias: if same matchup just ran, nudge toward opposite result
  const matchupKey = `${schoolA.id}_${schoolB.id}`;
  const lastWinner = sessionStorage.getItem(matchupKey);
  let variance = (Math.random() - 0.5) * 0.30; // ±0.15
  if (lastWinner === schoolA.id && scoreA > 0.5) variance -= 0.08;
  if (lastWinner === schoolB.id && scoreA < 0.5) variance += 0.08;

  scoreA += variance;

  const winnerIsA = scoreA > 0.5;
  const winner = winnerIsA ? schoolA : schoolB;
  const loser  = winnerIsA ? schoolB : schoolA;

  // Determine if this is an upset (lower-ranked school won)
  const favoriteIsA = schoolA.stats.ranking <= schoolB.stats.ranking;
  const isUpset = winnerIsA !== favoriteIsA;

  // Persist result for anti-streak logic
  sessionStorage.setItem(matchupKey, winner.id);

  const driver = determineDriver(winner, loser, isUpset, decidingFactor, fightDuration);

  // Final scores for margin display (A vs B, not winner vs loser)
  const finalA = winnerIsA ? Math.max(scoreA, 0.51) : Math.min(scoreA, 0.49);
  const margin = Math.abs(finalA - (1 - finalA)) * 100;

  return {
    winner,
    loser,
    events,
    driver,
    decidingFactor,
    fightDuration,
    beliefSurgeOccurred: isUpset,
    finalScores: { a: finalA, b: 1 - finalA },
    margin,
  };
}
