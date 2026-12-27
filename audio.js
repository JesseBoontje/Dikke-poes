/**
 * audio.js
 * Rustige Web Audio API geluidjes en Nederlandse uitspraak voor dreumesen (1,5 jaar).
 * De stem en de achtergrondmuziek zijn vooraf opgenomen (mappen stem/ en muziek/) en worden vooraf ingeladen.
 * Bevat dierengeluiden, voorwerpgeluidjes uit het zoekboek, kattenreacties en een slaapliedje.
 */

const MUSIC_URL = './muziek/poes-waggelt.mp3';
// Het bestand bevat na de lus van 40 s nog een stukje van het begin, zodat herhalen naadloos klinkt
const MUSIC_LOOP = { start: 0.5, end: 40.5 };
const MUSIC_VOLUME = 0.22;
const MUSIC_VOLUME_DURING_SPEECH = 0.07;

/** Bestandsnaam van een opgenomen zin: 'Hopla, blij!' -> './stem/hopla-blij.mp3' */
export function voiceClipUrl(text) {
  const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `./stem/${slug}.mp3`;
}

export class ToddlerAudio {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.voiceEnabled = true;
    this.dutchVoice = null;
    this.lastSpeakAt = 0;
    this.clipFiles = new Map(); // url -> Promise<ArrayBuffer | null>
    this.clipBuffers = new Map(); // url -> Promise<AudioBuffer | null>
    this.speechToken = 0;
    this.speechSources = [];
    this.musicEnabled = true;
    this.musicWanted = false;
    this.musicSource = null;
    this.musicGain = null;
    this._initVoices();
  }

  /** Haalt alle opgenomen zinnen alvast op, zodat de stem direct klinkt. */
  preloadVoice(texts) {
    [...new Set(texts)].forEach((text) => this._fetchClip(voiceClipUrl(text)));
  }

  _fetchClip(url) {
    if (!this.clipFiles.has(url)) {
      const file = fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .catch(() => null)
        .then((data) => {
          if (!data) this.clipFiles.delete(url); // later opnieuw proberen
          return data;
        });
      this.clipFiles.set(url, file);
    }
    return this.clipFiles.get(url);
  }

  _loadBuffer(url) {
    if (!this.clipBuffers.has(url)) {
      const buffer = this._fetchClip(url)
        .then((data) => (data ? this.ctx.decodeAudioData(data.slice(0)) : null))
        .catch(() => null)
        .then((decoded) => {
          if (!decoded) this.clipBuffers.delete(url);
          return decoded;
        });
      this.clipBuffers.set(url, buffer);
    }
    return this.clipBuffers.get(url);
  }

  _initVoices() {
    if (!('speechSynthesis' in window)) return;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      this.dutchVoice =
        voices.find((v) => v.lang.toLowerCase() === 'nl-nl') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('nl')) ||
        null;
    };
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  unlock() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) {
      // Op iPhone: ook geluid als het toestel op stil staat
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
    }
  }

  /** Spreekt één zin of een rijtje zinnen achter elkaar uit met de opgenomen stem. */
  async speak(text, { force = false, soft = false } = {}) {
    if (!this.voiceEnabled) return;
    const now = Date.now();
    if (!force && now - this.lastSpeakAt < 380) return;
    this.lastSpeakAt = now;

    const parts = Array.isArray(text) ? text : [text];
    this.stopSpeaking();
    const token = this.speechToken;
    this.unlock();
    if (!this.ctx) {
      this._speakWithDevice(parts.join('. '), soft);
      return;
    }

    const buffers = await Promise.all(parts.map((part) => this._loadBuffer(voiceClipUrl(part))));
    if (token !== this.speechToken || !this.voiceEnabled) return;
    if (buffers.some((buffer) => !buffer)) {
      this._speakWithDevice(parts.join('. '), soft);
      return;
    }

    const gain = this.ctx.createGain();
    gain.gain.value = soft ? 0.7 : 1;
    gain.connect(this.ctx.destination);
    let startAt = this.ctx.currentTime + 0.02;
    this.speechSources = buffers.map((buffer) => {
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(gain);
      source.start(startAt);
      startAt += buffer.duration + 0.18;
      return source;
    });
    this._setMusicVolume(MUSIC_VOLUME_DURING_SPEECH, 0.12);
    this.speechSources[this.speechSources.length - 1].onended = () => {
      if (token === this.speechToken) this._setMusicVolume(MUSIC_VOLUME, 0.5);
    };
  }

  stopSpeaking() {
    this.speechToken += 1;
    this.speechSources.forEach((source) => source.stop());
    this.speechSources = [];
    this._setMusicVolume(MUSIC_VOLUME, 0.5);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  /** Reserve: de stem van het toestel, alleen als een opname niet geladen kon worden. */
  _speakWithDevice(text, soft) {
    if (!('speechSynthesis' in window)) return;
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'nl-NL';
      if (this.dutchVoice) utter.voice = this.dutchVoice;
      utter.rate = soft ? 0.79 : 0.86;
      utter.pitch = soft ? 1.0 : 1.08;
      utter.volume = soft ? 0.72 : 0.95;
      window.speechSynthesis.speak(utter);
    } catch {
      // Negeer fouten wanneer spraaksynthese niet beschikbaar is
    }
  }

  /** Zachte achtergrondmuziek die rond blijft spelen. */
  async startMusic() {
    this.musicWanted = true;
    if (!this.musicEnabled || this.musicSource) return;
    this.unlock();
    if (!this.ctx) return;
    const buffer = await this._loadBuffer(MUSIC_URL);
    if (!buffer || !this.musicWanted || !this.musicEnabled || this.musicSource) return;

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0;
    this.musicGain.connect(this.ctx.destination);
    this.musicSource = this.ctx.createBufferSource();
    this.musicSource.buffer = buffer;
    this.musicSource.loop = true;
    this.musicSource.loopStart = MUSIC_LOOP.start;
    this.musicSource.loopEnd = MUSIC_LOOP.end;
    this.musicSource.connect(this.musicGain);
    this.musicSource.start();
    this._setMusicVolume(MUSIC_VOLUME, 1.2);
  }

  stopMusic() {
    this.musicWanted = false;
    this._haltMusic();
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = enabled;
    if (!enabled) this._haltMusic();
    else if (this.musicWanted) this.startMusic();
  }

  _haltMusic() {
    if (!this.musicSource) return;
    this._setMusicVolume(0, 0.4);
    this.musicSource.stop(this.ctx.currentTime + 1.6);
    this.musicSource = null;
    this.musicGain = null;
  }

  _setMusicVolume(volume, seconds) {
    if (!this.musicGain) return;
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.setTargetAtTime(volume, this.ctx.currentTime, seconds / 3);
  }

  _ensureCtx() {
    if (!this.sfxEnabled) return null;
    this.unlock();
    return this.ctx;
  }

  playByName(name) {
    switch (name) {
      case 'meow':
        this.playMeow(false);
        break;
      case 'meow-soft':
        this.playMeow(true);
        break;
      case 'purr':
        this.playPurr(false);
        break;
      case 'frog':
        this.playFrog();
        break;
      case 'duck':
        this.playDuck();
        break;
      case 'pig':
        this.playOink();
        break;
      case 'cow':
        this.playCow();
        break;
      case 'sheep':
        this.playSheep();
        break;
      case 'chicken':
        this.playChicken();
        break;
      case 'owl':
        this.playOwl();
        break;
      case 'gull':
        this.playGull();
        break;
      case 'squeak':
        this.playSqueak();
        break;
      case 'bird':
        this.playBird();
        break;
      case 'clock':
        this.playTickTock();
        break;
      case 'teapot':
        this.playWhistle();
        break;
      case 'splash':
      case 'wash':
        this.playSplash();
        break;
      case 'bounce':
        this.playBounce();
        break;
      case 'chime':
        this.playSparkle();
        break;
      case 'crunch':
        this.playEat();
        break;
      default:
        this.playPop();
        break;
    }
  }

  playMeow(quiet = false) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    if (quiet) {
      osc.frequency.setValueAtTime(590, now);
      osc.frequency.exponentialRampToValueAtTime(810, now + 0.11);
      osc.frequency.exponentialRampToValueAtTime(530, now + 0.3);
    } else {
      osc.frequency.setValueAtTime(490, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(410, now + 0.48);
    }

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1060, now);
    filter.Q.setValueAtTime(2.0, now);

    const peak = quiet ? 0.12 : 0.25;
    const dur = quiet ? 0.32 : 0.5;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  playPurr(gentle = false) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(86, now);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(23, now);
    lfoGain.gain.setValueAtTime(gentle ? 0.045 : 0.085, now);

    const peak = gentle ? 0.075 : 0.135;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.1);
    gain.gain.linearRampToValueAtTime(peak * 0.85, now + 0.52);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.8);
    lfo.stop(now + 0.8);
  }

  playYawn() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.35);
    osc.frequency.exponentialRampToValueAtTime(250, now + 0.95);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.02);
  }

  playWaddleSteps(count = 4) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    for (let i = 0; i < count; i += 1) {
      const freq = i % 2 === 0 ? 220 : 265;
      this.playNote(freq, i * 0.16, 0.09, 0.08);
    }
  }

  playRustle() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  playPop(pitchOffset = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const base = 350 + pitchOffset;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.95, now + 0.09);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playBounce() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(250, now + 0.32);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.37);
  }

  playSqueak() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.14].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1850, now + offset);
      osc.frequency.exponentialRampToValueAtTime(2480, now + offset + 0.05);
      osc.frequency.exponentialRampToValueAtTime(1700, now + offset + 0.1);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.09, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.12);
    });
  }

  playBird() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.17].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const startFreq = idx === 0 ? 1460 : 1720;
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(startFreq + 680, now + offset + 0.09);
      osc.frequency.exponentialRampToValueAtTime(startFreq + 200, now + offset + 0.13);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.12, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    });
  }

  playOwl() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [
      [0, 440, 395, 0.24],
      [0.3, 420, 360, 0.42],
    ].forEach(([offset, f1, f2, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f1, now + offset);
      osc.frequency.exponentialRampToValueAtTime(f2, now + offset + dur);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.16, now + offset + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  }

  playGull() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.25].forEach((offset) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920, now + offset);
      osc.frequency.exponentialRampToValueAtTime(1240, now + offset + 0.06);
      osc.frequency.exponentialRampToValueAtTime(680, now + offset + 0.19);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1300, now + offset);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.14, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  }

  playDuck() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.22].forEach((offset) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(335, now + offset);
      osc.frequency.exponentialRampToValueAtTime(235, now + offset + 0.14);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1120, now + offset);
      filter.Q.setValueAtTime(3.0, now + offset);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.19, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.18);
    });
  }

  playChicken() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.15, 0.31].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const base = idx === 2 ? 520 : 420;
      osc.frequency.setValueAtTime(base, now + offset);
      osc.frequency.exponentialRampToValueAtTime(base * 1.32, now + offset + 0.05);
      osc.frequency.exponentialRampToValueAtTime(base * 0.85, now + offset + 0.11);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(950, now + offset);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.17, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.13);
    });
  }

  playCow() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.linearRampToValueAtTime(168, now + 0.25);
    osc.frequency.exponentialRampToValueAtTime(122, now + 0.72);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.78);
  }

  playSheep() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(295, now);
    osc.frequency.linearRampToValueAtTime(270, now + 0.55);

    vib.type = 'sine';
    vib.frequency.setValueAtTime(13, now);
    vibGain.gain.setValueAtTime(16, now);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(860, now);
    filter.Q.setValueAtTime(1.8, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

    vib.connect(vibGain);
    vibGain.connect(osc.frequency);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    vib.start(now);
    osc.stop(now + 0.6);
    vib.stop(now + 0.6);
  }

  playFrog() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.2].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(155, now + offset);
      osc.frequency.exponentialRampToValueAtTime(280, now + offset + 0.12);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.19, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
  }

  playOink() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.2].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sawtooth';
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(480, now + offset);
      filter.Q.setValueAtTime(3.8, now + offset);
      osc.frequency.setValueAtTime(170, now + offset);
      osc.frequency.exponentialRampToValueAtTime(250, now + offset + 0.1);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.19, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
  }

  playTickTock() {
    this.playNote(780, 0.0, 0.06, 0.15);
    this.playNote(560, 0.22, 0.06, 0.15);
    this.playNote(780, 0.44, 0.06, 0.13);
  }

  playWhistle() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.28);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  playSplash() {
    this.playRustle();
    this.playPop(70);
    setTimeout(() => this.playPop(140), 110);
  }

  playEat() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.18, 0.36].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const f = 280 + idx * 45;
      osc.frequency.setValueAtTime(f, now + offset);
      osc.frequency.exponentialRampToValueAtTime(f * 1.45, now + offset + 0.08);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.17, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.12);
    });
  }

  playNote(freq, delay = 0, duration = 0.35, volume = 0.19) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPeekaboo() {
    this.playNote(523.25, 0.0, 0.24, 0.18);
    this.playNote(659.25, 0.09, 0.24, 0.18);
    this.playNote(783.99, 0.18, 0.26, 0.2);
    this.playNote(1046.5, 0.28, 0.42, 0.21);
  }

  playSparkle() {
    [659.25, 783.99, 987.77, 1174.66].forEach((n, i) => this.playNote(n, i * 0.07, 0.3, 0.13));
  }

  playTwilightChime() {
    [
      [659.25, 0.0],
      [587.33, 0.22],
      [523.25, 0.44],
      [392.0, 0.68],
    ].forEach(([f, d]) => this.playNote(f, d, 0.62, 0.12));
  }

  playLullaby() {
    const melody = [
      [523.25, 0.0, 0.5],
      [523.25, 0.34, 0.5],
      [659.25, 0.68, 0.72],
      [523.25, 1.18, 0.5],
      [587.33, 1.54, 0.5],
      [523.25, 1.94, 0.9],
      [392.0, 2.46, 1.15],
    ];
    melody.forEach(([f, d, dur]) => this.playNote(f, d, dur, 0.12));
  }
}
