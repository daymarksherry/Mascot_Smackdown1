import { SCHOOLS } from './data/schools.js';
import { runBattle } from './engine/battle.js';
import { narrate } from './narration/narrator.js';
import type { Beat, OpeningMove, School } from './types.js';

// ─── State ────────────────────────────────────────────────────────────────────

type AppState = 'setup' | 'fighting' | 'winner';

let state: AppState = 'setup';
let beats: Beat[] = [];
let beatIndex = 0;
let currentResult: { winner: School; winnerLine: string } | null = null;
let openingMove: OpeningMove = 'physical';

// ─── DOM Refs ─────────────────────────────────────────────────────────────────

const screenSetup   = document.getElementById('screen-setup')!;
const screenFight   = document.getElementById('screen-fight')!;
const screenWinner  = document.getElementById('screen-winner')!;

const selectA       = document.getElementById('select-a') as HTMLSelectElement;
const selectB       = document.getElementById('select-b') as HTMLSelectElement;
const smackdownBtn  = document.getElementById('smackdown-btn') as HTMLButtonElement;
const moveBtns      = document.querySelectorAll<HTMLButtonElement>('.move-btn');

const fightSchools  = document.getElementById('fight-schools')!;
const progressDots  = document.getElementById('progress-dots')!;
const beatContent   = document.getElementById('beat-content')!;

const winnerSchoolName = document.getElementById('winner-school-name')!;
const mascotCircle     = document.getElementById('mascot-circle')!;
const winnerLine       = document.getElementById('winner-line')!;
const btnAgain         = document.getElementById('btn-again')!;
const btnShare         = document.getElementById('btn-share')!;
const shareToast       = document.getElementById('share-toast')!;

// ─── Screen transitions ───────────────────────────────────────────────────────

function showScreen(id: string) {
  document.querySelectorAll<HTMLElement>('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id)!.classList.add('active');
}

// ─── Populate dropdowns ───────────────────────────────────────────────────────

function populateSelect(el: HTMLSelectElement, skipId: string) {
  while (el.options.length > 1) el.remove(1);
  SCHOOLS.forEach(s => {
    if (s.id === skipId) return;
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.schoolName} ${s.mascotName}`;
    el.appendChild(opt);
  });
}

function initDropdowns() {
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Choose a school…';
  placeholder.disabled = true;
  placeholder.selected = true;

  selectA.appendChild(placeholder.cloneNode(true));
  selectB.appendChild(placeholder.cloneNode(true));

  SCHOOLS.forEach(s => {
    const optA = document.createElement('option');
    optA.value = s.id;
    optA.textContent = `${s.schoolName} ${s.mascotName}`;
    selectA.appendChild(optA);

    const optB = document.createElement('option');
    optB.value = s.id;
    optB.textContent = `${s.schoolName} ${s.mascotName}`;
    selectB.appendChild(optB);
  });

  // Defaults: Bowdoin / Middlebury
  const bowIndex = SCHOOLS.findIndex(s => s.id === 'BOW');
  const midIndex = SCHOOLS.findIndex(s => s.id === 'MID');
  if (bowIndex >= 0) selectA.selectedIndex = bowIndex + 1;
  if (midIndex >= 0) selectB.selectedIndex = midIndex + 1;

  updateSmackdownBtn();
}

function updateSmackdownBtn() {
  const aVal = selectA.value;
  const bVal = selectB.value;
  smackdownBtn.disabled = !aVal || !bVal || aVal === bVal;
}

selectA.addEventListener('change', () => {
  openingMove = 'physical';
  moveBtns.forEach(b => b.classList.toggle('selected', b.dataset.move === 'physical'));
  updateSmackdownBtn();
});

selectB.addEventListener('change', () => {
  openingMove = 'physical';
  moveBtns.forEach(b => b.classList.toggle('selected', b.dataset.move === 'physical'));
  updateSmackdownBtn();
});

// ─── Opening move selection ───────────────────────────────────────────────────

moveBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    moveBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    openingMove = btn.dataset.move as OpeningMove;
  });
});

// ─── Beat content renderer ────────────────────────────────────────────────────

function renderBeatContent(beat: Beat): string {
  const lines = beat.content.split('\n');
  const groups: string[][] = [];
  let current: string[] = [];

  lines.forEach(line => {
    if (line.trim() === '') {
      if (current.length) { groups.push(current); current = []; }
    } else {
      current.push(line);
    }
  });
  if (current.length) groups.push(current);

  const labelRe = /^(PAT|LOU):\s*/;
  const stageRe = /^\[(.+)\]$/;

  function renderGroup(group: string[]): string {
    return group.map(line => {
      const stageMatch = line.match(stageRe);
      if (stageMatch) {
        return `<div class="dialogue-line"><em class="stage-direction">${stageMatch[1]}</em></div>`;
      }
      const labelMatch = line.match(labelRe);
      if (labelMatch) {
        const speaker = labelMatch[1];
        const text = line.replace(labelRe, '');
        return `<div class="dialogue-line"><span class="speaker">${speaker}</span><span class="dialogue">${text}</span></div>`;
      }
      // plain narration line — no speaker label
      return `<div class="dialogue-line"><span class="speaker"></span><span class="dialogue">${line}</span></div>`;
    }).join('');
  }

  return groups.map(g => `<div class="dialogue-block">${renderGroup(g)}</div>`).join('');
}

// ─── Progress dots ────────────────────────────────────────────────────────────

function renderDots(total: number, current: number) {
  progressDots.innerHTML = '';
  // total = beats.length - 1 (exclude winner beat from dots)
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (i < current) dot.classList.add('done');
    else if (i === current) dot.classList.add('active');
    progressDots.appendChild(dot);
  }
}

// ─── Show beat ────────────────────────────────────────────────────────────────

function showBeat(index: number) {
  const beat = beats[index];
  const fightBeats = beats.filter(b => !b.isWinner).length;

  beatContent.style.opacity = '0';
  setTimeout(() => {
    beatContent.innerHTML = `
      <div class="beat-id-label">${beat.id}</div>
      ${renderBeatContent(beat)}
    `;
    beatContent.style.opacity = '1';
    beatContent.style.animation = 'none';
    void beatContent.offsetWidth; // reflow
    beatContent.style.animation = '';
  }, 150);

  renderDots(fightBeats, index);
}

// ─── Start fight ──────────────────────────────────────────────────────────────

function startFight() {
  const idA = selectA.value;
  const idB = selectB.value;
  if (!idA || !idB || idA === idB) return;

  const schoolA = SCHOOLS.find(s => s.id === idA)!;
  const schoolB = SCHOOLS.find(s => s.id === idB)!;

  const result = runBattle(schoolA, schoolB);
  beats = narrate(result, openingMove);
  beatIndex = 0;

  // Store for winner screen
  const winnerBeat = beats.find(b => b.isWinner);
  const winnerFirstLine = winnerBeat
    ? winnerBeat.content.split('\n').find(l => l.trim() && !l.startsWith('PAT:') && !l.startsWith('LOU:')) || winnerBeat.content.split('\n')[0]
    : '';
  currentResult = {
    winner: result.winner,
    winnerLine: winnerFirstLine.replace(/^(PAT|LOU):\s*/, ''),
  };

  fightSchools.textContent = `${schoolA.mascotName} vs ${schoolB.mascotName}`;
  state = 'fighting';
  showScreen('screen-fight');
  showBeat(0);
}

// ─── Advance beat ─────────────────────────────────────────────────────────────

function advanceBeat() {
  if (state !== 'fighting') return;

  beatIndex++;

  if (beatIndex >= beats.length) {
    showWinner();
    return;
  }

  const beat = beats[beatIndex];
  if (beat.isWinner) {
    showBeat(beatIndex);
    // Next tap goes to winner screen
  } else {
    showBeat(beatIndex);
  }
}

screenFight.addEventListener('click', () => {
  if (state === 'fighting') {
    if (beats[beatIndex]?.isWinner) {
      showWinner();
    } else {
      advanceBeat();
    }
  }
});

// ─── Winner screen ────────────────────────────────────────────────────────────

function showWinner() {
  if (!currentResult) return;
  state = 'winner';

  const { winner, winnerLine: line } = currentResult;

  winnerSchoolName.textContent = winner.schoolName.toUpperCase();
  mascotCircle.textContent = winner.mascotName;
  mascotCircle.style.background = winner.color || '#444';

  // Pick a readable text color based on background brightness
  const hex = (winner.color || '#444').replace('#', '');
  const r = parseInt(hex.substring(0,2)||'44', 16);
  const g = parseInt(hex.substring(2,4)||'44', 16);
  const b = parseInt(hex.substring(4,6)||'44', 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  mascotCircle.style.color = brightness > 128 ? '#111' : '#fff';

  winnerLine.textContent = line;
  showScreen('screen-winner');
}

// ─── Again / Share ────────────────────────────────────────────────────────────

btnAgain.addEventListener('click', () => {
  state = 'setup';
  beats = [];
  beatIndex = 0;
  currentResult = null;
  showScreen('screen-setup');
});

btnShare.addEventListener('click', () => {
  if (!currentResult) return;
  const shareText = `${currentResult.winnerLine} — Mascot Smackdown NESCAC Edition`;
  navigator.clipboard.writeText(shareText).then(() => {
    shareToast.classList.add('visible');
    setTimeout(() => shareToast.classList.remove('visible'), 2000);
  }).catch(() => {
    // fallback: show toast anyway
    shareToast.textContent = 'Share text ready';
    shareToast.classList.add('visible');
    setTimeout(() => shareToast.classList.remove('visible'), 2000);
  });
});

// ─── Smackdown button ─────────────────────────────────────────────────────────

smackdownBtn.addEventListener('click', startFight);

// ─── Shake to smackdown ───────────────────────────────────────────────────────

let shakeLastTime = 0;
const SHAKE_THRESHOLD = 15;

if (typeof DeviceMotionEvent !== 'undefined') {
  window.addEventListener('devicemotion', (e: DeviceMotionEvent) => {
    if (state !== 'setup') return;
    const acc = e.accelerationIncludingGravity;
    if (!acc) return;
    const total = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
    const now = Date.now();
    if (total > SHAKE_THRESHOLD && now - shakeLastTime > 1000) {
      shakeLastTime = now;
      if (!smackdownBtn.disabled) startFight();
    }
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────

initDropdowns();
