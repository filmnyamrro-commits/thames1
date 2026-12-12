export type MusicMode = 'forest' | 'timer';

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
  private timerUrgent = false;
  private musicActive = false;
  private lastStomachGrowlMs = 0;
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

  private ensureMusicBus(ctx: AudioContext): AudioNode {
    if (!this.musicFilter || !this.musicGain) {
      const masterOut = this.ensureMasterOutput(ctx);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(this.muted ? 0 : MUSIC_GAIN_ACTIVE, ctx.currentTime);
      gain.connect(masterOut);

      // Gentle warm low-pass filter to keep tones soothing and mellow
      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = 'lowpass';
      warmFilter.frequency.setValueAtTime(1950, ctx.currentTime);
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
      echoWet.gain.setValueAtTime(0.36, ctx.currentTime);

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
      return (
        voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
        voices.find((v) => v.name.toLowerCase().includes('indonesia')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ms')) ||
        null
      );
    } catch {
      return null;
    }
  }

  private speakPhrase(text: string, delayMs = 340, pitch = 1.06, rate = 1.02) {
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
        window.setTimeout(restoreMusic, 2800);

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

  private scheduleNextBeat = () => {
    if (!this.musicActive || this.muted) {
      this.musicTimerId = null;
      return;
    }

    const ctx = this.getContext(false);
    if (ctx && ctx.state === 'running') {
      if (this.musicMode === 'forest') {
        this.playForestStep(this.stepIndex);
      } else {
        this.playTimerStep(this.stepIndex);
      }
      this.stepIndex = (this.stepIndex + 1) % 32;
    }

    const intervalMs =
      this.musicMode === 'forest' ? 430 : this.timerUrgent ? 210 : 270;

    this.musicTimerId = window.setTimeout(this.scheduleNextBeat, intervalMs);
  };

  private playForestStep(step: number) {
    // Relaxing warm ambient pad chords every 8 steps (Cadd9 -> Am7 -> Fmaj7 -> G6)
    const padChords: Record<number, number[]> = {
      0: [261.63, 329.63, 392.0, 587.33],
      8: [220.0, 261.63, 329.63, 392.0],
      16: [174.61, 220.0, 261.63, 329.63],
      24: [196.0, 246.94, 293.66, 329.63],
    };

    const chord = padChords[step];
    if (chord) {
      for (const noteFreq of chord) {
        this.playMusicNote(noteFreq, 3.4, 'sine', 0.075, undefined, 0.42);
      }
    }

    // Soothing flowing woodland harp / kalimba melody (audible, warm, unhurried)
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

    // Warm root-fifth bass notes sitting nicely in standard speaker range (146–261 Hz)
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

    const mel = melody[step % melody.length];
    if (mel) {
      // Primary warm sine voice + subtle soft triangle body
      this.playMusicNote(mel, 0.95, 'sine', 0.2, undefined, 0.028);
      this.playMusicNote(mel, 0.45, 'triangle', 0.055, undefined, 0.02);
    }

    const bas = bass[step % bass.length];
    if (bas) {
      this.playMusicNote(bas, 1.55, 'triangle', 0.145, undefined, 0.06);
    }

    // Gentle peaceful woodland bird call on breath pauses
    if (step === 15 || step === 31) {
      this.playMusicNote(1320, 0.12, 'sine', 0.055, 1760, 0.025);
      window.setTimeout(() => {
        if (!this.muted && this.musicMode === 'forest' && this.musicActive) {
          this.playMusicNote(1480, 0.14, 'sine', 0.05, 1980, 0.025);
        }
      }, 145);
    }
  }

  private playTimerStep(step: number) {
    // Pleasant rhythmic marimba countdown groove (gentle, clear, non-harsh)
    const pulseMelody: Array<number | null> = [
      659.25, null, 783.99, null,
      880.0, null, 783.99, null,
      698.46, null, 783.99, null,
      880.0, 987.77, 1046.5, null,
    ];
    const pulseBass: Array<number | null> = [
      164.81, null, 196.0, null,
      220.0, null, 196.0, null,
      174.61, null, 196.0, null,
      220.0, null, 246.94, 196.0,
    ];

    const tickFreq = step % 2 === 0 ? 960 : 760;
    this.playMusicNote(
      tickFreq,
      0.06,
      'sine',
      this.timerUrgent ? 0.12 : 0.075,
      tickFreq * 0.78,
      0.008
    );

    const mel = pulseMelody[step % pulseMelody.length];
    if (mel) {
      this.playMusicNote(mel, 0.24, 'triangle', 0.14, undefined, 0.015);
    }

    const bas = pulseBass[step % pulseBass.length];
    if (bas) {
      this.playMusicNote(bas, 0.28, 'triangle', 0.11, undefined, 0.02);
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
    this.playTone(520, 0.07, 'triangle', 0, 0.13, 680);
  }

  playChestOpen() {
    this.playTone(260, 0.12, 'triangle', 0, 0.15, 340);
    this.playTone(440, 0.14, 'sine', 0.06, 0.15);
    this.playTone(587.33, 0.18, 'sine', 0.13, 0.15);
  }

  playCorrect() {
    this.playTone(523.25, 0.13, 'triangle', 0, 0.19);
    this.playTone(659.25, 0.13, 'triangle', 0.09, 0.19);
    this.playTone(783.99, 0.15, 'triangle', 0.18, 0.19);
    this.playTone(1046.5, 0.32, 'sine', 0.27, 0.22);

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

    // Rumble oscillators: low digestive saw + warm mid triangle so it cuts through all speakers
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

    // Resonant sweeping formant filter gives the hollow "kruyuk" stomach resonance
    formantFilter.type = 'bandpass';
    formantFilter.Q.setValueAtTime(2.4, now);
    formantFilter.frequency.setValueAtTime(220, now);
    formantFilter.frequency.linearRampToValueAtTime(360, now + growlDuration * 0.35);
    formantFilter.frequency.linearRampToValueAtTime(185, now + growlDuration * 0.72);
    formantFilter.frequency.linearRampToValueAtTime(260, now + growlDuration);

    // Organic flutter LFO wobbling the filter resonance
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

    // Bubbly comic gurgle pops ("...yuk!") near the end of the growl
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

  playVictory() {
    const notes = [
      { f: 523.25, t: 0, d: 0.14 },
      { f: 659.25, t: 0.12, d: 0.14 },
      { f: 783.99, t: 0.24, d: 0.14 },
      { f: 1046.5, t: 0.38, d: 0.35 },
      { f: 783.99, t: 0.56, d: 0.14 },
      { f: 1046.5, t: 0.72, d: 0.45 },
    ];
    for (const n of notes) {
      this.playTone(n.f, n.d, 'triangle', n.t, 0.18);
    }
  }
}

export const soundFX = new SoundEffects();
