// ─── Mascot Physics ───────────────────────────────────────────────────────────

export interface MascotPhysics {
  size: number;         // 1–10, raw mass / body scale
  speed: number;        // 1–10, burst quickness
  agility: number;      // 1–10, evasion / direction change
  weaponry: number;     // 1–10, claws / horns / beak / mass as weapon
  intelligence: number; // 1–10, reading the opponent
  chaos: number;        // 1–10, unpredictability
}

// ─── Stats (Task 2 simplified model) ─────────────────────────────────────────

export interface Stats {
  ranking: number;          // US News rank (lower = better)
  endowment: number;        // in billions, e.g. 3.66
  upsetProbability: number; // 0.0–1.0
  chaosVariance: number;    // 0.0–1.0, driven by animal type
}

// ─── Rich Data ────────────────────────────────────────────────────────────────

export interface TheoryReach {
  primaryThinker: string;
  secondaryThinker?: string | null;
  costume: string;
}

export interface CostumeRack {
  buildings: string[];
  traditions: string[];
  geography: string[];
  famousDeadAlums: string[];
  rivalName: string;
  localDetails: string[];
  vibeStatement: string;
  recognitionGap: string;
}

export interface SatireProfile {
  selfMyth: string;
  rivalTease: string;
  internalJoke: string;
  prestigeCaricature: string;
}

// ─── School ───────────────────────────────────────────────────────────────────

export interface School {
  id: string;
  schoolName: string;
  mascotName: string;
  mascotProperName?: string | null;
  species: string;
  color: string;
  physicalFeatures: string[];
  moves: string[];
  stats: Stats;
  physics: MascotPhysics;
  theoryReach: TheoryReach;
  costumeRack: CostumeRack;
  satireProfile: SatireProfile;
}

// ─── Events ───────────────────────────────────────────────────────────────────

export type EnvironmentalEvent =
  | 'snow_squall'
  | 'muddy_field'
  | 'documentary_crew'
  | 'trustee_summit'
  | 'student_protest'
  | 'rival_chant_escalation';

export type InstitutionalEvent =
  | 'donor_murmur'
  | 'historical_ghost'
  | 'endowment_ripple'
  | 'alumni_surge'
  | 'existential_doubt_wave';

export interface BattleEvents {
  environmental: EnvironmentalEvent;
  institutional: InstitutionalEvent | null;
}

// ─── Battle Outcome ───────────────────────────────────────────────────────────

export type DecidingFactor = 'physical' | 'ranking' | 'chaos';

export type OpeningMove = 'physical' | 'psychological' | 'chaos';

export interface Beat {
  id: 'scene' | 'entrance' | 'exchange' | 'trope' | 'winner';
  content: string;
  isWinner?: boolean;
  winner?: School;
}

export type OutcomeDriver =
  | 'belief_surge'
  | 'prestige_weight'
  | 'endurance_grind'
  | 'myth_anomaly'
  | 'anxiety_collapse'
  | 'earnest_holdout'
  | 'institutional_intervention'
  | 'underdog_surge';

export interface BattleResult {
  winner: School;
  loser: School;
  events: BattleEvents;
  driver: OutcomeDriver;
  decidingFactor: DecidingFactor;
  fightDuration: number;        // 0–1: quick (<0.3) | medium (0.3–0.7) | grind (>0.7)
  beliefSurgeOccurred: boolean; // true when lower-ranked school wins (upset)
  finalScores: { a: number; b: number };
  margin: number;
}
