# Mascot Smackdown: Claude Code Spec
## What to build next — full instructions

---

## CONTEXT

This is a Vite + TypeScript app already running at localhost:5173. It has:
- `/src/data` — school and mascot data (currently 3 schools, needs expansion)
- `/src/engine` — battle outcome logic
- `/src/narration` — narration generation
- `main.ts`, `types.ts`

The app already works: pick two schools, hit a button, get narration output + winner.

**Do not rebuild from scratch. Extend what exists.**

---

## TASK 1: QUICK FIXES (do these first)

1. **Rename the button** from "Fight" to "Smackdown"
2. **Hide trope tags** from UI output — they should drive narration logic internally but never render visibly to the user (things like "snow squall", "alumni surge", "endurance grind" appearing at the top of output)

---

## TASK 2: SIMPLIFY THE STATS MODEL

The current stats (BeliefDensity, PrestigeGravity, InstitutionalAnxiety, etc.) are overcomplicated and hard to populate meaningfully. Replace with four stats per school:

```typescript
stats: {
  ranking: number,        // US News rank (lower = better)
  endowment: number,      // in billions, e.g. 3.66
  upsetProbability: number, // 0.0–1.0, default 0.1, higher for bigger ranking gaps
  chaosVariance: number   // 0.0–1.0, driven by animal type (see notes below)
}
```

**chaosVariance by animal type:**
- Extinct/imaginary animals (Mammoth, Purple Cow, Camel): 0.8
- Predators (Polar Bear, Panther, Bobcat, Bantam): 0.6
- Working animals (Mule, Continental/human): 0.5
- Large/slow animals (Elephant): 0.4

**Engine logic:**
- Base outcome: lower ranking number wins
- Upset condition: `Math.random() < upsetProbability * rankingGap / 10`
- Ranking gap = Math.abs(school1.ranking - school2.ranking)
- Bigger gap = higher upset chance for the underdog = Chip on the Shoulder trope fires more

---

## TASK 3: REPLACE DATA FILES

Replace the current school data with the full 11-school dataset in `mascot_data.json` (provided separately). The shape is:

```typescript
interface School {
  id: string
  schoolName: string
  mascotName: string
  mascotProperName?: string
  species: string
  physicalFeatures: string[]
  moves: string[]
  stats: Stats
  theoryReach: TheoryReach
  costumeRack: CostumeRack
  satireProfile: SatireProfile
}

interface TheoryReach {
  primaryThinker: string
  secondaryThinker?: string
  costume: string  // how this school reaches — e.g. "in French", "via the Federalist Papers"
}

interface CostumeRack {
  buildings: string[]
  traditions: string[]
  geography: string[]
  famousDeadAlums: string[]
  rivalName: string
  localDetails: string[]
  vibeStatement: string
  recognitionGap: string  // what people confuse this school with
}

interface SatireProfile {
  selfMyth: string        // what the school believes about itself
  rivalTease: string      // what it says about its rival
  internalJoke: string    // something students would recognize
  prestigeCaricature: string // the institutional move it makes when losing
}
```

---

## TASK 4: UPDATE NARRATION ENGINE

The narration should follow this 7-beat structure. Each beat is a function that takes two school objects and the battle outcome, and returns a string.

```
Beat 1: SCENE
  - Physical location of school A (the "home" school, randomly assigned)
  - Weather, time of year, specific geographic detail
  - Tone: deadpan ESPN. The narrator treats this as real sport.

Beat 2: ENTRANCE  
  - Both mascots arrive carrying their full institutional identity
  - Use mascotProperName if available, otherwise mascotName
  - One sentence each. Physicality visible immediately.

Beat 3: FIRST STRIKE
  - Aggressor (usually higher-ranked school) opens
  - Either psychological (prestige signaling, theory reach) or physical (species move)
  - Dressed in aggressor's costume rack

Beat 4: RESPONSE
  - Opposite register from first strike
  - If first strike was psychological, response is physical (and vice versa)
  - Dressed in responder's costume rack

Beat 5: MID-BATTLE VIBE
  - The crowd, the alumni section, the energy
  - Fire THE ALUMNI SECTION trope here
  - Dress in school-specific costume (vibeStatement, recognitionGap)

Beat 6: TURNING POINT
  - This is where the deciding trope fires
  - Select trope based on trigger conditions (see TROPE LIBRARY below)
  - Winner is already determined by engine — narrator explains it, doesn't decide it

Beat 7: WINNER CALL
  - Decisive but wry
  - Losing school's reframe already beginning
  - One sentence for the winner, one for the loser
```

---

## TASK 5: IMPLEMENT THE TROPE LIBRARY

Create a `tropes.ts` file with these tropes. Each matchup selects 1-2 tropes to fire based on trigger conditions. Never fire the same trope on both sides simultaneously.

```typescript
const TROPES = {

  OVERTHINK_SPIRAL: {
    trigger: (school1, school2) => Math.abs(school1.stats.ranking - school2.stats.ranking) > 10,
    firesOn: 'higher_ranked',
    beats: [
      // Mascot gets hit, retreats into knowledge
      // Cycle: 1 institutional fact → 1 theory reach → "none of this is helping" → action or interruption
      // Use school.theoryReach.primaryThinker and school.theoryReach.costume
      // Use 1-2 items from school.costumeRack.famousDeadAlums or school.costumeRack.traditions
      // End: either shakes it off (wins) or gets interrupted by opponent (loses)
    ]
  },

  CHIP_ON_SHOULDER: {
    trigger: (school1, school2) => Math.abs(school1.stats.ranking - school2.stats.ranking) > 10,
    firesOn: 'lower_ranked',
    beats: [
      // Lower-ranked school converts resentment into one decisive move
      // Does NOT spiral. Just acts.
      // Reference school.satireProfile.selfMyth — they believe in themselves
      // The move is impulsive and it works
    ]
  },

  ENDOWMENT_SHIFTS: {
    trigger: (school1, school2) => Math.abs(school1.stats.endowment - school2.stats.endowment) > 1.0,
    firesOn: 'higher_endowment',
    beats: [
      // Something financial moves in the background
      // Nobody says it out loud
      // "It would be cynical to call it money. It would be naive not to."
      // Someone feels steadier. The other mascot notices without being able to name it.
    ]
  },

  ALUMNI_SECTION: {
    trigger: () => true, // fires in every matchup
    firesOn: 'both',     // but dressed differently per school
    beats: [
      // "The conviction of people who once got into a very good school
      //  — and are going to hold on tight to that for as long as they can."
      // Use school.costumeRack.vibeStatement
      // Use school.costumeRack.recognitionGap for the recognition wound
      // "tax-deductible belief"
    ]
  },

  THE_REFRAME: {
    trigger: (school1, school2, winner) => school1.stats.ranking < school2.stats.ranking && winner === school2.id,
    firesOn: 'losing_higher_ranked',
    beats: [
      // Institution begins converting loss into narrative
      // A statement will be issued. It will be well-written.
      // Use school.satireProfile.prestigeCaricature
      // "The development office will not be mentioned."
    ]
  },

  CLIMATE_EXTINCTION: {
    trigger: (school) => ['polar_bear', 'mammoth', 'purple_cow', 'camel'].includes(school.species),
    firesOn: 'matching_school',
    beats: [
      // Existential species weight as burden AND fuel
      // Polar Bear: 26,000 left, thinks about this constantly
      // Mammoth: extinct, somehow here anyway, completely unbothered
      // Purple Cow: not a real thing, moves with unquestioned confidence
      // Camel: the humps
    ]
  },

  BODY_DOES_WHAT_MIND_WONT: {
    trigger: (school) => school.stats.chaosVariance > 0.5,
    firesOn: 'higher_chaos',
    beats: [
      // Animal instinct fires
      // Use school.physicalFeatures and school.moves
      // The body solves what thinking couldn't
      // Opponent didn't prepare for the absence of strategy
    ]
  },

  FAMOUS_DEAD_ALUM: {
    trigger: (school) => school.costumeRack.famousDeadAlums.length > 0,
    firesOn: 'randomly_selected',
    beats: [
      // A ghost gets invoked
      // Either genuinely useful or completely beside the point
      // Use school.costumeRack.famousDeadAlums[0]
      // "History has arrived uninvited."
    ]
  },

  THE_ARRANGEMENT: {
    trigger: (school) => school.stats.endowment > 2.0,
    firesOn: 'higher_endowment',
    beats: [
      // Something happens offscreen
      // A call is made. Nobody says why. Everyone knows.
      // Flavor by school — see satireProfile.prestigeCaricature
      // "No ruling is issued, but the outcome feels settled."
    ]
  }

}
```

---

## TASK 6: NARRATION VOICE RULES

Enforce these in the narration generator. These are non-negotiable:

1. **No winking.** If the joke requires the reader to intuit the connection, state the connection plainly. The humor comes from truth said plainly.

2. **Complete the thought.** Never write "these facts do not cancel each other out exactly." Write what they actually mean together.

3. **ESPN deadpan.** The narrator treats all of this as real sport. No ironic distance. No "lol." Pure gravitas applied to objectively absurd events.

4. **Mascots are earnest.** They don't know they're in a comedy. The Mammoth is not aware it's funny that it's extinct. It just is extinct, and it's here anyway.

5. **Dress every trope.** Every shared trope must be dressed in school-specific costume before it fires. Never use a generic beat when a specific one is available.

6. **No repeated beats.** The narration engine should track which tropes have fired and not repeat them in the same matchup.

7. **More ESPN, less sociology.** "The Polar Bear outlasts through the radical act of not collapsing" is too literary. "The Polar Bear gets up. Jumbo looks unsettled." is better.

---

## CANON LINES (use these verbatim or close to verbatim)

These have been tested and approved. Work them in where natural:

- *"The conviction of people who once got into a very good school — and are going to hold on tight to that for as long as they can."*
- *"They desperately wish that someone outside of Maine could be persuaded to care."* [CBB schools]
- *"Tax-deductible belief."*
- *"The Mammoth is, to be precise, extinct. This is not a metaphor."*
- *"The Panther arrives with the quiet confidence of a school that has never once questioned its own relevance."*
- *"It would be cynical to call it money. It would be naive not to."*
- *"A statement will be issued. It will be well-written. The development office will not be mentioned."*
- *"None of this is helping."* [end of Overthink Spiral fact-cycle]

---

## WHAT NOT TO BUILD YET

- No UI redesign
- No scoring history
- No multiplayer
- No mobile optimization
- No additional conferences or schools beyond NESCAC

Focus only on: data expansion, stat simplification, narration engine upgrade, trope library implementation.
