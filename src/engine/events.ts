import type { School, EnvironmentalEvent, InstitutionalEvent, BattleEvents } from '../types.js';

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const ENVIRONMENTAL_EVENTS: EnvironmentalEvent[] = [
  'snow_squall',
  'muddy_field',
  'documentary_crew',
  'trustee_summit',
  'student_protest',
  'rival_chant_escalation',
];

// Institutional event probabilities use the new simplified stats.
// endowment drives wealth events; chaosVariance drives existential events;
// famousDeadAlums presence drives historical_ghost.
function rollInstitutionalEvent(a: School, b: School): InstitutionalEvent | null {
  const candidates: Array<{ event: InstitutionalEvent; prob: number }> = [
    {
      event: 'donor_murmur',
      prob: Math.max(a.stats.endowment, b.stats.endowment) * 0.04,
    },
    {
      event: 'historical_ghost',
      prob: (a.costumeRack.famousDeadAlums.length > 0 || b.costumeRack.famousDeadAlums.length > 0) ? 0.22 : 0.05,
    },
    {
      event: 'endowment_ripple',
      prob: Math.max(a.stats.endowment, b.stats.endowment) * 0.03,
    },
    {
      event: 'alumni_surge',
      prob: Math.max(a.stats.upsetProbability, b.stats.upsetProbability) * 1.2,
    },
    {
      event: 'existential_doubt_wave',
      prob: Math.max(a.stats.chaosVariance, b.stats.chaosVariance) * 0.28,
    },
  ];

  const shuffled = [...candidates].sort(() => Math.random() - 0.5);
  for (const c of shuffled) {
    if (Math.random() < c.prob) return c.event;
  }
  return null;
}

export function generateBattleEvents(a: School, b: School): BattleEvents {
  return {
    environmental: pick(ENVIRONMENTAL_EVENTS),
    institutional: rollInstitutionalEvent(a, b),
  };
}
