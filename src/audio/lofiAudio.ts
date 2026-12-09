// Studio-grade Procedural Web Audio API Lo-Fi Synth & Sound Engine for Chill Tower
// Features: DynamicsCompressor, Tape Delay, Cached Noise Buffers (zero per-beat GC),
// Jazz 9th Rhodes Chords, Warm Sub-Bass, Swing Drums & Harmonic SFX.

class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private isInitialized = false;
  private isPlaying = false;

  // Audio Graph Nodes
  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private vinylGain: GainNode | null = null;
  private delaySend: GainNode | null = null;

  // Cached buffers (allocated once to avoid GC spikes on mobile)
  private noiseBuffer: AudioBuffer | null = null;
  private vinylBuffer: AudioBuffer | null = null;
  private vinylNode: AudioBufferSourceNode | null = null;

  // Volume & Tempo State
  private masterVol = 0.78;
  private musicVol = 0.65;
  private sfxVol = 0.85;
  private vinylVol = 0.24;
  private bpm = 76;

  // Sequencer
  private timerId: number | null = null;
  private currentStep = 0;
  private noteStreak = 0;
  private lastNoteTime = 0;

  // Warm Jazz Lo-Fi Chord Progression (Cmaj9 -> Am9 -> Fmaj9 -> G13)
  private chordProgression = [
    { root: 130.81, notes: [261.63, 329.63, 392.0, 493.88, 587.33] }, // Cmaj9
    { root: 110.0, notes: [220.0, 261.63, 329.63, 392.0, 493.88] },   // Am9
    { root: 87.31, notes: [174.61, 220.0, 261.63, 329.63, 392.0] },   // Fmaj9
    { root: 98.0, notes: [196.0, 246.94, 329.63, 349.23, 440.0] },    // G13
  ];

  // Dreamy pentatonic kalimba scale
  private kalimbaScale = [
    261.63, 293.66, 329.63, 392.0, 440.0,
    523.25, 587.33, 659.25, 783.99, 880.0, 1046.5,
  ];

  public init() {
    if (this.isInitialized) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master studio compressor to keep mix warm & punchy without clipping
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.008;
      this.compressor.release.value = 0.18;
      this.compressor.connect(this.ctx.destination);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.masterVol;
      this.masterGain.connect(this.compressor);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicVol;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVol;
      this.sfxGain.connect(this.masterGain);

      this.vinylGain = this.ctx.createGain();
      this.vinylGain.gain.value = this.vinylVol;
      this.vinylGain.connect(this.masterGain);

      // Warm Lo-Fi Tape Echo (shared send bus)
      this.delaySend = this.ctx.createGain();
      this.delaySend.gain.value = 0.28;
      const delayNode = this.ctx.createDelay(1.0);
      delayNode.delayTime.value = (60 / this.bpm) * 0.75; // dotted-8th feel
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1450;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.28;

      this.delaySend.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayFilter.connect(this.masterGain);

      // Pre-generate shared noise buffer (0.35s) for drums & brush SFX
      const nLen = Math.floor(this.ctx.sampleRate * 0.35);
      this.noiseBuffer = this.ctx.createBuffer(1, nLen, this.ctx.sampleRate);
      const nData = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < nLen; i++) {
        nData[i] = Math.random() * 2 - 1;
      }

      // Pre-generate vinyl crackle buffer (3s loop)
      const vLen = Math.floor(this.ctx.sampleRate * 3);
      this.vinylBuffer = this.ctx.createBuffer(1, vLen, this.ctx.sampleRate);
      const vData = this.vinylBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < vLen; i++) {
        const white = Math.random() * 2 - 1;
        // Soft pink-ish hiss + sparse warm vinyl pops
        lastOut = (lastOut + 0.04 * white) / 1.04;
        const pop = Math.random() < 0.0007 ? (Math.random() - 0.5) * 0.38 : 0;
        vData[i] = lastOut * 0.14 + pop;
      }

      this.isInitialized = true;
    } catch (e) {
      console.warn('AudioContext init failed:', e);
    }
  }

  public async startMusic() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.startVinylCrackle();

    const stepIntervalMs = (60 / this.bpm / 4) * 1000;
    this.currentStep = 0;

    this.timerId = window.setInterval(() => {
      this.stepLoop();
    }, stepIntervalMs);
  }

  public stopMusic() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.vinylNode) {
      try {
        this.vinylNode.stop();
      } catch {
        // ignore
      }
      this.vinylNode = null;
    }
    this.isPlaying = false;
  }

  private stepLoop() {
    if (!this.ctx || !this.isPlaying || this.ctx.state !== 'running') return;

    const measureStep = this.currentStep % 16;
    const chordIndex = Math.floor(this.currentStep / 16) % this.chordProgression.length;
    const chord = this.chordProgression[chordIndex];

    // Subtle Lo-Fi swing on off-beat 16th steps
    const swingOffset = measureStep % 2 === 1 ? 0.018 : 0;
    const t = this.ctx.currentTime + swingOffset;

    // Kick pattern (boom-bap chill)
    if (measureStep === 0 || measureStep === 10 || (chordIndex % 2 === 1 && measureStep === 14)) {
      this.playKick(t, measureStep === 14 ? 0.24 : 0.38);
    }

    // Soft snare / brush rim on 4 & 12
    if (measureStep === 4 || measureStep === 12) {
      this.playSnare(t);
    }

    // Dusty swung hi-hats
    if (measureStep % 2 === 0 || measureStep === 7 || measureStep === 15) {
      const vol = measureStep % 4 === 2 ? 0.065 : measureStep % 2 === 1 ? 0.025 : 0.04;
      this.playHiHat(t, vol);
    }

    // Warm Rhodes pad + Sub-bass on bar start
    if (measureStep === 0) {
      this.playRhodesChord(chord.notes, t);
      this.playSubBass(chord.root, t, (60 / this.bpm) * 3.8);
    }

    // Gentle melodic Rhodes sparkle on step 8 or 11
    if ((measureStep === 8 && chordIndex % 2 === 0) || (measureStep === 11 && chordIndex % 2 === 1)) {
      const note = chord.notes[(chordIndex + measureStep) % chord.notes.length] * 2;
      this.playSoftBell(note, t, 0.045);
    }

    this.currentStep = (this.currentStep + 1) % 64;
  }

  private playKick(time: number, vol = 0.38) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.value = 170;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.14);

    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.26);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(time);
    osc.stop(time + 0.28);
  }

  private playSnare(time: number) {
    if (!this.ctx || !this.musicGain || !this.noiseBuffer) return;

    // Brush noise layer
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1350;
    filter.Q.value = 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.15, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(time);
    noise.stop(time + 0.15);

    // Subtle wooden rim body
    const body = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, time);
    body.frequency.exponentialRampToValueAtTime(110, time + 0.06);
    bodyGain.gain.setValueAtTime(0.09, time);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, time + 0.07);
    body.connect(bodyGain);
    bodyGain.connect(this.musicGain);
    body.start(time);
    body.stop(time + 0.08);
  }

  private playHiHat(time: number, vol = 0.045) {
    if (!this.ctx || !this.musicGain || !this.noiseBuffer) return;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    noise.start(time);
    noise.stop(time + 0.05);
  }

  private playSubBass(rootFreq: number, time: number, duration: number) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(rootFreq, time);

    filter.type = 'lowpass';
    filter.frequency.value = 210;

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.16, time + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private playRhodesChord(freqs: number[], now: number) {
    if (!this.ctx || !this.musicGain) return;
    const duration = (60 / this.bpm) * 3.8;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Subtle analog detune for warm tape vibe
      const detuneCents = (idx % 2 === 0 ? 1 : -1) * (3 + idx * 0.8);
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(detuneCents, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(780, now);
      filter.frequency.exponentialRampToValueAtTime(340, now + duration);

      const arpeggioDelay = idx * 0.032;
      gain.gain.setValueAtTime(0.001, now + arpeggioDelay);
      gain.gain.linearRampToValueAtTime(0.052, now + arpeggioDelay + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + arpeggioDelay + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      if (this.delaySend && idx >= 2) {
        gain.connect(this.delaySend);
      }

      osc.start(now + arpeggioDelay);
      osc.stop(now + arpeggioDelay + duration + 0.05);
    });
  }

  private playSoftBell(freq: number, time: number, vol = 0.04) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0004, time + 0.7);
    osc.connect(gain);
    gain.connect(this.musicGain);
    if (this.delaySend) gain.connect(this.delaySend);
    osc.start(time);
    osc.stop(time + 0.72);
  }

  private startVinylCrackle() {
    if (!this.ctx || !this.vinylGain || !this.vinylBuffer) return;
    if (this.vinylNode) return;

    this.vinylNode = this.ctx.createBufferSource();
    this.vinylNode.buffer = this.vinylBuffer;
    this.vinylNode.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1650;
    filter.Q.value = 0.6;

    this.vinylNode.connect(filter);
    filter.connect(this.vinylGain);
    this.vinylNode.start();
  }

  // --- SOUND EFFECTS (SFX) ---

  public playKalimbaBounce(combo: number = 1, isPerfect: boolean = false) {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const noteIndex = Math.min(Math.max(0, combo - 1) % this.kalimbaScale.length, this.kalimbaScale.length - 1);
    const baseFreq = this.kalimbaScale[noteIndex];

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(baseFreq * (isPerfect ? 2.0 : 3.01), now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isPerfect ? 2800 : 1700, now);
    filter.frequency.exponentialRampToValueAtTime(700, now + 0.35);

    const peak = isPerfect ? 0.32 : 0.21;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + (isPerfect ? 0.55 : 0.38));

    const overGain = this.ctx.createGain();
    overGain.gain.value = isPerfect ? 0.22 : 0.1;

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    if (this.delaySend && isPerfect) gain.connect(this.delaySend);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.58);
    overtone.stop(now + 0.58);
  }

  public playPillowBounce() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    // Elastic bouncy spring sweep + warm sub thump
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.13);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.26);

    sub.type = 'triangle';
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(52, now + 0.18);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    osc.connect(gain);
    sub.connect(gain);
    gain.connect(this.sfxGain);
    if (this.delaySend) gain.connect(this.delaySend);

    osc.start(now);
    sub.start(now);
    osc.stop(now + 0.34);
    sub.stop(now + 0.34);
  }

  public playNoteCollect() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    // Ascending pentatonic sparkle if collecting notes in a streak!
    if (now - this.lastNoteTime < 2.2) {
      this.noteStreak = (this.noteStreak + 1) % 6;
    } else {
      this.noteStreak = 0;
    }
    this.lastNoteTime = now;

    const baseIdx = 4 + this.noteStreak;
    const f1 = this.kalimbaScale[Math.min(baseIdx, this.kalimbaScale.length - 1)];
    const f2 = f1 * 1.5; // perfect fifth shimmer

    [f1, f2].forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + idx * 0.045;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.2 : 0.14, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.42);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      if (this.delaySend) gain.connect(this.delaySend);

      osc.start(start);
      osc.stop(start + 0.44);
    });
  }

  public playPerfectChime() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + i * 0.045;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.48);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      if (this.delaySend) gain.connect(this.delaySend);
      osc.start(start);
      osc.stop(start + 0.5);
    });
  }

  public playGlitchSound() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.24);

    filter.type = 'lowpass';
    filter.frequency.value = 720;

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playCrumbleSound() {
    this.init();
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.22);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.25);
  }

  public playPowerUpSound() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const chord = [392.0, 493.88, 587.33, 783.99];
    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const t = now + idx * 0.04;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.38);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      if (this.delaySend) gain.connect(this.delaySend);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  }

  public playShieldBreakSound() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.25);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  public playRocketSound() {
    this.init();
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.32);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now);
    noise.stop(now + 0.35);
  }

  public playLevelCompleteSound() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const fanfare = [392.0, 493.88, 587.33, 783.99, 987.77];
    fanfare.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + idx * 0.07;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.7);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      if (this.delaySend) gain.connect(this.delaySend);
      osc.start(start);
      osc.stop(start + 0.72);
    });
  }

  public playLevelFailedSound() {
    this.init();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const freqs = [392.0, 311.13, 261.63];

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + idx * 0.12;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.48);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(start);
      osc.stop(start + 0.5);
    });
  }

  public async pause() {
    if (this.ctx && this.ctx.state === 'running') {
      try {
        await this.ctx.suspend();
      } catch (e) {
        console.warn('AudioContext suspend error:', e);
      }
    }
  }

  public async resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch (e) {
        console.warn('AudioContext resume error:', e);
      }
    }
  }

  public setMasterVolume(v: number) {
    this.masterVol = v;
    if (this.masterGain) this.masterGain.gain.value = v;
  }
  public setMusicVolume(v: number) {
    this.musicVol = v;
    if (this.musicGain) this.musicGain.gain.value = v;
  }
  public setSfxVolume(v: number) {
    this.sfxVol = v;
    if (this.sfxGain) this.sfxGain.gain.value = v;
  }
  public setVinylVolume(v: number) {
    this.vinylVol = v;
    if (this.vinylGain) this.vinylGain.gain.value = v;
  }
  public setBpm(newBpm: number) {
    this.bpm = newBpm;
    if (this.isPlaying) {
      this.stopMusic();
      this.startMusic();
    }
  }
  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const audioEngine = new LofiAudioEngine();
