/**
 * app.js
 * Hoofdlogica voor Dikke Poes Zoekboek (1,5 jaar).
 * - Standaardscherm: Zoekboek & Kiekeboe met alle 8 platen uit het boek + 4 tikbare woordjes per plaat
 * - Alle 7 tekenfilmbewegingen van de dikke oranje poes:
 *   gluren, waggelend binnenlopen, zitten/knipperen/staart zwiepen, blij springen,
 *   op de rug rollen met pootjes omhoog, rekken & gapen, en gedag zwaaien + slapen
 * - Alleen ouders kunnen via 2 seconden vasthouden op het slotje wisselen van activiteit, plaat of slaaptimer
 */

import { ToddlerAudio } from './audio.js';
import { renderCatDefs, renderCatGroup, renderCatSvg } from './cat.js';
import {
  ZOEKBOEK_WORLDS,
  renderItemArt,
  renderSpotArt,
  renderWorldSceneBackdrop,
} from './worlds.js';

const audio = new ToddlerAudio();

/**
 * Hoe goed de poes te zien is. 'scale' en 'visible' (deel dat boven de verstopplek uitsteekt)
 * gelden voor niveau 1 t/m 3; niveau 4 gebruikt de kleine gluurplekjes uit worlds.js.
 */
const LEVELS = {
  1: { pose: 'sit', top: 31, height: 154, scale: 1.1, visible: 0.8, tapMargin: 34, hintMs: 6000 },
  2: { pose: 'sit', top: 31, height: 154, scale: 0.86, visible: 0.56, tapMargin: 18, hintMs: 6500 },
  3: { pose: 'peek-head', top: 83, height: 83, scale: 0.78, visible: 0.8, tapMargin: 8, hintMs: 7000 },
  4: { hintMs: 8000 },
};
const TITLE_BOTTOM = 84; // onderkant van de titel in de plaat

const SETTINGS_KEY = 'dikke-poes-instellingen';

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
  } catch {
    return {};
  }
}

const saved = loadSettings();
audio.sfxEnabled = saved.sfx !== false;
audio.voiceEnabled = saved.voice !== false;
audio.musicEnabled = saved.music !== false;

const STATE = {
  started: false,
  mode: 'kiekeboe', // 'kiekeboe' | 'verzorgen' | 'dieren' | 'kleuren'
  level: LEVELS[saved.level] ? saved.level : 1,
  worldIndex: 0,
  autoAdvanceWorld: true,
  findsOnCurrentPage: 0,
  hidingSpotIndex: 0,
  lastSpotIndex: -1,
  catFound: false,
  reactionStep: 0,
  careMoodIndex: 0,
  hintTimer: null,
  nextRoundTimer: null,
  calloutTimer: null,
  // Slaap-slot
  sleepLimitMinutes: [3, 5, 10, 15].includes(saved.minutes) ? saved.minutes : 0,
  sleepEndTime: 0,
  sleepTickInterval: null,
  twilightTriggered: false,
  sleepingLocked: false,
  bedtimeTimers: [],
};

function saveSettings() {
  try {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({
        level: STATE.level,
        minutes: STATE.sleepLimitMinutes,
        sfx: audio.sfxEnabled,
        voice: audio.voiceEnabled,
        music: audio.musicEnabled,
      })
    );
  } catch {
    // Zonder opslag (privémodus) werkt het spel gewoon door
  }
}

// DOM-referenties
const appFrame = document.getElementById('app-frame');
const screenTitle = document.getElementById('screen-title');
const stage = document.getElementById('stage');
const zoekrand = document.getElementById('zoekrand');
const wordCallout = document.getElementById('word-callout');
const wordCalloutIcon = document.getElementById('word-callout-icon');
const wordCalloutText = document.getElementById('word-callout-text');
const splashOverlay = document.getElementById('splash-overlay');
const splashPlayBtn = document.getElementById('splash-play-btn');
const parentBtn = document.getElementById('parent-btn');
const holdHint = document.getElementById('hold-hint');
const parentModal = document.getElementById('parent-modal');
const modalCloseBtn = document.getElementById('modal-close');
const twilightOverlay = document.getElementById('twilight-overlay');
const bedtimeOverlay = document.getElementById('bedtime-overlay');
const bedtimeCat = document.getElementById('bedtime-cat');
const bedtimeTitle = document.getElementById('bedtime-title');
const bedtimeSub = document.getElementById('bedtime-sub');
const timerReadout = document.getElementById('timer-readout');
const toggleAutoWorld = document.getElementById('toggle-auto-world');
const toggleSfx = document.getElementById('toggle-sfx');
const toggleMusic = document.getElementById('toggle-music');
const toggleVoice = document.getElementById('toggle-voice');
const sleepNowBtn = document.getElementById('sleep-now-btn');

/* ==========================================================================
   1. Kartonboek-Voorkant (Cover in Zoekboek-Stijl)
   ========================================================================== */

function initCoverScreen() {
  const topStrip = document.getElementById('cover-items-top');
  const bottomStrip = document.getElementById('cover-items-bottom');
  const medallion = document.getElementById('cover-medallion');

  const renderMini = (id) => `
    <svg class="cover-mini-svg" viewBox="-36 -36 72 72" aria-hidden="true">
      ${renderItemArt(id)}
    </svg>
  `;

  if (topStrip) {
    topStrip.innerHTML = ['wortels', 'kikker', 'klok', 'lieveheersbeestje'].map(renderMini).join('');
  }
  if (bottomStrip) {
    bottomStrip.innerHTML = ['theepot', 'bal', 'eend', 'ster'].map(renderMini).join('');
  }

  if (medallion) {
    medallion.innerHTML = `
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <defs>
          ${renderCatDefs('cover-cat')}
          <clipPath id="cover-circle-clip">
            <circle cx="120" cy="120" r="108" />
          </clipPath>
        </defs>
        <circle cx="120" cy="120" r="108" fill="#CFD7DF" stroke="#2C1A10" stroke-width="2.5" />
        <g clip-path="url(#cover-circle-clip)">
          <!-- Groene struik en sprietjes achter de poes zoals op de voorkant -->
          <path d="M 32 156 C 36 112, 78 90, 122 96 C 168 90, 204 114, 206 156 Z"
            fill="#6E8D46" stroke="#2C1A10" stroke-width="2.2" />
          <!-- Nieuwsgierig konijntje rechtsachter in het groen -->
          <g transform="translate(174, 108) scale(0.85)">
            ${renderItemArt('konijn')}
          </g>
          <path d="M 24 166 L 34 122 L 48 164 L 62 118 L 76 164 M 150 162 L 164 116 L 176 162 L 194 124 L 204 166"
            fill="#8DA646" stroke="#2C1A10" stroke-width="2" stroke-linejoin="round" />
          <!-- Zandpad -->
          <path d="M 0 156 Q 120 142 240 158 L 240 240 L 0 240 Z"
            fill="#D4AC54" stroke="#2C1A10" stroke-width="2.2" />
          <!-- Waggelende dikke oranje poes met hoge vlag-staart -->
          <g transform="translate(10, 28) scale(0.98)">
            ${renderCatGroup('walk', { prefix: 'cover-cat' })}
          </g>
        </g>
        <circle cx="120" cy="120" r="108" fill="none" stroke="#2C1A10" stroke-width="2.6" />
      </svg>
    `;
  }
}

/* ==========================================================================
   2. Pupillen die Meekijken met het Vingertje + Woordkaartje
   ========================================================================== */

function updatePupilGaze(clientX, clientY) {
  const rect = appFrame.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
  const px = Math.max(-2.1, Math.min(2.1, nx * 2.1));
  const py = Math.max(-1.8, Math.min(1.8, ny * 1.8));
  appFrame.style.setProperty('--px', `${px.toFixed(2)}px`);
  appFrame.style.setProperty('--py', `${py.toFixed(2)}px`);
}

function showWordCallout(iconId, text) {
  clearTimeout(STATE.calloutTimer);
  wordCalloutIcon.innerHTML = renderItemArt(iconId);
  wordCalloutText.textContent = text;
  wordCallout.classList.add('visible');
  STATE.calloutTimer = setTimeout(() => {
    wordCallout.classList.remove('visible');
  }, 2100);
}

function highlightZoekrandButton(itemId) {
  const buttons = zoekrand.querySelectorAll('.zoekrand-item');
  buttons.forEach((btn) => {
    const match = btn.dataset.itemId === itemId;
    btn.classList.toggle('highlighted', match);
  });
  setTimeout(() => {
    buttons.forEach((btn) => btn.classList.remove('highlighted'));
  }, 1100);
}

function bindInteractiveKey(el, handler) {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handler(e);
    }
  });
}

/* ==========================================================================
   3. Hoofdspel: Zoekboek & Kiekeboe (Alle 8 Platen + 4 Woordjes per Plaat)
   ========================================================================== */

/** Kiest een verstopplek waar de (grote) poes past, liefst een andere dan de vorige keer. */
function pickNextHidingSpot(spotTops) {
  const level = LEVELS[STATE.level];
  const catAbove = level.scale ? level.height * level.scale * level.visible : 0;
  const all = spotTops.map((_, idx) => idx);
  const fitting = all.filter((idx) => spotTops[idx] - catAbove >= TITLE_BOTTOM);
  const roomy = fitting.length ? fitting : all;
  const fresh = roomy.filter((idx) => idx !== STATE.lastSpotIndex);
  const options = fresh.length ? fresh : roomy;
  STATE.lastSpotIndex = options[Math.floor(Math.random() * options.length)];
  return STATE.lastSpotIndex;
}

/** Zet de poes achter zijn verstopplek, zo groot als bij het gekozen niveau hoort. */
function placeHiddenCat(world) {
  const nodes = [...stage.querySelectorAll('.spot-node')];
  const boxes = nodes.map((node) => node.querySelector('.spot-visual').getBBox());
  STATE.hidingSpotIndex = pickNextHidingSpot(world.spots.map((spot, i) => spot.y + boxes[i].y));

  const level = LEVELS[STATE.level];
  const spot = world.spots[STATE.hidingSpotIndex];
  const node = nodes[STATE.hidingSpotIndex];
  const box = boxes[STATE.hidingSpotIndex];
  let pose = spot.peek.type;
  let transform = `translate(${spot.peek.dx}, ${spot.peek.dy}) rotate(${spot.peek.rotate || 0}) scale(${spot.peek.scale || 0.45}) translate(-110, -148)`;

  if (level.scale) {
    pose = level.pose;
    const catHeight = level.height * level.scale;
    const halfWidth = 70 * level.scale;
    // Midden boven de verstopplek, maar altijd helemaal binnen de plaat (rechts steekt de staart uit)
    const wantedX = spot.x + box.x + box.width / 2;
    const x = Math.max(halfWidth + 8, Math.min(392 - 84 * level.scale, wantedX)) - spot.x;
    const catTop = box.y - catHeight * level.visible;
    transform = `translate(${x}, ${catTop}) scale(${level.scale}) translate(-110, ${-level.top})`;

    // Ruim tikvlak voor kleine vingertjes: de hele poes plus een rand
    const m = level.tapMargin;
    const hit = node.querySelector('rect');
    hit.setAttribute('x', x - halfWidth - m);
    hit.setAttribute('y', catTop - m);
    hit.setAttribute('width', (halfWidth + m) * 2);
    hit.setAttribute('height', box.y + box.height - catTop + m * 2);
    node.parentNode.appendChild(node); // vóór de andere spullen
    node.parentNode.appendChild(stage.querySelector('#active-cat-layer'));
  }

  const slot = node.querySelector('.cat-peek-slot');
  slot.innerHTML = `
    <g class="cat-popup level-${STATE.level}">
      <g class="cat-peek-holder" transform="${transform}">
        ${renderCatGroup(pose, { prefix: 'scene-cat' })}
      </g>
    </g>
  `;

  // Opduiken en wegduiken: de poes krimpt tot hij helemaal achter de verstopplek past
  const popup = slot.querySelector('.cat-popup');
  const cat = popup.getBBox();
  const fit = Math.min((box.width * 0.6) / cat.width, (box.height * 0.6) / cat.height, 1);
  const vars = {
    '--cat-x': cat.x + cat.width / 2,
    '--cat-y': cat.y + cat.height / 2,
    '--hide-x': box.x + box.width / 2,
    '--hide-y': box.y + box.height / 2,
  };
  Object.entries(vars).forEach(([name, value]) => popup.style.setProperty(name, `${value}px`));
  popup.style.setProperty('--hide-scale', fit);
}

function scheduleIdleHint() {
  clearTimeout(STATE.hintTimer);
  if (STATE.mode !== 'kiekeboe' || STATE.catFound || STATE.sleepingLocked || !STATE.started) return;

  STATE.hintTimer = setTimeout(() => {
    if (STATE.mode !== 'kiekeboe' || STATE.catFound || STATE.sleepingLocked) return;
    const activeSpotEl = stage.querySelector(`.spot-node[data-spot-index="${STATE.hidingSpotIndex}"]`);
    if (activeSpotEl) {
      activeSpotEl.classList.remove('hinting', 'rustling');
      void activeSpotEl.offsetWidth;
      activeSpotEl.classList.add('hinting', 'rustling');
      // Zit de poes net weggedoken, laat hem dan bij zijn miauw meteen opduiken
      const popup = activeSpotEl.querySelector('.cat-popup');
      if (Number(getComputedStyle(popup).opacity) < 0.1) {
        const levelClass = `level-${STATE.level}`;
        popup.classList.remove(levelClass);
        popup.getBoundingClientRect();
        popup.classList.add('from-hiding', levelClass);
      }
      audio.playMeow(true);
    }
    scheduleIdleHint();
  }, LEVELS[STATE.level].hintMs);
}

function renderZoekrandItems(items, onSelect, cols = 4) {
  zoekrand.classList.remove('hidden');
  zoekrand.classList.toggle('cols-3', cols === 3);
  zoekrand.innerHTML = items
    .map(
      (item) => `
      <button type="button" class="zoekrand-item" data-item-id="${item.id}" aria-label="${item.label}">
        <svg class="zoekrand-thumb" viewBox="-36 -36 72 72" aria-hidden="true">
          ${renderItemArt(item.id)}
        </svg>
        <span class="zoekrand-label">${(item.displayLabel || item.label).replace('\n', '<br />')}</span>
      </button>
    `
    )
    .join('');

  zoekrand.querySelectorAll('.zoekrand-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = items.find((it) => it.id === btn.dataset.itemId);
      if (found) onSelect(found);
    });
  });
}

function renderKiekeboeWorld({ announce = false } = {}) {
  clearTimeout(STATE.hintTimer);
  clearTimeout(STATE.nextRoundTimer);
  STATE.catFound = false;

  const world = ZOEKBOEK_WORLDS[STATE.worldIndex];

  screenTitle.textContent = `Dikke Poes Zoekboek: ${world.title}`;
  syncParentPills();

  // Render de grote samenhangende zoekplaat (400 x 620)
  const wordsSvg = world.words
    .map(
      (w) => `
      <g
        class="word-node"
        data-word-id="${w.id}"
        transform="translate(${w.x}, ${w.y})"
        role="button"
        tabindex="0"
        aria-label="${w.label}"
      >
        <rect x="-42" y="-42" width="84" height="84" rx="14" fill="transparent" />
        <g class="word-visual">
          ${renderItemArt(w.id)}
        </g>
      </g>
    `
    )
    .join('');

  const spotsSvg = world.spots
    .map((spot, idx) => {
      return `
        <g
          class="spot-node"
          data-spot-index="${idx}"
          transform="translate(${spot.x}, ${spot.y})"
          role="button"
          tabindex="0"
          aria-label="Zoek bij ${spot.label}"
        >
          <rect x="-54" y="-56" width="108" height="110" rx="16" fill="transparent" />
          <g class="cat-peek-slot"></g>
          <g class="surprise-slot"></g>
          <g class="spot-visual">
            ${renderSpotArt(spot.id)}
          </g>
        </g>
      `;
    })
    .join('');

  const darkCls = world.darkHeader ? 'on-dark' : '';

  stage.innerHTML = `
    <div class="page-title-overlay">
      <h2 class="page-hand-title ${darkCls}">${world.title}</h2>
      <p class="page-sub-line ${darkCls}">Waar zit de poes verstopt?</p>
    </div>
    <svg class="world-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid meet">
      <defs>${renderCatDefs('scene-cat')}</defs>
      ${renderWorldSceneBackdrop(world.id)}
      ${wordsSvg}
      ${spotsSvg}
      <g id="active-cat-layer"></g>
    </svg>
  `;

  placeHiddenCat(world);

  // Koppel de 4 tikbare woordjes in de plaat én in de blauwe zoekrand onderaan
  const triggerWordItem = (wordObj) => {
    if (STATE.sleepingLocked) return;
    const node = stage.querySelector(`.word-node[data-word-id="${wordObj.id}"]`);
    if (node) {
      node.classList.remove('popped');
      void node.offsetWidth;
      node.classList.add('popped');
    }
    highlightZoekrandButton(wordObj.id);
    showWordCallout(wordObj.id, wordObj.label);
    audio.playByName(wordObj.sound);
    audio.speak(wordObj.label, { force: true });
  };

  stage.querySelectorAll('.word-node').forEach((node) => {
    const wordObj = world.words.find((w) => w.id === node.dataset.wordId);
    if (!wordObj) return;
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerWordItem(wordObj);
    });
    bindInteractiveKey(node, () => triggerWordItem(wordObj));
  });

  renderZoekrandItems(world.words, triggerWordItem, 4);

  // Koppel de 4 verstopplekken
  stage.querySelectorAll('.spot-node').forEach((node) => {
    const idx = Number(node.dataset.spotIndex);
    const handleTap = (e) => {
      e.stopPropagation();
      handleSpotTap(idx, node, world);
    };
    node.addEventListener('click', handleTap);
    bindInteractiveKey(node, handleTap);
  });

  if (announce && STATE.started) {
    audio.playRustle();
    audio.speak([world.title, STATE.level === 1 ? 'Tik maar op de poes!' : 'Waar is de poes?'], {
      force: true,
    });
  }

  scheduleIdleHint();
}

function handleSpotTap(idx, spotNode, world) {
  if (STATE.sleepingLocked || STATE.catFound) return;
  const spot = world.spots[idx];

  if (idx !== STATE.hidingSpotIndex) {
    // Geen foutmelding: laat de verstopplek ritselen en een vriendelijk verrassingsdiertje opduiken
    spotNode.classList.remove('rustling');
    void spotNode.offsetWidth;
    spotNode.classList.add('rustling');
    audio.playRustle();

    const surpriseSlot = spotNode.querySelector('.surprise-slot');
    if (surpriseSlot && spot.surprise) {
      surpriseSlot.innerHTML = `
        <g class="surprise-pop" transform="translate(0, -34) scale(0.82)">
          ${renderItemArt(spot.surprise.id)}
        </g>
      `;
      showWordCallout(spot.surprise.id, spot.surprise.label);
      audio.playByName(spot.surprise.sound);
      audio.speak(spot.surprise.label, { force: true });
    }
    scheduleIdleHint();
    return;
  }

  // GEVONDEN! Laat de poes met echte Dikkie-Dik tekenfilm-motoriek tevoorschijn komen
  STATE.catFound = true;
  clearTimeout(STATE.hintTimer);

  const peekHolder = spotNode.querySelector('.cat-popup');
  if (peekHolder) peekHolder.remove();
  spotNode.classList.add('opened');

  audio.playPeekaboo();
  setTimeout(() => audio.playMeow(false), 180);

  const activeLayer = stage.querySelector('#active-cat-layer');
  if (!activeLayer) return;

  // Roteer door de geliefde bewegingen zodat het kind ze allemaal ziet:
  // 0: Waggelend naar voren lopen -> zitten & zwaaien
  // 1: Blij uit de verstopplek springen -> zitten & staart zwiepen
  // 2: Waggelend naar voren lopen -> op de rug rollen met 4 sprelende pootjes omhoog
  // 3: Waggelend naar voren lopen -> kattenrug rekken -> zitten & spinnen
  const sequence = STATE.reactionStep % 4;
  STATE.reactionStep += 1;

  const startX = spot.x - 95;
  const startY = Math.min(445, Math.max(185, spot.y - 82));
  const targetX = 102;
  const targetY = 414;

  const initialPose = sequence === 1 ? 'jump' : 'walk';
  const spokenLines = [
    'Kiekeboe! Daar is de poes!',
    'Hopla! Gevonden!',
    'Kiekeboe! Kriebel op mijn buikje!',
    'Miauw! Goed gevonden!',
  ];
  audio.speak(spokenLines[sequence], { force: true });

  activeLayer.innerHTML = `
    <g
      id="found-cat-mover"
      class="stage-cat-mover"
      transform="translate(${startX}, ${startY}) scale(0.88)"
      role="button"
      tabindex="0"
      aria-label="Aai de gevonden poes"
    >
      ${renderCatGroup(initialPose, { prefix: 'scene-cat' })}
    </g>
  `;

  const mover = activeLayer.querySelector('#found-cat-mover');
  if (!mover) return;

  if (initialPose === 'walk') {
    audio.playWaddleSteps(5);
  } else {
    audio.playBounce();
  }

  // Start de waggel- of sprongverplaatsing naar het midden van de kamer
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mover.setAttribute('transform', `translate(${targetX}, ${targetY}) scale(0.95)`);
    });
  });

  // Na aankomst in het midden: voer de karakterbeweging uit
  setTimeout(() => {
    if (!STATE.catFound || STATE.mode !== 'kiekeboe' || !mover.isConnected) return;
    audio.playPurr(false);
    if (sequence === 0) {
      mover.innerHTML = renderCatGroup('wave', { prefix: 'scene-cat' });
    } else if (sequence === 2) {
      mover.innerHTML = renderCatGroup('roll', { prefix: 'scene-cat' });
    } else if (sequence === 3) {
      mover.innerHTML = renderCatGroup('stretch', { prefix: 'scene-cat' });
      setTimeout(() => {
        if (STATE.catFound && mover.isConnected) {
          mover.innerHTML = renderCatGroup('sit', { prefix: 'scene-cat' });
        }
      }, 1100);
    } else {
      mover.innerHTML = renderCatGroup('sit', { prefix: 'scene-cat' });
    }
  }, 920);

  // Als de dreumes op de gevonden poes zelf tikt: extra rollen/springen/spinnen!
  let petCount = 0;
  const petFoundCat = (e) => {
    e.stopPropagation();
    if (STATE.sleepingLocked) return;
    petCount += 1;
    const petPoses = ['roll', 'jump', 'wave', 'sit'];
    const nextPose = petPoses[petCount % petPoses.length];
    mover.innerHTML = renderCatGroup(nextPose, { prefix: 'scene-cat' });
    if (nextPose === 'roll' || nextPose === 'sit') {
      audio.playPurr(false);
    } else {
      audio.playBounce();
      audio.playMeow(false);
    }
    // Geef het kind even extra tijd om te aaien voor het volgende potje begint
    scheduleNextKiekeboeRound(2500);
  };
  mover.addEventListener('click', petFoundCat);
  bindInteractiveKey(mover, petFoundCat);

  STATE.findsOnCurrentPage += 1;
  scheduleNextKiekeboeRound(3100);
}

function scheduleNextKiekeboeRound(delayMs) {
  clearTimeout(STATE.nextRoundTimer);
  STATE.nextRoundTimer = setTimeout(() => {
    if (STATE.sleepingLocked || STATE.mode !== 'kiekeboe') return;
    if (STATE.autoAdvanceWorld && STATE.findsOnCurrentPage >= 3) {
      STATE.findsOnCurrentPage = 0;
      STATE.worldIndex = (STATE.worldIndex + 1) % ZOEKBOEK_WORLDS.length;
      renderKiekeboeWorld({ announce: true });
    } else {
      renderKiekeboeWorld({ announce: false });
    }
  }, delayMs);
}

/* ==========================================================================
   4. Extra Ouder-Activiteiten (Aaien & Voeren, Dierengeluiden, Kleuren & Muziek)
   ========================================================================== */

function renderVerzorgenMode() {
  clearTimeout(STATE.hintTimer);
  clearTimeout(STATE.nextRoundTimer);
  screenTitle.textContent = 'Dikke Poes: Aaien en Voeren';

  stage.innerHTML = `
    <div class="page-title-overlay">
      <h2 class="page-hand-title">Aaien en voeren</h2>
      <p class="page-sub-line">Kriebel mijn buikje of geef iets lekkers</p>
    </div>
    <svg class="care-svg world-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid meet">
      <defs>${renderCatDefs('care-cat')}</defs>
      ${renderWorldSceneBackdrop('woonkamer')}
      <!-- Groot zacht kleed midden op de vloer -->
      <ellipse cx="200" cy="498" rx="146" ry="56" fill="#C97428" stroke="#2C1A10" stroke-width="2.4" />
      <ellipse cx="200" cy="498" rx="122" ry="42" fill="#E3B33C" stroke="#2C1A10" stroke-width="2" />
      <g id="care-treat-slot" transform="translate(88, 518)"></g>
      <g
        id="care-cat-actor"
        class="stage-cat-mover"
        transform="translate(76, 286) scale(1.18)"
        role="button"
        tabindex="0"
        aria-label="Aai de dikke oranje poes"
      >
        ${renderCatGroup('sit', { prefix: 'care-cat' })}
      </g>
    </svg>
  `;

  const catActor = stage.querySelector('#care-cat-actor');
  const treatSlot = stage.querySelector('#care-treat-slot');

  const cycleCatPet = () => {
    if (STATE.sleepingLocked) return;
    const poses = [
      { pose: 'roll', text: 'Lekker kriebelen!', sound: () => audio.playPurr(false) },
      { pose: 'jump', text: 'Hopla, blij!', sound: () => { audio.playBounce(); audio.playMeow(false); } },
      { pose: 'wave', text: 'Hallo lieverd!', sound: () => audio.playMeow(false) },
      { pose: 'stretch', text: 'Even lekker rekken!', sound: () => audio.playYawn() },
      { pose: 'sit', text: 'Prrr, wat fijn!', sound: () => audio.playPurr(false) },
    ];
    const pick = poses[STATE.careMoodIndex % poses.length];
    STATE.careMoodIndex += 1;
    catActor.innerHTML = renderCatGroup(pick.pose, { prefix: 'care-cat' });
    pick.sound();
    audio.speak(pick.text, { force: true });
  };

  catActor.addEventListener('click', cycleCatPet);
  bindInteractiveKey(catActor, cycleCatPet);

  const careItems = [
    { id: 'vis', label: 'het visje', speech: 'Lekker visje! Hap hap!' },
    { id: 'melk', label: 'de melk', speech: 'Slurp slurp, lekkere melk!' },
    { id: 'wol', label: 'het bolletje wol', speech: 'Spelen met het bolletje wol!' },
  ];

  renderZoekrandItems(
    careItems,
    (item) => {
      if (STATE.sleepingLocked) return;
      highlightZoekrandButton(item.id);
      showWordCallout(item.id, item.label);
      treatSlot.innerHTML = `<g class="surprise-pop">${renderItemArt(item.id)}</g>`;

      if (item.id === 'wol') {
        catActor.innerHTML = renderCatGroup('jump', { prefix: 'care-cat' });
        audio.playBounce();
        audio.speak(item.speech, { force: true });
        setTimeout(() => {
          if (STATE.mode === 'verzorgen' && catActor.isConnected) {
            catActor.innerHTML = renderCatGroup('roll', { prefix: 'care-cat' });
            audio.playPurr(false);
          }
        }, 900);
      } else {
        catActor.innerHTML = renderCatGroup('walk', { prefix: 'care-cat' });
        catActor.setAttribute('transform', 'translate(42, 304) scale(1.12)');
        audio.playWaddleSteps(4);
        audio.speak(item.speech, { force: true });
        setTimeout(() => {
          if (STATE.mode === 'verzorgen' && catActor.isConnected) {
            audio.playEat();
            catActor.setAttribute('transform', 'translate(76, 286) scale(1.18)');
            catActor.innerHTML = renderCatGroup('sit', { prefix: 'care-cat' });
          }
        }, 850);
      }
    },
    3
  );
}

function renderDierenMode() {
  clearTimeout(STATE.hintTimer);
  clearTimeout(STATE.nextRoundTimer);
  screenTitle.textContent = 'Dikke Poes: Dierengeluiden';

  const animals = [
    { id: 'koe', label: 'de koe', sound: 'cow', x: 108, y: 174, scale: 1.28 },
    { id: 'schaap', label: 'het schaap', sound: 'sheep', x: 292, y: 182, scale: 1.28 },
    { id: 'kip', label: 'de kip', sound: 'chicken', x: 104, y: 318, scale: 1.25 },
    { id: 'eend', label: 'de eend', sound: 'duck', x: 296, y: 318, scale: 1.25 },
    { id: 'kikker', label: 'de kikker', sound: 'frog', x: 96, y: 458, scale: 1.25 },
    { id: 'varken', label: 'het varken', sound: 'pig', x: 302, y: 462, scale: 1.25 },
  ];

  stage.innerHTML = `
    <div class="page-title-overlay">
      <h2 class="page-hand-title">Dierengeluiden</h2>
      <p class="page-sub-line">Tik op een dier om het te horen</p>
    </div>
    <svg class="animals-svg world-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid meet">
      <defs>${renderCatDefs('animal-cat')}</defs>
      ${renderWorldSceneBackdrop('boerderij')}
      ${animals
        .map(
          (a) => `
          <g
            class="word-node"
            data-word-id="${a.id}"
            transform="translate(${a.x}, ${a.y}) scale(${a.scale})"
            role="button"
            tabindex="0"
            aria-label="${a.label}"
          >
            <rect x="-40" y="-40" width="80" height="80" rx="14" fill="transparent" />
            <g class="word-visual">${renderItemArt(a.id)}</g>
          </g>
        `
        )
        .join('')}
      <!-- Nieuwsgierige oranje poes die onderaan meekijkt -->
      <g transform="translate(122, 444) scale(0.74)">
        ${renderCatGroup('sit', { prefix: 'animal-cat' })}
      </g>
    </svg>
  `;

  const triggerAnimal = (animal) => {
    if (STATE.sleepingLocked) return;
    const node = stage.querySelector(`.word-node[data-word-id="${animal.id}"]`);
    if (node) {
      node.classList.remove('popped');
      void node.offsetWidth;
      node.classList.add('popped');
    }
    highlightZoekrandButton(animal.id);
    showWordCallout(animal.id, animal.label);
    audio.playByName(animal.sound);
    audio.speak(animal.label, { force: true });
  };

  stage.querySelectorAll('.word-node').forEach((node) => {
    const animal = animals.find((a) => a.id === node.dataset.wordId);
    if (!animal) return;
    node.addEventListener('click', () => triggerAnimal(animal));
    bindInteractiveKey(node, () => triggerAnimal(animal));
  });

  renderZoekrandItems(animals.slice(0, 4), triggerAnimal, 4);
}

function renderKleurenMode() {
  clearTimeout(STATE.hintTimer);
  clearTimeout(STATE.nextRoundTimer);
  screenTitle.textContent = 'Dikke Poes: Kleuren en Muziek';
  zoekrand.classList.add('hidden');

  const pots = [
    { id: 'oranje', label: 'oranje', hex: '#E45D15', note: 523.25, x: 70, y: 492 },
    { id: 'geel', label: 'geel', hex: '#E8C638', note: 587.33, x: 156, y: 492 },
    { id: 'blauw', label: 'blauw', hex: '#5D93CE', note: 659.25, x: 244, y: 492 },
    { id: 'groen', label: 'groen', hex: '#6F983D', note: 783.99, x: 330, y: 492 },
  ];

  stage.innerHTML = `
    <div class="page-title-overlay">
      <h2 class="page-hand-title">Kleuren en muziek</h2>
      <p class="page-sub-line">Tik op een verfpotje om te schilderen</p>
    </div>
    <svg class="colors-svg world-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid meet">
      <defs>${renderCatDefs('paint-cat')}</defs>
      <rect x="-120" y="-140" width="640" height="560" fill="#EFE7D8" />
      <rect x="-120" y="420" width="640" height="360" fill="#C98A32" />
      <line x1="-120" y1="420" x2="520" y2="420" stroke="#2C1A10" stroke-width="2.4" />
      <!-- Tekenvel op het ezelbord -->
      <rect x="34" y="102" width="332" height="220" rx="6" fill="#FAF6ED" stroke="#2C1A10" stroke-width="2.4" />
      <g id="paint-splashes"></g>

      <!-- Vrolijke poes naast het tekenvel -->
      <g id="paint-cat-actor" transform="translate(114, 266) scale(0.78)">
        ${renderCatGroup('sit', { prefix: 'paint-cat' })}
      </g>

      <!-- Vier grote gouache-verfpotjes op tafel -->
      ${pots
        .map(
          (p) => `
          <g
            class="paint-pot-node"
            data-color-id="${p.id}"
            transform="translate(${p.x}, ${p.y})"
            role="button"
            tabindex="0"
            aria-label="Kleur ${p.label}"
          >
            <rect x="-40" y="-48" width="80" height="96" rx="12" fill="transparent" />
            <g class="paint-pot-art">
              <path d="M -28 -22 L 28 -22 L 24 34 C 22 40, -22 40, -24 34 Z"
                fill="${p.hex}" stroke="#2C1A10" stroke-width="2.4" stroke-linejoin="round" />
              <ellipse cx="0" cy="-22" rx="29" ry="8" fill="#F7F2E7" stroke="#2C1A10" stroke-width="2.2" />
              <ellipse cx="0" cy="-22" rx="22" ry="5" fill="${p.hex}" />
              <text x="0" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#2C1A10">${p.label}</text>
            </g>
          </g>
        `
        )
        .join('')}
    </svg>
  `;

  const splashes = stage.querySelector('#paint-splashes');
  const paintCat = stage.querySelector('#paint-cat-actor');
  let splashIdx = 0;

  const triggerColor = (pot) => {
    if (STATE.sleepingLocked) return;
    audio.playNote(pot.note, 0, 0.42, 0.22);
    audio.playNote(pot.note * 1.25, 0.08, 0.36, 0.14);
    audio.speak(pot.label, { force: true });

    const sx = 82 + ((splashIdx * 67) % 236);
    const sy = 148 + ((splashIdx * 53) % 128);
    splashIdx += 1;

    if (splashes.children.length >= 10) {
      splashes.removeChild(splashes.firstChild);
    }
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${sx}, ${sy})`);
    g.innerHTML = `
      <path d="M -22 -4 C -24 -18, -4 -24, 10 -18 C 24 -14, 28 4, 18 14 C 6 24, -20 16, -22 -4 Z"
        fill="${pot.hex}" stroke="#2C1A10" stroke-width="2" opacity="0.92" />
    `;
    splashes.appendChild(g);

    paintCat.innerHTML = renderCatGroup(splashIdx % 2 === 0 ? 'jump' : 'wave', { prefix: 'paint-cat' });
    setTimeout(() => {
      if (STATE.mode === 'kleuren' && paintCat.isConnected) {
        paintCat.innerHTML = renderCatGroup('sit', { prefix: 'paint-cat' });
      }
    }, 750);
  };

  stage.querySelectorAll('.paint-pot-node').forEach((node) => {
    const pot = pots.find((p) => p.id === node.dataset.colorId);
    if (!pot) return;
    node.addEventListener('click', () => triggerColor(pot));
    bindInteractiveKey(node, () => triggerColor(pot));
  });
}

function renderActiveMode({ announce = false } = {}) {
  wordCallout.classList.remove('visible');
  syncParentPills();

  if (STATE.mode === 'kiekeboe') {
    renderKiekeboeWorld({ announce });
  } else if (STATE.mode === 'verzorgen') {
    renderVerzorgenMode();
    if (announce) audio.speak('Aaien en voeren!', { force: true });
  } else if (STATE.mode === 'dieren') {
    renderDierenMode();
    if (announce) audio.speak('Dierengeluiden!', { force: true });
  } else if (STATE.mode === 'kleuren') {
    renderKleurenMode();
    if (announce) audio.speak('Kleuren en muziek!', { force: true });
  }
}

/* ==========================================================================
   5. Slaap-Slot Timer & Bedtijd-Ritueel (Waggelen -> Rekken & Gapen -> Zwaaien -> Slapen)
   ========================================================================== */

function clearBedtimeSequenceTimers() {
  STATE.bedtimeTimers.forEach((t) => clearTimeout(t));
  STATE.bedtimeTimers = [];
}

function setSleepTimerMinutes(minutes) {
  STATE.sleepLimitMinutes = minutes;
  clearInterval(STATE.sleepTickInterval);
  STATE.twilightTriggered = false;
  twilightOverlay.classList.remove('active');

  if (minutes <= 0) {
    STATE.sleepEndTime = 0;
    timerReadout.textContent = 'Uit';
    syncParentPills();
    return;
  }

  STATE.sleepEndTime = Date.now() + minutes * 60 * 1000;
  updateTimerReadout();
  STATE.sleepTickInterval = setInterval(checkSleepTimer, 1000);
  syncParentPills();
}

function updateTimerReadout() {
  if (STATE.sleepLimitMinutes <= 0 || !STATE.sleepEndTime) {
    timerReadout.textContent = 'Uit';
    return;
  }
  const remainingSec = Math.max(0, Math.ceil((STATE.sleepEndTime - Date.now()) / 1000));
  const m = Math.floor(remainingSec / 60);
  const s = String(remainingSec % 60).padStart(2, '0');
  timerReadout.textContent = `${m}:${s}`;
}

function checkSleepTimer() {
  if (STATE.sleepingLocked || !STATE.sleepEndTime) return;
  const remainingMs = STATE.sleepEndTime - Date.now();
  updateTimerReadout();

  if (remainingMs <= 60000 && remainingMs > 0 && !STATE.twilightTriggered) {
    STATE.twilightTriggered = true;
    twilightOverlay.classList.add('active');
    audio.playTwilightChime();
    audio.speak('Het wordt langzaam avond. Zo meteen gaat de poes slapen.', {
      force: true,
      soft: true,
    });
  }

  if (remainingMs <= 0) {
    clearInterval(STATE.sleepTickInterval);
    triggerBedtime();
  }
}

function triggerBedtime() {
  clearTimeout(STATE.hintTimer);
  clearTimeout(STATE.nextRoundTimer);
  clearBedtimeSequenceTimers();
  closeParentModal();

  STATE.sleepingLocked = true;
  audio.stopMusic();
  twilightOverlay.classList.remove('active');
  bedtimeOverlay.classList.add('active');
  bedtimeOverlay.setAttribute('aria-hidden', 'false');

  // Stap 1: Poes waggelt naar voren
  bedtimeCat.innerHTML = renderCatSvg('walk', { prefix: 'bed-walk' });
  bedtimeTitle.textContent = 'De poes wordt moe...';
  bedtimeSub.textContent = 'Even naar voren waggelen en lekker uitrekken.';
  audio.playWaddleSteps(4);

  // Stap 2: Grote kattenrek en geeuw
  STATE.bedtimeTimers.push(
    setTimeout(() => {
      if (!STATE.sleepingLocked) return;
      bedtimeCat.innerHTML = renderCatSvg('stretch', { prefix: 'bed-stretch' });
      bedtimeTitle.textContent = 'Grote geeuw...';
      bedtimeSub.textContent = 'De poes rekt zijn ruggetje uit.';
      audio.playYawn();
    }, 1500)
  );

  // Stap 3: Rechtop zitten en gedag zwaaien ("Dag dag!")
  STATE.bedtimeTimers.push(
    setTimeout(() => {
      if (!STATE.sleepingLocked) return;
      bedtimeCat.innerHTML = renderCatSvg('wave', { prefix: 'bed-wave' });
      bedtimeTitle.textContent = 'Dag dag!';
      bedtimeSub.textContent = 'Wat hebben we fijn gespeeld. Tot de volgende keer!';
      audio.playMeow(true);
      audio.speak('Dag dag! De poes gaat lekker slapen. Welterusten!', {
        force: true,
        soft: true,
      });
    }, 3400)
  );

  // Stap 4: Opkrullen in het rieten mandje, zachtjes ademend op slot
  STATE.bedtimeTimers.push(
    setTimeout(() => {
      if (!STATE.sleepingLocked) return;
      bedtimeCat.innerHTML = renderCatSvg('sleep', { prefix: 'bed-sleep' });
      bedtimeTitle.textContent = 'Slaap lekker, poes';
      bedtimeSub.textContent = 'Ssst... de poes slaapt in zijn mandje.';
      audio.playLullaby();
    }, 6200)
  );
}

function wakeFromBedtime() {
  clearBedtimeSequenceTimers();
  STATE.sleepingLocked = false;
  bedtimeOverlay.classList.remove('active');
  bedtimeOverlay.setAttribute('aria-hidden', 'true');
  audio.startMusic();
  setSleepTimerMinutes(STATE.sleepLimitMinutes);
  renderActiveMode({ announce: true });
}

// Tikken op het vergrendelde slaapscherm maakt de poes NIET wakker, maar geeft een zacht spinnetje
bedtimeOverlay.addEventListener('click', () => {
  if (!STATE.sleepingLocked) return;
  audio.playPurr(true);
});

/* ==========================================================================
   6. 2-Seconden Ouder-Slot & Oudermenu
   ========================================================================== */

let holdTimeout = null;
let hintTimeout = null;
let holdCompleted = false;

function startParentHold(e) {
  if (e.type === 'mousedown' && e.button !== 0) return;
  holdCompleted = false;
  parentBtn.classList.add('holding');
  clearTimeout(holdTimeout);
  holdTimeout = setTimeout(() => {
    holdCompleted = true;
    parentBtn.classList.remove('holding');
    openParentModal();
  }, 1800);
}

function cancelParentHold() {
  clearTimeout(holdTimeout);
  const wasHolding = parentBtn.classList.contains('holding');
  parentBtn.classList.remove('holding');

  if (wasHolding && !holdCompleted) {
    holdHint.classList.add('visible');
    clearTimeout(hintTimeout);
    hintTimeout = setTimeout(() => holdHint.classList.remove('visible'), 1800);
  }
}

function openParentModal() {
  audio.playPop(90);
  syncParentPills();
  parentModal.classList.add('open');
  parentModal.setAttribute('aria-hidden', 'false');
}

function closeParentModal() {
  parentModal.classList.remove('open');
  parentModal.setAttribute('aria-hidden', 'true');
}

function syncParentPills() {
  document.querySelectorAll('#mode-pills .choice-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === STATE.mode);
  });

  const currentWorld = ZOEKBOEK_WORLDS[STATE.worldIndex];
  document.querySelectorAll('#world-pills .choice-btn').forEach((btn) => {
    btn.classList.toggle('active', currentWorld && btn.dataset.world === currentWorld.id);
  });

  document.querySelectorAll('#level-pills .choice-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.level) === STATE.level);
  });

  document.querySelectorAll('#timer-pills .choice-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.minutes) === STATE.sleepLimitMinutes);
  });

  toggleAutoWorld.setAttribute('aria-checked', String(STATE.autoAdvanceWorld));
  toggleSfx.setAttribute('aria-checked', String(audio.sfxEnabled));
  toggleMusic.setAttribute('aria-checked', String(audio.musicEnabled));
  toggleVoice.setAttribute('aria-checked', String(audio.voiceEnabled));
}

function initControls() {
  // Ouder-slot: 2 seconden ingedrukt houden (ook met toetsenbord Enter/Space)
  parentBtn.addEventListener('pointerdown', startParentHold);
  parentBtn.addEventListener('pointerup', cancelParentHold);
  parentBtn.addEventListener('pointerleave', cancelParentHold);
  parentBtn.addEventListener('pointercancel', cancelParentHold);
  parentBtn.addEventListener('contextmenu', (e) => e.preventDefault());

  parentBtn.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      startParentHold(e);
    }
  });
  parentBtn.addEventListener('keyup', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      cancelParentHold();
    }
  });

  modalCloseBtn.addEventListener('click', closeParentModal);
  parentModal.addEventListener('click', (e) => {
    if (e.target === parentModal) closeParentModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && parentModal.classList.contains('open')) {
      closeParentModal();
    }
  });

  // Activiteit kiezen
  document.querySelectorAll('#mode-pills .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      STATE.mode = btn.dataset.mode;
      if (STATE.sleepingLocked) {
        wakeFromBedtime();
      } else {
        renderActiveMode({ announce: true });
      }
      closeParentModal();
    });
  });

  // Niveau kiezen (1 = makkelijk, 4 = moeilijk)
  document.querySelectorAll('#level-pills .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      STATE.level = Number(btn.dataset.level);
      STATE.mode = 'kiekeboe';
      STATE.findsOnCurrentPage = 0;
      saveSettings();
      if (STATE.sleepingLocked) {
        wakeFromBedtime();
      } else {
        renderActiveMode({ announce: true });
      }
      closeParentModal();
    });
  });

  // Zoekplaat kiezen (alle 8 thema's uit het boek)
  document.querySelectorAll('#world-pills .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = ZOEKBOEK_WORLDS.findIndex((w) => w.id === btn.dataset.world);
      if (idx >= 0) {
        STATE.worldIndex = idx;
        STATE.mode = 'kiekeboe';
        STATE.findsOnCurrentPage = 0;
        if (STATE.sleepingLocked) {
          wakeFromBedtime();
        } else {
          renderKiekeboeWorld({ announce: true });
        }
        closeParentModal();
      }
    });
  });

  // Automatisch bladeren
  toggleAutoWorld.addEventListener('click', () => {
    STATE.autoAdvanceWorld = !STATE.autoAdvanceWorld;
    syncParentPills();
  });

  // Slaaptimer knoppen (als het scherm op slot zat en ouder kiest een timer of Uit, ontgrendel dan ook)
  document.querySelectorAll('#timer-pills .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mins = Number(btn.dataset.minutes);
      if (STATE.sleepingLocked) {
        clearBedtimeSequenceTimers();
        STATE.sleepingLocked = false;
        bedtimeOverlay.classList.remove('active');
        bedtimeOverlay.setAttribute('aria-hidden', 'true');
        audio.startMusic();
        renderActiveMode({ announce: false });
      }
      setSleepTimerMinutes(mins);
      saveSettings();
    });
  });

  sleepNowBtn.addEventListener('click', () => {
    triggerBedtime();
  });

  // Geluid & Nederlandse stem schakelaars
  toggleSfx.addEventListener('click', () => {
    audio.sfxEnabled = !audio.sfxEnabled;
    if (audio.sfxEnabled) audio.playPop(60);
    saveSettings();
    syncParentPills();
  });

  toggleMusic.addEventListener('click', () => {
    audio.setMusicEnabled(!audio.musicEnabled);
    saveSettings();
    syncParentPills();
  });

  toggleVoice.addEventListener('click', () => {
    audio.voiceEnabled = !audio.voiceEnabled;
    if (audio.voiceEnabled) audio.speak('Nederlandse stem aan', { force: true });
    else audio.stopSpeaking();
    saveSettings();
    syncParentPills();
  });

  // Geen geluid als de app op de achtergrond staat of de telefoon op slot gaat
  document.addEventListener('visibilitychange', () => {
    if (!audio.ctx) return;
    if (document.hidden) audio.ctx.suspend();
    else audio.ctx.resume();
  });

  // Pupillen volgen het vingertje over het hele boek
  appFrame.addEventListener('pointerdown', (e) => updatePupilGaze(e.clientX, e.clientY));
  appFrame.addEventListener('pointermove', (e) => updatePupilGaze(e.clientX, e.clientY));

  // Kartonboek openen vanaf het omslag
  splashPlayBtn.addEventListener('click', () => {
    audio.unlock();
    STATE.started = true;
    splashOverlay.classList.add('hidden');
    audio.playPeekaboo();
    const world = ZOEKBOEK_WORLDS[STATE.worldIndex];
    audio.speak([world.title, STATE.level === 1 ? 'Tik maar op de poes!' : 'Kiekeboe, waar is de poes?'], {
      force: true,
    });
    audio.startMusic();
    setSleepTimerMinutes(STATE.sleepLimitMinutes);
    scheduleIdleHint();
  });
}

/* ==========================================================================
   Opstarten
   ========================================================================== */

/** Alle zinnen die de app kan zeggen; elke zin heeft een opname in de map stem/. */
export const SPOKEN_LINES = [
  ...ZOEKBOEK_WORLDS.flatMap((world) => [
    world.title,
    ...world.words.map((word) => word.label),
    ...world.spots.map((spot) => spot.surprise.label),
  ]),
  'Waar is de poes?',
  'Kiekeboe, waar is de poes?',
  'Tik maar op de poes!',
  'Kiekeboe! Daar is de poes!',
  'Hopla! Gevonden!',
  'Kiekeboe! Kriebel op mijn buikje!',
  'Miauw! Goed gevonden!',
  'Lekker kriebelen!',
  'Hopla, blij!',
  'Hallo lieverd!',
  'Even lekker rekken!',
  'Prrr, wat fijn!',
  'Lekker visje! Hap hap!',
  'Slurp slurp, lekkere melk!',
  'Spelen met het bolletje wol!',
  'oranje',
  'geel',
  'blauw',
  'groen',
  'Aaien en voeren!',
  'Dierengeluiden!',
  'Kleuren en muziek!',
  'Het wordt langzaam avond. Zo meteen gaat de poes slapen.',
  'Dag dag! De poes gaat lekker slapen. Welterusten!',
  'Nederlandse stem aan',
];

audio.preloadVoice(SPOKEN_LINES);
initCoverScreen();
initControls();
renderKiekeboeWorld({ announce: false });
