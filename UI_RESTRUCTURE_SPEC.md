# Mascot Smackdown: UI Restructure Spec
## Transform from single-output to tap-through beat reveal game

---

## CURRENT PROBLEM

The app currently outputs everything at once — a wall of text after
one button press. This feels like a story generator, not a game.

## TARGET EXPERIENCE

A tap-through reveal. Each tap shows one beat. Screen clears between
beats. Anticipation builds between taps. Total experience: 90 seconds.
Playable in a grocery store line. Shareable in one tap.

---

## SCREEN FLOW

### SCREEN 1: SETUP

Layout:
- App title: "MASCOT SMACKDOWN" — large, bold, top center
- Subtitle: "NESCAC Edition"
- Two school dropdowns: "Choose School A" / "Choose School B"
- One toggle: HOME / AWAY (School A is home by default)
- One choice row labeled "OPENING MOVE":
  - PHYSICAL | PSYCHOLOGICAL | CHAOS
  - Tap to select, selected state visually distinct
- Large SMACKDOWN button at bottom
  - On mobile: also responds to device shake
- Disabled state: button grayed out until both schools selected

Do NOT show:
- Stats
- Rankings  
- Any numeric data
- Explanations of what Physical/Psychological/Chaos means
  (mystery is better — people learn by playing)

---

### SCREEN 2-6: BEAT REVEAL

Layout:
- Top: small progress indicator — dots or "2 of 5" — subtle, top right
- Center: the current beat content
  - Pat/Lou dialogue, displayed as conversation
  - PAT label left-aligned, LOU label left-aligned
  - Max 3 exchanges per beat (Pat line, Lou line, Pat reaction)
  - Large readable font — this is being read on a phone
- Bottom: large TAP ANYWHERE TO CONTINUE prompt
  - Or a subtle animated pulse on the screen
- School names visible somewhere small so you remember who's who

Beat sequence (always this order):
1. SCENE — Pat and Lou open, weather, location, NESCAC banter
2. ENTRANCES — both mascots arrive
3. FIRST EXCHANGE — fires from chosen opening move pool
4. THE TROPE — surprise institutional beat, chosen by engine
5. WINNER CALL — decisive, wry, one beat

Transitions:
- Screen wipes or fades between beats — nothing fancy
- Brief pause (0.3s) before new content appears
- Do NOT show all beats at once
- Do NOT allow scrolling back to previous beats during the fight

---

### SCREEN 7: WINNER

Layout:
- Winner's school name — large, top center
- Mascot image or school color block — center screen, prominent
  (use placeholder colored circle with mascot name if no image yet)
- One closing line — the canonical wry winner call
  displayed large, centered, below the mascot
- Two buttons at bottom:
  - AGAIN — resets to Setup screen, keeps same schools selected
  - SHARE — copies the single best line to clipboard
    with text: "[Line] — Mascot Smackdown NESCAC Edition"

Share mechanic:
- Engine selects the "best" line from the matchup
- Best = highest-rated line from the pools that fired
- If no rating system yet, use the winner call line as default
- Keep share text under 280 characters (Twitter/text friendly)

---

## MOBILE-FIRST REQUIREMENTS

- All tap targets minimum 44px height
- Font size minimum 16px for body text, 24px for beats
- No horizontal scrolling
- Viewport: design for 390px width (iPhone 14 baseline)
- The setup screen should fit without scrolling on a phone
- Beat screens should never require scrolling — if content is too
  long, it needs to be cut, not scrolled
- Shake-to-smackdown: use DeviceMotionEvent if available,
  fall back to button tap gracefully

---

## VISUAL STYLE

Keep it simple and bold. This is not a design sprint.

- Dark background (near-black) — feels like a sports broadcast
- High contrast white text
- One accent color for the SMACKDOWN button — something punchy
- School colors can tint the winner screen if you have them in data
- No gradients, no shadows, no complexity
- The mascot image placeholder: colored circle, mascot name,
  school color background — this is fine for now

Font hierarchy:
- App title: large, bold, maybe all-caps
- Beat content: readable, medium weight, generous line height
- Pat/Lou labels: small, slightly muted, caps
- Dialogue: full size, high contrast

---

## WHAT NOT TO BUILD YET

- No score tracking
- No win/loss history  
- No user accounts
- No animations beyond simple fade transitions
- No sound
- No mascot images (placeholder is fine)
- No sharing to specific platforms — clipboard copy only
- No settings or options screen

---

## IMPLEMENTATION NOTES

The engine already works. The narration already works.
This is purely a display layer change.

The narrate() function in narrator.ts currently returns one long string.
Change it to return an array of beat objects instead:

```typescript
interface Beat {
  id: string        // 'scene' | 'entrance' | 'exchange' | 'trope' | 'winner'
  content: string   // the Pat/Lou dialogue for this beat
  isWinner?: boolean
  winner?: School
}

// narrator.ts returns:
function narrate(result: BattleResult): Beat[]
```

The UI receives the array and reveals one Beat at a time on tap.

State machine for the UI:
```
SETUP → FIGHTING (beat index 0) → FIGHTING (beat 1) → ... → WINNER
```

On "AGAIN": reset to SETUP, preserve school selections.
On new school selection: reset opening move choice.

---

## WHAT TO TELL CLAUDE CODE

Paste this entire document and say:

"Read this UI spec and restructure the app accordingly.
The engine and narration logic stay the same.
Only the display layer changes.
narrator.ts should return Beat[] instead of a string.
The UI should reveal one beat at a time on tap.
Design mobile-first for 390px width.
Use a dark background, high contrast text, simple bold style.
Show me the result on localhost when done."
