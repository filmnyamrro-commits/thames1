import { DifficultyLevel } from '../types/game';

export type MusicMode = 'forest' | 'timer';
export type MusicContext = 'menu' | DifficultyLevel;

const MUSIC_GAIN_ACTIVE = 0.78;

const CORRECT_PRAISE_PHRASES = [
  'Hebat sekali!',
  'Pintar! Jawabanmu benar!',
  'Bagus banget! Lanjutkan!',
  'Keren! Kamu luar biasa!',
  'Mantap! Tepat sekali!',
  'Wah, pintar sekali!',
  'Jempol! Teruskan!',
] as const;

class SoundEffects {
  private ctx: AudioContext | null = null;
  private masterCompressor: DynamicsCompressorNode | null = null;
  private musicGain: GainNode | null = null;
  private musicFilter: BiquadFilterNode | null = null;
  private musicTimerId: number | null = null;
  private speechTimerId: number | null = null;
  private stepIndex = 0;

  public muted = false;
  private musicMode: MusicMode = 'forest';
  private musicContext: MusicContext = 'menu';
  private timerUrgent = false;
  private musicActive = false;
  private lastStomachGrowlMs = 0;
  private lastFootstepMs = 0;
  private praiseIndex = 0;
  private speechUnlocked = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
      } catch {
        // Ignore browser speech initialization errors
      }
    }
  }

  private get activeLevel(): DifficultyLevel | null {
    return this.musicContext === 'menu' ? null : this.musicContext;
  }

  private unlockSpeech() {
    if (this.speechUnlocked || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    this.speechUnlocked = true;
    try {
      const primer = new SpeechSynthesisUtterance('');
      primer.volume = 0;
      window.speechSynthesis.speak(primer);
    } catch {
      // Ignore browser speech primer errors
    }
  }

  private getContext(allowWhenMuted = false): AudioContext | null {
    if ((!allowWhenMuted && this.muted) || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx
        .resume()
        .then(() => {
          if (this.musicActive && !this.muted && this.musicTimerId === null) {
            this.scheduleNextBeat();
          }
        })
        .catch(() => {});
    }
    return this.ctx;
  }

  public async ensureAudioRunning(): Promise<boolean> {
    if (this.muted || typeof window === 'undefined') return false;
    this.unlockSpeech();
    const ctx = this.getContext(false);
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    if (ctx.state === 'running' && this.musicActive) {
      this.ensureMusicBus(ctx);
      if (this.musicTimerId === null) {
        this.scheduleNextBeat();
      }
      return true;
    }
    return ctx.state === 'running';
  }

  private ensureMasterOutput(ctx: AudioContext): AudioNode {
    if (!this.masterCompressor) {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-14, ctx.currentTime);
      comp.knee.setValueAtTime(18, ctx.currentTime);
      comp.ratio.setValueAtTime(4, ctx.currentTime);
      comp.attack.setValueAtTime(0.01, ctx.currentTime);
      comp.release.setValueAtTime(0.2, ctx.currentTime);
      comp.connect(ctx.destination);
      this.masterCompressor = comp;
    }
    return this.masterCompressor;
  }

  private getTargetFilterCutoff(context: MusicContext): number {
    switch (context) {
      case 'menu':
        return 1750;
      case 'easy':
        return 2250;
      case 'medium':
        return 2050;
      case 'hard':
        return 1800;
      case 'extreme':
        return 2400;
      case 'impossible':
        return 2750;
    }
  }

  private ensureMusicBus(ctx: AudioContext): AudioNode {
    if (!this.musicFilter || !this.musicGain) {
      const masterOut = this.ensureMasterOutput(ctx);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(this.muted ? 0 : MUSIC_GAIN_ACTIVE, ctx.currentTime);
      gain.connect(masterOut);

      // Gentle warm low-pass filter tuned per music context
      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = 'lowpass';
      warmFilter.frequency.setValueAtTime(
        this.getTargetFilterCutoff(this.musicContext),
        ctx.currentTime
      );
      warmFilter.Q.setValueAtTime(0.55, ctx.currentTime);
      warmFilter.connect(gain);

      // Soft ambient woodland echo send for relaxing depth
      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.29, ctx.currentTime);

      const echoFilter = ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.setValueAtTime(1150, ctx.currentTime);

      const echoFeedback = ctx.createGain();
      echoFeedback.gain.setValueAtTime(0.32, ctx.currentTime);

      const echoWet = ctx.createGain();
      echoWet.gain.setValueAtTime(0.34, ctx.currentTime);

      warmFilter.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(echoWet);
      echoWet.connect(gain);

      echoFilter.connect(echoFeedback);
      echoFeedback.connect(delay);

      this.musicGain = gain;
      this.musicFilter = warmFilter;
    }
    return this.musicFilter;
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopSpeech();
    }
    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setTargetAtTime(nextMuted ? 0 : MUSIC_GAIN_ACTIVE, now, 0.05);
    }
    if (!nextMuted && this.musicActive) {
      void this.ensureAudioRunning();
    }
  }

  private stopSpeech() {
    if (this.speechTimerId !== null) {
      window.clearTimeout(this.speechTimerId);
      this.speechTimerId = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // Ignore browser speech cancel errors
      }
    }
  }

  private pickIndonesianVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (!voices || voices.length === 0) return null;
      const indoVoices = voices.filter(
        (v) =>
          v.lang.toLowerCase().startsWith('id') ||
          v.name.toLowerCase().includes('indonesia')
      );
      if (indoVoices.length > 0) {
        return (
          indoVoices.find((v) => /natural|google|gadis|ardi/i.test(v.name)) ||
          indoVoices[0]
        );
      }
      return voices.find((v) => v.lang.toLowerCase().startsWith('ms')) || null;
    } catch {
      return null;
    }
  }

  public stopVoice() {
    this.stopSpeech();
  }

  private speakPhrase(
    text: string,
    delayMs = 340,
    pitch = 1.06,
    rate = 1.02,
    maxDuckMs = 2800
  ) {
    if (this.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    this.stopSpeech();

    this.speechTimerId = window.setTimeout(() => {
      this.speechTimerId = null;
      if (this.muted) return;
      try {
        const synth = window.speechSynthesis;
        const utterance = new SpeechSynthesisUtterance(text);
        const indoVoice = this.pickIndonesianVoice();
        if (indoVoice) {
          utterance.voice = indoVoice;
          utterance.lang = indoVoice.lang;
        } else {
          utterance.lang = 'id-ID';
        }
        utterance.volume = 1;
        utterance.pitch = pitch;
        utterance.rate = rate;

        let restored = false;
        const restoreMusic = () => {
          if (restored) return;
          restored = true;
          if (this.ctx && this.musicGain && !this.muted) {
            const t = this.ctx.currentTime;
            this.musicGain.gain.cancelScheduledValues(t);
            this.musicGain.gain.setTargetAtTime(MUSIC_GAIN_ACTIVE, t, 0.16);
          }
        };

        utterance.onstart = () => {
          if (this.ctx && this.musicGain && !this.muted) {
            const t = this.ctx.currentTime;
            this.musicGain.gain.cancelScheduledValues(t);
            this.musicGain.gain.setTargetAtTime(0.18, t, 0.05);
          }
        };
        utterance.onend = restoreMusic;
        utterance.onerror = restoreMusic;
        window.setTimeout(restoreMusic, maxDuckMs);

        synth.speak(utterance);
      } catch {
        // Ignore unsupported Web Speech environments
      }
    }, delayMs);
  }

  public startBackgroundMusic() {
    this.musicActive = true;
    void this.ensureAudioRunning();
  }

  public setMusicContext(context: MusicContext) {
    if (this.musicContext === context) return;
    this.musicContext = context;
    this.stepIndex = 0;

    if (this.ctx && this.musicFilter) {
      this.musicFilter.frequency.setTargetAtTime(
        this.getTargetFilterCutoff(context),
        this.ctx.currentTime,
        0.15
      );
    }

    if (this.musicTimerId !== null) {
      window.clearTimeout(this.musicTimerId);
      this.musicTimerId = null;
    }
    if (this.musicActive && !this.muted) {
      this.scheduleNextBeat();
    }
  }

  public setMusicMode(mode: MusicMode) {
    if (this.musicMode === mode) return;
    this.musicMode = mode;
    this.stepIndex = 0;
    if (mode === 'forest') {
      this.timerUrgent = false;
    }
    if (this.musicTimerId !== null) {
      window.clearTimeout(this.musicTimerId);
      this.musicTimerId = null;
    }
    if (this.musicActive && !this.muted) {
      this.scheduleNextBeat();
    }
  }

  public setTimerUrgent(urgent: boolean) {
    this.timerUrgent = urgent;
  }

  private playMusicNote(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    endFreq?: number,
    attackSeconds = 0.03
  ) {
    const ctx = this.getContext(false);
    if (!ctx || this.muted || ctx.state !== 'running') return;
    const bus = this.ensureMusicBus(ctx);

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attackSeconds);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(bus);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  private playNoise(
    duration: number,
    filterType: BiquadFilterType,
    filterFreq: number,
    q: number,
    volume: number,
    startOffset = 0,
    toMusicBus = false
  ) {
    const ctx = this.getContext(false);
    if (!ctx || this.muted || ctx.state !== 'running') return;
    const target = toMusicBus ? this.ensureMusicBus(ctx) : this.ensureMasterOutput(ctx);

    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.42));
    }

    const now = ctx.currentTime + startOffset;
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(q, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(target);

    src.start(now);
    src.stop(now + duration + 0.02);
  }

  private getStepIntervalMs(): number {
    if (this.musicMode === 'timer') {
      switch (this.musicContext) {
        case 'impossible':
          return this.timerUrgent ? 140 : 175;
        case 'extreme':
          return this.timerUrgent ? 155 : 195;
        case 'hard':
          return this.timerUrgent ? 175 : 225;
        case 'medium':
          return this.timerUrgent ? 190 : 245;
        case 'easy':
          return this.timerUrgent ? 200 : 255;
        case 'menu':
          return this.timerUrgent ? 210 : 270;
      }
    }

    switch (this.musicContext) {
      case 'menu':
        return 440; // Calm, cozy woodland hearth tempo
      case 'easy':
        return 340; // Cheerful bright meadow walk
      case 'medium':
        return 310; // Flowing emerald river valley
      case 'hard':
        return 275; // Mysterious dusk exploration
      case 'extreme':
        return 225; // Urgent thunderstorm chase
      case 'impossible':
        return 190; // Intense crystal eclipse boss theme
    }
  }

  private scheduleNextBeat = () => {
    if (!this.musicActive || this.muted) {
      this.musicTimerId = null;
      return;
    }

    const ctx = this.getContext(false);
    if (ctx && ctx.state === 'running') {
      if (this.musicMode === 'timer') {
        this.playTimerStep(this.stepIndex);
      } else {
        switch (this.musicContext) {
          case 'menu':
            this.playMenuStep(this.stepIndex);
            break;
          case 'easy':
            this.playEasyLevelStep(this.stepIndex);
            break;
          case 'medium':
            this.playMediumLevelStep(this.stepIndex);
            break;
          case 'hard':
            this.playHardLevelStep(this.stepIndex);
            break;
          case 'extreme':
            this.playExtremeLevelStep(this.stepIndex);
            break;
          case 'impossible':
            this.playImpossibleLevelStep(this.stepIndex);
            break;
        }
      }
      this.stepIndex = (this.stepIndex + 1) % 32;
    }

    this.musicTimerId = window.setTimeout(this.scheduleNextBeat, this.getStepIntervalMs());
  };

  // MENU THEME: Gentle C-Major Lullaby & Woodland Harp (distinctly calm & welcoming)
  private playMenuStep(step: number) {
    const padChords: Record<number, number[]> = {
      0: [261.63, 329.63, 392.0, 587.33], // Cadd9
      8: [220.0, 261.63, 329.63, 392.0],  // Am7
      16: [174.61, 220.0, 261.63, 329.63], // Fmaj7
      24: [196.0, 246.94, 293.66, 329.63], // G6
    };

    const chord = padChords[step];
    if (chord) {
      for (const noteFreq of chord) {
        this.playMusicNote(noteFreq, 3.4, 'sine', 0.072, undefined, 0.42);
      }
    }

    const melody: Array<number | null> = [
      392.0, 587.33, 659.25, 783.99,
      659.25, 587.33, 523.25, null,
      329.63, 523.25, 659.25, 783.99,
      659.25, 523.25, 440.0, null,
      523.25, 440.0, 523.25, 659.25,
      783.99, 659.25, 523.25, null,
      587.33, 493.88, 587.33, 783.99,
      659.25, 587.33, 493.88, null,
    ];

    const bass: Array<number | null> = [
      130.81, null, null, null,
      196.0, null, null, null,
      220.0, null, null, null,
      164.81, null, null, null,
      174.61, null, null, null,
      261.63, null, null, null,
      196.0, null, null, null,
      146.83, null, null, null,
    ];

    const mel = melody[step];
    if (mel) {
      this.playMusicNote(mel, 0.95, 'sine', 0.19, undefined, 0.03);
      this.playMusicNote(mel, 0.45, 'triangle', 0.05, undefined, 0.02);
    }

    const bas = bass[step];
    if (bas) {
      this.playMusicNote(bas, 1.55, 'triangle', 0.14, undefined, 0.06);
    }

    if (step === 15 || step === 31) {
      this.playMusicNote(1320, 0.12, 'sine', 0.05, 1760, 0.025);
      window.setTimeout(() => {
        if (!this.muted && this.musicContext === 'menu' && this.musicMode === 'forest' && this.musicActive) {
          this.playMusicNote(1480, 0.14, 'sine', 0.045, 1980, 0.025);
        }
      }, 145);
    }
  }

  // EASY LEVEL: Bright G-Major Morning Meadow Marimba & Flute Bounce
  private playEasyLevelStep(step: number) {
    const chords: Record<number, number[]> = {
      0: [196.0, 246.94, 293.66, 392.0], // G
      8: [293.66, 369.99, 440.0],        // D
      16: [164.81, 196.0, 246.94, 293.66], // Em7
      24: [261.63, 329.63, 392.0],       // C
    };
    const chord = chords[step];
    if (chord) {
      for (const f of chord) {
        this.playMusicNote(f, 2.2, 'sine', 0.06, undefined, 0.18);
      }
    }

    // Playful skipping flute/marimba melody in G Major
    const melody: Array<number | null> = [
      392.0, 493.88, 587.33, null, 783.99, 659.25, 587.33, 493.88,
      587.33, 659.25, 739.99, null, 880.0, 739.99, 659.25, 587.33,
      659.25, 783.99, 987.77, null, 880.0, 783.99, 659.25, 587.33,
      523.25, 659.25, 783.99, 659.25, 587.33, 493.88, 392.0, null,
    ];
    const bass: Array<number | null> = [
      196.0, null, 293.66, null, 196.0, null, 293.66, null,
      146.83, null, 220.0, null, 146.83, null, 220.0, null,
      164.81, null, 246.94, null, 164.81, null, 246.94, null,
      130.81, null, 196.0, null, 146.83, null, 196.0, null,
    ];

    const mel = melody[step];
    if (mel) {
      this.playMusicNote(mel, 0.36, 'triangle', 0.17, undefined, 0.015);
      this.playMusicNote(mel * 2, 0.18, 'sine', 0.045, undefined, 0.012);
    }
    const bas = bass[step];
    if (bas) {
      this.playMusicNote(bas, 0.42, 'sine', 0.15, undefined, 0.02);
    }

    // Cheerful sunlit wood-shaker on light beats
    if (step % 4 === 2) {
      this.playNoise(0.035, 'highpass', 3600, 0.8, 0.045, 0, true);
    }
    // Morning bird chirps
    if (step === 7 || step === 23) {
      this.playMusicNote(1568, 0.09, 'sine', 0.055, 2093, 0.015);
    }
  }

  // MEDIUM LEVEL: Flowing F-Major Emerald River Harp & Sparkling Droplets
  private playMediumLevelStep(step: number) {
    const chords: Record<number, number[]> = {
      0: [174.61, 220.0, 261.63, 329.63], // Fmaj7
      8: [146.83, 174.61, 220.0, 261.63], // Dm7
      16: [233.08, 293.66, 349.23, 440.0], // Bbmaj7
      24: [196.0, 261.63, 349.23],        // C7sus4 feel
    };
    const chord = chords[step];
    if (chord) {
      for (const f of chord) {
        this.playMusicNote(f, 2.3, 'sine', 0.065, undefined, 0.25);
      }
    }

    // Smooth rippling river arpeggio melody
    const melody: Array<number | null> = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 523.25, 698.46,
      587.33, 523.25, 440.0, 349.23, 440.0, 523.25, 587.33, null,
      466.16, 587.33, 698.46, 880.0, 783.99, 698.46, 587.33, 523.25,
      587.33, 698.46, 783.99, 659.25, 523.25, 440.0, 392.0, null,
    ];
    const bass: Array<number | null> = [
      174.61, null, null, 261.63, 174.61, null, 220.0, null,
      146.83, null, null, 220.0, 146.83, null, 174.61, null,
      116.54, null, null, 174.61, 116.54, null, 146.83, null,
      130.81, null, null, 196.0, 130.81, null, 174.61, null,
    ];

    const mel = melody[step];
    if (mel) {
      this.playMusicNote(mel, 0.55, 'sine', 0.175, undefined, 0.025);
      this.playMusicNote(mel * 1.5, 0.22, 'sine', 0.04, undefined, 0.02);
    }
    const bas = bass[step];
    if (bas) {
      this.playMusicNote(bas, 0.65, 'triangle', 0.145, undefined, 0.035);
    }

    // Water-droplet celesta sparkles
    if (step % 8 === 3 || step % 8 === 6) {
      const dropFreq = step % 16 === 3 ? 1396.91 : 1567.98;
      this.playMusicNote(dropFreq, 0.14, 'sine', 0.055, dropFreq * 1.18, 0.01);
    }
  }

  // HARD LEVEL: Mysterious A-Minor / Dorian Twilight Firefly Groove
  private playHardLevelStep(step: number) {
    const chords: Record<number, number[]> = {
      0: [220.0, 261.63, 329.63, 392.0], // Am7
      8: [174.61, 220.0, 261.63, 329.63], // Fmaj7
      16: [146.83, 174.61, 220.0, 261.63], // Dm7
      24: [164.81, 196.0, 246.94, 329.63], // Em7
    };
    const chord = chords[step];
    if (chord) {
      for (const f of chord) {
        this.playMusicNote(f, 2.0, 'sine', 0.068, undefined, 0.2);
      }
    }

    const melody: Array<number | null> = [
      440.0, 523.25, 659.25, 587.33, 659.25, 783.99, 659.25, null,
      523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, null,
      587.33, 698.46, 880.0, 783.99, 698.46, 659.25, 587.33, 523.25,
      493.88, 659.25, 783.99, 659.25, 587.33, 493.88, 440.0, null,
    ];
    const bass: Array<number | null> = [
      110.0, null, 164.81, null, 220.0, null, 164.81, null,
      174.61, null, 130.81, null, 174.61, null, 164.81, null,
      146.83, null, 220.0, null, 146.83, null, 174.61, null,
      164.81, null, 246.94, null, 196.0, null, 164.81, null,
    ];

    const mel = melody[step];
    if (mel) {
      this.playMusicNote(mel, 0.38, 'triangle', 0.16, undefined, 0.014);
      this.playMusicNote(mel, 0.6, 'sine', 0.09, undefined, 0.02);
    }
    const bas = bass[step];
    if (bas) {
      this.playMusicNote(bas, 0.42, 'triangle', 0.16, undefined, 0.02);
    }

    // Crisp twilight woodblock pulse & firefly chime
    if (step % 4 === 1) {
      this.playMusicNote(980, 0.045, 'sine', 0.055, 740, 0.005);
    }
    if (step === 15 || step === 31) {
      this.playMusicNote(1760, 0.25, 'sine', 0.05, undefined, 0.015);
    }
  }

  // EXTREME LEVEL: Driving E-Minor Thunderstorm Adventure & Percussion
  private playExtremeLevelStep(step: number) {
    const chords: Record<number, number[]> = {
      0: [164.81, 246.94, 329.63], // Em power
      8: [130.81, 196.0, 261.63],  // C
      16: [220.0, 261.63, 329.63], // Am
      24: [123.47, 185.0, 246.94], // B5
    };
    const chord = chords[step];
    if (chord) {
      for (const f of chord) {
        this.playMusicNote(f, 1.5, 'triangle', 0.065, undefined, 0.06);
      }
    }

    // Urgent storm chase melody
    const melody: Array<number | null> = [
      329.63, 493.88, 659.25, 587.33, 659.25, 783.99, 659.25, 587.33,
      523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 493.88, 440.0,
      440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25,
      493.88, 587.33, 739.99, 987.77, 739.99, 587.33, 493.88, 392.0,
    ];
    // Driving staccato eighth-pulse bass
    const bassRoots = [82.41, 82.41, 130.81, 130.81, 110.0, 110.0, 123.47, 146.83];
    const root = bassRoots[Math.floor(step / 4) % bassRoots.length];
    const bassFreq = step % 2 === 0 ? root * 2 : root * 1.5;

    const mel = melody[step];
    if (mel) {
      this.playMusicNote(mel, 0.26, 'sawtooth', 0.075, undefined, 0.01);
      this.playMusicNote(mel, 0.28, 'triangle', 0.145, undefined, 0.012);
    }

    this.playMusicNote(bassFreq, 0.18, 'triangle', 0.17, undefined, 0.01);

    // Storm snare / rain burst percussion
    if (step % 4 === 2) {
      this.playNoise(0.08, 'bandpass', 1800, 0.85, 0.095, 0, true);
    } else {
      this.playNoise(0.028, 'highpass', 4200, 0.7, 0.04, 0, true);
    }
    if (step === 0 || step === 16) {
      this.playMusicNote(95, 0.16, 'sine', 0.19, 44, 0.005);
    }
  }

  // IMPOSSIBLE LEVEL: Epic C#-Phrygian / Harmonic Minor Crystal Eclipse Boss Theme
  private playImpossibleLevelStep(step: number) {
    const chords: Record<number, number[]> = {
      0: [138.59, 207.65, 277.18], // C#5
      8: [146.83, 220.0, 293.66],  // D (Phrygian tension)
      16: [138.59, 207.65, 277.18], // C#5
      24: [103.83, 155.56, 207.65], // G#7 feel
    };
    const chord = chords[step];
    if (chord) {
      for (const f of chord) {
        this.playMusicNote(f, 1.35, 'sawtooth', 0.04, undefined, 0.05);
      }
    }

    // Relentless dramatic crystalline boss arpeggio
    const melody: number[] = [
      554.37, 659.25, 830.61, 1108.73, 880.0, 830.61, 698.46, 659.25,
      587.33, 698.46, 880.0, 1174.66, 880.0, 830.61, 698.46, 587.33,
      554.37, 830.61, 1108.73, 1318.51, 1108.73, 880.0, 830.61, 698.46,
      622.25, 830.61, 987.77, 1244.51, 1108.73, 987.77, 830.61, 698.46,
    ];
    const bassSeq: number[] = [
      138.59, 138.59, 207.65, 138.59, 146.83, 138.59, 207.65, 220.0,
      146.83, 146.83, 220.0, 146.83, 138.59, 146.83, 220.0, 196.0,
      138.59, 138.59, 207.65, 138.59, 164.81, 146.83, 138.59, 110.0,
      103.83, 155.56, 207.65, 155.56, 123.47, 138.59, 155.56, 185.0,
    ];

    const mel = melody[step];
    this.playMusicNote(mel, 0.21, 'triangle', 0.14, undefined, 0.008);
    this.playMusicNote(mel * 1.5, 0.12, 'sine', 0.05, undefined, 0.006);

    const bas = bassSeq[step];
    this.playMusicNote(bas, 0.17, 'sawtooth', 0.085, undefined, 0.008);
    this.playMusicNote(bas, 0.2, 'triangle', 0.14, undefined, 0.008);

    // Metallic crystal clockwork & boss kick
    if (step % 4 === 0) {
      this.playMusicNote(110, 0.14, 'sine', 0.2, 42, 0.004);
    }
    if (step % 4 === 2) {
      this.playNoise(0.065, 'highpass', 2400, 1.0, 0.095, 0, true);
    }
    if (step % 8 === 7) {
      this.playMusicNote(2217.46, 0.18, 'sine', 0.06, undefined, 0.005);
    }
  }

  private playTimerStep(step: number) {
    const isIntense = this.musicContext === 'extreme' || this.musicContext === 'impossible';
    const isMinor =
      this.musicContext === 'hard' ||
      this.musicContext === 'extreme' ||
      this.musicContext === 'impossible';

    const pulseMelody: Array<number | null> = isMinor
      ? [
          659.25, null, 783.99, null,
          880.0, null, 783.99, null,
          698.46, null, 783.99, null,
          830.61, 987.77, 1108.73, null,
        ]
      : [
          659.25, null, 783.99, null,
          880.0, null, 783.99, null,
          698.46, null, 783.99, null,
          880.0, 987.77, 1046.5, null,
        ];
    const pulseBass: Array<number | null> = isMinor
      ? [
          164.81, null, 196.0, null,
          220.0, null, 196.0, null,
          174.61, null, 207.65, null,
          220.0, null, 261.63, 196.0,
        ]
      : [
          164.81, null, 196.0, null,
          220.0, null, 196.0, null,
          174.61, null, 196.0, null,
          220.0, null, 246.94, 196.0,
        ];

    const tickFreq =
      step % 2 === 0 ? (isIntense ? 1180 : 960) : isIntense ? 880 : 760;
    this.playMusicNote(
      tickFreq,
      0.06,
      isIntense ? 'triangle' : 'sine',
      this.timerUrgent ? 0.13 : 0.08,
      tickFreq * 0.78,
      0.008
    );

    const mel = pulseMelody[step % pulseMelody.length];
    if (mel) {
      this.playMusicNote(
        mel,
        0.22,
        isIntense ? 'sawtooth' : 'triangle',
        isIntense ? 0.08 : 0.14,
        undefined,
        0.015
      );
    }

    const bas = pulseBass[step % pulseBass.length];
    if (bas) {
      this.playMusicNote(bas, 0.26, 'triangle', 0.12, undefined, 0.02);
    }

    if (isIntense && step % 2 === 1) {
      this.playNoise(0.03, 'highpass', 3800, 0.8, 0.045, 0, true);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    startTimeOffset = 0,
    volume = 0.18,
    endFreq?: number
  ) {
    const ctx = this.getContext(false);
    if (!ctx) return;
    const out = this.ensureMasterOutput(ctx);

    const now = ctx.currentTime + startTimeOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playButtonClick() {
    switch (this.activeLevel) {
      case 'easy':
        this.playTone(660, 0.075, 'sine', 0, 0.13, 880);
        break;
      case 'medium':
        this.playTone(540, 0.08, 'sine', 0, 0.13, 920);
        break;
      case 'hard':
        this.playTone(430, 0.07, 'triangle', 0, 0.14, 560);
        break;
      case 'extreme':
        this.playTone(760, 0.06, 'triangle', 0, 0.14, 420);
        break;
      case 'impossible':
        this.playTone(1046.5, 0.085, 'sine', 0, 0.13, 1396.9);
        break;
      default:
        // Menu button click
        this.playTone(520, 0.07, 'triangle', 0, 0.13, 680);
        break;
    }
  }

  playLevelStart(level: DifficultyLevel) {
    switch (level) {
      case 'easy':
        // Bright morning G-major chime + happy bird chirp
        this.playTone(392.0, 0.12, 'triangle', 0, 0.16);
        this.playTone(493.88, 0.12, 'triangle', 0.09, 0.16);
        this.playTone(587.33, 0.15, 'triangle', 0.18, 0.17);
        this.playTone(783.99, 0.34, 'sine', 0.27, 0.2);
        this.playTone(1568, 0.1, 'sine', 0.44, 0.09, 2093);
        break;
      case 'medium':
        // Flowing F-major harp waterfall + bubbly splash
        this.playTone(349.23, 0.14, 'sine', 0, 0.16);
        this.playTone(440.0, 0.14, 'sine', 0.08, 0.16);
        this.playTone(523.25, 0.16, 'sine', 0.16, 0.17);
        this.playTone(698.46, 0.34, 'sine', 0.24, 0.19);
        this.playTone(880.0, 0.12, 'sine', 0.36, 0.12, 1318);
        break;
      case 'hard':
        // Mysterious twilight Am7 chime sweep
        this.playTone(220.0, 0.16, 'triangle', 0, 0.16);
        this.playTone(329.63, 0.16, 'triangle', 0.1, 0.16);
        this.playTone(440.0, 0.18, 'sine', 0.2, 0.17);
        this.playTone(659.25, 0.38, 'sine', 0.32, 0.18);
        this.playTone(1318.5, 0.22, 'sine', 0.42, 0.09);
        break;
      case 'extreme':
        // Dramatic storm thunder boom + crackling lightning zap
        this.playTone(130, 0.38, 'sawtooth', 0, 0.18, 48);
        this.playNoise(0.32, 'lowpass', 950, 0.9, 0.24, 0, false);
        this.playTone(880, 0.08, 'square', 0.16, 0.12, 320);
        this.playTone(659.25, 0.28, 'triangle', 0.24, 0.19, 987.77);
        break;
      case 'impossible':
        // Deep crystal eclipse impact + shimmering dark harmonic arpeggio
        this.playTone(110, 0.42, 'sawtooth', 0, 0.2, 46);
        this.playTone(554.37, 0.14, 'triangle', 0.1, 0.16);
        this.playTone(698.46, 0.14, 'triangle', 0.19, 0.16);
        this.playTone(830.61, 0.16, 'triangle', 0.28, 0.17);
        this.playTone(1108.73, 0.38, 'sine', 0.38, 0.2);
        this.playTone(2217.46, 0.28, 'sine', 0.42, 0.09);
        break;
    }
  }

  playLevelAmbient(level: DifficultyLevel) {
    switch (level) {
      case 'easy':
        // Cheerful twin morning songbird chirps
        this.playTone(1480, 0.09, 'sine', 0, 0.08, 1980);
        this.playTone(1680, 0.11, 'sine', 0.13, 0.085, 2240);
        break;
      case 'medium':
        // Soft bubbling river stream droplet pops
        this.playTone(620, 0.075, 'sine', 0, 0.09, 1080);
        this.playTone(790, 0.085, 'sine', 0.14, 0.085, 1340);
        break;
      case 'hard':
        // Subtle twilight bell shimmer
        this.playTone(1174.66, 0.28, 'sine', 0, 0.075);
        this.playTone(1567.98, 0.32, 'sine', 0.15, 0.065);
        break;
      case 'extreme':
        // Distant storm rumble + quick rain burst
        this.playNoise(0.45, 'lowpass', 480, 0.8, 0.16, 0, false);
        this.playTone(92, 0.38, 'sine', 0.04, 0.12, 46);
        break;
      case 'impossible':
        // Mystical crystal resonance shimmer
        this.playTone(1661.22, 0.26, 'sine', 0, 0.08);
        this.playTone(2217.46, 0.34, 'sine', 0.12, 0.07, 2489.02);
        break;
    }
  }

  playFootstep() {
    const nowMs = Date.now();
    if (nowMs - this.lastFootstepMs < 220) return;
    this.lastFootstepMs = nowMs;

    switch (this.activeLevel) {
      case 'easy':
        this.playNoise(0.05, 'bandpass', 2200, 1.0, 0.055);
        break;
      case 'medium':
        this.playTone(280, 0.055, 'sine', 0, 0.07, 420);
        break;
      case 'hard':
        this.playNoise(0.06, 'bandpass', 1450, 1.2, 0.07);
        break;
      case 'extreme':
        this.playNoise(0.075, 'bandpass', 2500, 0.8, 0.085);
        this.playTone(340, 0.05, 'sine', 0.01, 0.06, 560);
        break;
      case 'impossible':
        this.playTone(1320, 0.06, 'sine', 0, 0.06, 1760);
        break;
      default:
        this.playNoise(0.045, 'bandpass', 1800, 1.0, 0.05);
        break;
    }
  }

  playChestOpen() {
    switch (this.activeLevel) {
      case 'easy':
        this.playTone(392.0, 0.11, 'triangle', 0, 0.15, 493.88);
        this.playTone(587.33, 0.14, 'sine', 0.06, 0.15);
        this.playTone(783.99, 0.2, 'sine', 0.13, 0.16);
        break;
      case 'medium':
        this.playTone(349.23, 0.12, 'sine', 0, 0.15, 440.0);
        this.playTone(523.25, 0.15, 'sine', 0.06, 0.16);
        this.playTone(698.46, 0.2, 'sine', 0.13, 0.17);
        break;
      case 'hard':
        this.playTone(220.0, 0.12, 'triangle', 0, 0.16, 329.63);
        this.playTone(440.0, 0.15, 'sine', 0.07, 0.15);
        this.playTone(659.25, 0.22, 'sine', 0.14, 0.16);
        break;
      case 'extreme':
        this.playTone(329.63, 0.1, 'sawtooth', 0, 0.09, 493.88);
        this.playTone(493.88, 0.13, 'triangle', 0.05, 0.16);
        this.playTone(659.25, 0.2, 'triangle', 0.12, 0.18, 987.77);
        break;
      case 'impossible':
        this.playTone(554.37, 0.11, 'triangle', 0, 0.16);
        this.playTone(830.61, 0.14, 'sine', 0.06, 0.16);
        this.playTone(1108.73, 0.22, 'sine', 0.12, 0.17);
        this.playTone(1661.22, 0.22, 'sine', 0.16, 0.09);
        break;
      default:
        this.playTone(260, 0.12, 'triangle', 0, 0.15, 340);
        this.playTone(440, 0.14, 'sine', 0.06, 0.15);
        this.playTone(587.33, 0.18, 'sine', 0.13, 0.15);
        break;
    }
  }

  playCorrect() {
    switch (this.activeLevel) {
      case 'easy':
        this.playTone(392.0, 0.12, 'triangle', 0, 0.18);
        this.playTone(493.88, 0.12, 'triangle', 0.08, 0.18);
        this.playTone(587.33, 0.14, 'triangle', 0.16, 0.19);
        this.playTone(783.99, 0.32, 'sine', 0.24, 0.22);
        break;
      case 'medium':
        this.playTone(349.23, 0.12, 'sine', 0, 0.19);
        this.playTone(440.0, 0.12, 'sine', 0.08, 0.19);
        this.playTone(523.25, 0.14, 'sine', 0.16, 0.19);
        this.playTone(698.46, 0.32, 'triangle', 0.24, 0.21);
        break;
      case 'hard':
        this.playTone(440.0, 0.12, 'triangle', 0, 0.19);
        this.playTone(523.25, 0.12, 'triangle', 0.08, 0.19);
        this.playTone(659.25, 0.14, 'triangle', 0.16, 0.2);
        this.playTone(880.0, 0.34, 'sine', 0.24, 0.22);
        break;
      case 'extreme':
        this.playTone(329.63, 0.11, 'triangle', 0, 0.2);
        this.playTone(493.88, 0.11, 'triangle', 0.08, 0.2);
        this.playTone(659.25, 0.14, 'sawtooth', 0.16, 0.11);
        this.playTone(987.77, 0.34, 'triangle', 0.24, 0.22);
        break;
      case 'impossible':
        this.playTone(554.37, 0.11, 'triangle', 0, 0.2);
        this.playTone(698.46, 0.11, 'triangle', 0.08, 0.2);
        this.playTone(830.61, 0.14, 'triangle', 0.16, 0.2);
        this.playTone(1108.73, 0.36, 'sine', 0.24, 0.22);
        this.playTone(1661.22, 0.28, 'sine', 0.28, 0.1);
        break;
      default:
        this.playTone(523.25, 0.13, 'triangle', 0, 0.19);
        this.playTone(659.25, 0.13, 'triangle', 0.09, 0.19);
        this.playTone(783.99, 0.15, 'triangle', 0.18, 0.19);
        this.playTone(1046.5, 0.32, 'sine', 0.27, 0.22);
        break;
    }

    const phrase =
      CORRECT_PRAISE_PHRASES[this.praiseIndex % CORRECT_PRAISE_PHRASES.length];
    this.praiseIndex += 1;
    this.speakPhrase(phrase, 320, 1.12, 1.03);
  }

  playWrong() {
    const ctx = this.getContext(false);
    if (!ctx) return;
    const out = this.ensureMasterOutput(ctx);
    const now = ctx.currentTime;

    // Briefly duck relaxing background music so the startling buzzer hits hard
    if (this.musicGain && !this.muted) {
      const mGain = this.musicGain.gain;
      mGain.cancelScheduledValues(now);
      mGain.setValueAtTime(0.06, now);
      mGain.setTargetAtTime(MUSIC_GAIN_ACTIVE, now + 0.52, 0.15);
    }

    // Crisp percussive noise crack at the onset of each hit for immediate startle impact
    const playImpactCrack = (startOffset: number, dur: number, vol: number) => {
      const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.32));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(1900, now + startOffset);
      hp.Q.setValueAtTime(0.9, now + startOffset);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(vol, now + startOffset);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);

      noise.connect(hp);
      hp.connect(nGain);
      nGain.connect(out);

      noise.start(now + startOffset);
      noise.stop(now + startOffset + dur + 0.01);
    };

    const playStartlePulse = (
      startOffset: number,
      baseStart: number,
      baseEnd: number,
      duration: number,
      volume: number
    ) => {
      const t0 = now + startOffset;

      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator(); // Clashing tritone interval (~1.414x)
      const oscSub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      oscA.type = 'sawtooth';
      oscB.type = 'square';
      oscSub.type = 'sawtooth';

      oscA.frequency.setValueAtTime(baseStart, t0);
      oscB.frequency.setValueAtTime(baseStart * 1.414, t0);
      oscSub.frequency.setValueAtTime(baseStart * 0.5, t0);

      oscA.frequency.exponentialRampToValueAtTime(Math.max(baseEnd, 45), t0 + duration);
      oscB.frequency.exponentialRampToValueAtTime(Math.max(baseEnd * 1.414, 65), t0 + duration);
      oscSub.frequency.exponentialRampToValueAtTime(Math.max(baseEnd * 0.5, 35), t0 + duration);

      // Bright biting horn cutoff that cuts straight through any audio
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3800, t0);
      filter.frequency.exponentialRampToValueAtTime(1950, t0 + duration);
      filter.Q.setValueAtTime(2.2, t0);

      const gA = ctx.createGain();
      const gB = ctx.createGain();
      const gSub = ctx.createGain();
      gA.gain.setValueAtTime(0.6, t0);
      gB.gain.setValueAtTime(0.36, t0);
      gSub.gain.setValueAtTime(0.55, t0);

      // Instant 2ms slam attack for genuine jump-scare/startle punch
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(volume, t0 + 0.002);
      gain.gain.setValueAtTime(volume * 0.94, t0 + Math.max(0.03, duration * 0.72));
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      oscA.connect(gA);
      oscB.connect(gB);
      oscSub.connect(gSub);
      gA.connect(filter);
      gB.connect(filter);
      gSub.connect(filter);
      filter.connect(gain);
      gain.connect(out);

      oscA.start(t0);
      oscB.start(t0);
      oscSub.start(t0);
      oscA.stop(t0 + duration + 0.025);
      oscB.stop(t0 + duration + 0.025);
      oscSub.stop(t0 + duration + 0.025);
    };

    // Loud, startling two-beat "TE-DET!!" shock buzzer
    playImpactCrack(0, 0.048, 0.36);
    playStartlePulse(0, 329.63, 311.13, 0.105, 0.42);

    playImpactCrack(0.13, 0.065, 0.44);
    playStartlePulse(0.13, 246.94, 155.56, 0.38, 0.5);

    if (this.activeLevel === 'extreme') {
      // Extra storm electric zap accent
      this.playTone(1120, 0.16, 'sawtooth', 0.2, 0.09, 260);
    } else if (this.activeLevel === 'impossible') {
      // Extra crystal eclipse crackle clang
      this.playTone(1568, 0.18, 'square', 0.18, 0.08, 466);
    }

    this.speakPhrase('Coba lagi!', 460, 1.0, 0.98);
  }

  playTimeUp() {
    this.playTone(400, 0.15, 'triangle', 0, 0.14, 320);
    this.playTone(320, 0.25, 'triangle', 0.18, 0.14, 220);
    this.speakPhrase('Waktu habis! Coba lagi!', 380, 1.0, 0.98);
  }

  playFaint() {
    this.stopSpeech();
    // Comic dizzy descending slide + soft collapse thud
    this.playTone(460, 0.24, 'sine', 0, 0.18, 280);
    this.playTone(310, 0.28, 'triangle', 0.18, 0.17, 155);
    this.playTone(170, 0.34, 'sine', 0.38, 0.18, 92);
    this.playTone(115, 0.22, 'triangle', 0.68, 0.24, 52);
  }

  playStomachGrowl(veryHungry = false) {
    const nowMs = Date.now();
    if (nowMs - this.lastStomachGrowlMs < 900) return;

    const ctx = this.getContext(false);
    if (!ctx) return;
    this.lastStomachGrowlMs = nowMs;
    const out = this.ensureMasterOutput(ctx);

    const now = ctx.currentTime;
    const growlDuration = veryHungry ? 0.82 : 0.62;

    const rumbleOsc = ctx.createOscillator();
    const bodyOsc = ctx.createOscillator();
    const lfo = ctx.createOscillator();

    const rumbleGain = ctx.createGain();
    const bodyGain = ctx.createGain();
    const lfoGain = ctx.createGain();
    const formantFilter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    rumbleOsc.type = 'sawtooth';
    rumbleOsc.frequency.setValueAtTime(102, now);
    rumbleOsc.frequency.linearRampToValueAtTime(74, now + growlDuration * 0.38);
    rumbleOsc.frequency.linearRampToValueAtTime(88, now + growlDuration * 0.62);
    rumbleOsc.frequency.exponentialRampToValueAtTime(52, now + growlDuration);

    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(155, now);
    bodyOsc.frequency.linearRampToValueAtTime(118, now + growlDuration * 0.42);
    bodyOsc.frequency.linearRampToValueAtTime(138, now + growlDuration * 0.65);
    bodyOsc.frequency.exponentialRampToValueAtTime(86, now + growlDuration);

    formantFilter.type = 'bandpass';
    formantFilter.Q.setValueAtTime(2.4, now);
    formantFilter.frequency.setValueAtTime(220, now);
    formantFilter.frequency.linearRampToValueAtTime(360, now + growlDuration * 0.35);
    formantFilter.frequency.linearRampToValueAtTime(185, now + growlDuration * 0.72);
    formantFilter.frequency.linearRampToValueAtTime(260, now + growlDuration);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(veryHungry ? 17 : 14, now);
    lfoGain.gain.setValueAtTime(75, now);

    rumbleGain.gain.setValueAtTime(0.75, now);
    bodyGain.gain.setValueAtTime(0.65, now);

    const peakVol = veryHungry ? 0.32 : 0.25;
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(peakVol, now + 0.06);
    masterGain.gain.setValueAtTime(peakVol * 0.88, now + growlDuration * 0.45);
    masterGain.gain.linearRampToValueAtTime(peakVol * 0.95, now + growlDuration * 0.68);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + growlDuration);

    lfo.connect(lfoGain);
    lfoGain.connect(formantFilter.frequency);

    rumbleOsc.connect(rumbleGain);
    bodyOsc.connect(bodyGain);
    rumbleGain.connect(formantFilter);
    bodyGain.connect(formantFilter);
    formantFilter.connect(masterGain);
    masterGain.connect(out);

    rumbleOsc.start(now);
    bodyOsc.start(now);
    lfo.start(now);
    rumbleOsc.stop(now + growlDuration + 0.03);
    bodyOsc.stop(now + growlDuration + 0.03);
    lfo.stop(now + growlDuration + 0.03);

    this.playTone(155, 0.095, 'sine', growlDuration * 0.48, 0.16, 275);
    this.playTone(195, 0.11, 'sine', growlDuration * 0.68, 0.14, 125);
    if (veryHungry) {
      this.playTone(135, 0.16, 'sine', growlDuration * 0.84, 0.17, 240);
    }
  }

  playBasketDrop() {
    this.playTone(660, 0.09, 'sine', 0, 0.15, 880);
    this.playTone(880, 0.14, 'sine', 0.07, 0.15, 1174);
  }

  playIdleReminder() {
    this.playTone(440, 0.12, 'triangle', 0, 0.13, 520);
    this.playTone(587.33, 0.18, 'sine', 0.13, 0.14, 660);
  }

  playDisappointed() {
    this.playTone(392.0, 0.18, 'triangle', 0, 0.14, 349.23);
    this.playTone(329.63, 0.22, 'triangle', 0.18, 0.14, 293.66);
    this.playTone(261.63, 0.36, 'sine', 0.38, 0.15, 220.0);
  }

  playFunnyBoing() {
    this.playTone(220, 0.14, 'sine', 0, 0.18, 560);
    this.playTone(540, 0.14, 'triangle', 0.11, 0.16, 280);
    this.playTone(290, 0.15, 'sine', 0.22, 0.18, 680);
    this.playTone(760, 0.12, 'sine', 0.35, 0.15, 980);
  }

  playDanceParty() {
    const danceNotes = [
      { f: 523.25, t: 0, d: 0.11 },
      { f: 659.25, t: 0.1, d: 0.11 },
      { f: 783.99, t: 0.2, d: 0.11 },
      { f: 1046.5, t: 0.31, d: 0.18 },
      { f: 880.0, t: 0.48, d: 0.11 },
      { f: 987.77, t: 0.59, d: 0.11 },
      { f: 1046.5, t: 0.71, d: 0.28 },
    ];
    for (const n of danceNotes) {
      this.playTone(n.f, n.d, 'triangle', n.t, 0.17);
    }
  }

  playOwlHoot() {
    const ctx = this.getContext(false);
    if (!ctx) return;
    const out = this.ensureMasterOutput(ctx);

    const scheduleHoot = (
      startOffset: number,
      startFreq: number,
      peakFreq: number,
      endFreq: number,
      duration: number,
      peakVol: number
    ) => {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const gain = ctx.createGain();
      const subGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.linearRampToValueAtTime(peakFreq, now + duration * 0.25);
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 40), now + duration);

      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(startFreq * 0.5, now);
      subOsc.frequency.exponentialRampToValueAtTime(Math.max(endFreq * 0.5, 30), now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakVol, now + 0.045);
      gain.gain.setValueAtTime(peakVol * 0.85, now + duration * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.linearRampToValueAtTime(peakVol * 0.25, now + 0.05);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      subOsc.connect(subGain);
      gain.connect(out);
      subGain.connect(out);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + duration + 0.03);
      subOsc.stop(now + duration + 0.03);
    };

    scheduleHoot(0, 390, 425, 355, 0.24, 0.18);
    scheduleHoot(0.32, 415, 440, 395, 0.14, 0.15);
    scheduleHoot(0.5, 405, 420, 315, 0.44, 0.2);
  }

  playSignHang() {
    this.playTone(220, 0.08, 'triangle', 0, 0.16, 150);
    this.playTone(340, 0.1, 'triangle', 0.09, 0.14, 290);
  }

  playFrogConfused() {
    this.playTone(175, 0.09, 'sawtooth', 0, 0.08, 250);
    this.playTone(215, 0.11, 'triangle', 0.08, 0.14, 310);
    this.playTone(320, 0.22, 'sine', 0.24, 0.16, 560);
  }

  playMushroomNote(noteIndex: number) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = scale[((noteIndex % scale.length) + scale.length) % scale.length];
    this.playTone(freq, 0.34, 'sine', 0, 0.19);
    this.playTone(freq * 2, 0.14, 'triangle', 0, 0.06);
  }

  playBerryPluck() {
    this.playTone(460, 0.06, 'sine', 0, 0.15, 780);
    this.playTone(920, 0.08, 'triangle', 0.04, 0.12, 1180);
  }

  playVictory(level?: DifficultyLevel) {
    const targetLevel = level ?? this.activeLevel;
    const notesByLevel: Record<
      DifficultyLevel | 'default',
      Array<{ f: number; t: number; d: number }>
    > = {
      easy: [
        { f: 392.0, t: 0, d: 0.13 },
        { f: 493.88, t: 0.11, d: 0.13 },
        { f: 587.33, t: 0.22, d: 0.13 },
        { f: 783.99, t: 0.35, d: 0.34 },
        { f: 587.33, t: 0.54, d: 0.13 },
        { f: 783.99, t: 0.68, d: 0.44 },
      ],
      medium: [
        { f: 349.23, t: 0, d: 0.13 },
        { f: 440.0, t: 0.11, d: 0.13 },
        { f: 523.25, t: 0.22, d: 0.13 },
        { f: 698.46, t: 0.35, d: 0.34 },
        { f: 587.33, t: 0.54, d: 0.13 },
        { f: 698.46, t: 0.68, d: 0.44 },
      ],
      hard: [
        { f: 440.0, t: 0, d: 0.13 },
        { f: 523.25, t: 0.11, d: 0.13 },
        { f: 659.25, t: 0.22, d: 0.13 },
        { f: 880.0, t: 0.35, d: 0.34 },
        { f: 659.25, t: 0.54, d: 0.13 },
        { f: 880.0, t: 0.68, d: 0.45 },
      ],
      extreme: [
        { f: 329.63, t: 0, d: 0.12 },
        { f: 493.88, t: 0.1, d: 0.12 },
        { f: 659.25, t: 0.2, d: 0.13 },
        { f: 987.77, t: 0.32, d: 0.32 },
        { f: 783.99, t: 0.5, d: 0.13 },
        { f: 1318.51, t: 0.64, d: 0.48 },
      ],
      impossible: [
        { f: 554.37, t: 0, d: 0.12 },
        { f: 698.46, t: 0.1, d: 0.12 },
        { f: 830.61, t: 0.2, d: 0.12 },
        { f: 1108.73, t: 0.31, d: 0.3 },
        { f: 987.77, t: 0.48, d: 0.12 },
        { f: 1318.51, t: 0.62, d: 0.24 },
        { f: 1661.22, t: 0.78, d: 0.48 },
      ],
      default: [
        { f: 523.25, t: 0, d: 0.14 },
        { f: 659.25, t: 0.12, d: 0.14 },
        { f: 783.99, t: 0.24, d: 0.14 },
        { f: 1046.5, t: 0.38, d: 0.35 },
        { f: 783.99, t: 0.56, d: 0.14 },
        { f: 1046.5, t: 0.72, d: 0.45 },
      ],
    };

    const notes = targetLevel ? notesByLevel[targetLevel] : notesByLevel.default;
    for (const n of notes) {
      this.playTone(n.f, n.d, 'triangle', n.t, 0.18);
    }
  }

  playSquirrelChatter() {
    const ctx = this.getContext(false);
    if (!ctx) return;
    const out = this.ensureMasterOutput(ctx);
    const now = ctx.currentTime;

    // Warm low-pass filter so the squirrel greeting sounds mellow and comforting
    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(1350, now);
    warmFilter.Q.setValueAtTime(0.6, now);
    warmFilter.connect(out);

    const scheduleSoftTone = (
      startFreq: number,
      endFreq: number,
      startOffset: number,
      duration: number,
      volume: number,
      type: OscillatorType = 'sine'
    ) => {
      const t0 = now + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, t0);
      if (endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 40), t0 + duration);
      }

      // Smooth 28ms fade-in prevents any sharp click or ear fatigue
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(volume, t0 + 0.028);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      osc.connect(gain);
      gain.connect(warmFilter);
      osc.start(t0);
      osc.stop(t0 + duration + 0.03);
    };

    // Soft wooden-flute squirrel greeting + gentle kalimba welcome chord (G major)
    scheduleSoftTone(440.0, 523.25, 0.0, 0.16, 0.11, 'sine');
    scheduleSoftTone(523.25, 587.33, 0.14, 0.18, 0.11, 'sine');
    scheduleSoftTone(392.0, 392.0, 0.28, 0.38, 0.08, 'triangle');
    scheduleSoftTone(493.88, 493.88, 0.31, 0.38, 0.075, 'sine');
    scheduleSoftTone(587.33, 587.33, 0.34, 0.42, 0.08, 'sine');
  }

  speakTutorExplanation(text: string) {
    // Natural warm pitch and unhurried pacing for comfortable listening
    this.speakPhrase(text, 80, 0.98, 0.94, 15000);
  }

  playMischiefWarning() {
    // Playful "uh-oh / eits!" double-boop for poking a friend's screen
    this.playTone(587.33, 0.08, 'triangle', 0, 0.16, 440);
    this.playTone(440.0, 0.14, 'sine', 0.09, 0.17, 349.23);
  }
}

export const soundFX = new SoundEffects();
