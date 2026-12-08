export type MusicMode = 'forest' | 'timer';

class SoundEffects {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private musicTimerId: number | null = null;
  private stepIndex = 0;

  public muted = false;
  private musicMode: MusicMode = 'forest';
  private timerUrgent = false;
  private musicActive = false;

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
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private ensureMusicGain(ctx: AudioContext): GainNode {
    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.muted ? 0 : 0.45, ctx.currentTime);
      this.musicGain.connect(ctx.destination);
    }
    return this.musicGain;
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setTargetAtTime(nextMuted ? 0 : 0.45, now, 0.04);
    }
    if (!nextMuted && this.musicActive) {
      this.getContext(false);
      if (this.musicTimerId === null) {
        this.scheduleNextBeat();
      }
    }
  }

  public startBackgroundMusic() {
    this.musicActive = true;
    const ctx = this.getContext(false);
    if (!ctx) return;
    this.ensureMusicGain(ctx);
    if (this.musicTimerId === null) {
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
    // Reschedule promptly so mode shift feels immediate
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
    endFreq?: number
  ) {
    const ctx = this.getContext(false);
    if (!ctx || this.muted) return;
    const bus = this.ensureMusicGain(ctx);

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(bus);

    osc.start(now);
    osc.stop(now + duration + 0.02);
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
      this.musicMode === 'forest' ? 460 : this.timerUrgent ? 190 : 250;

    this.musicTimerId = window.setTimeout(this.scheduleNextBeat, intervalMs);
  };

  private playForestStep(step: number) {
    // Calm, bright woodland kalimba/flute pentatonic motif (C major pentatonic)
    const melody: Array<number | null> = [
      523.25, null, 659.25, 783.99,
      659.25, null, 587.33, 523.25,
      440.0, null, 523.25, 659.25,
      587.33, null, null, null,
      659.25, null, 783.99, 880.0,
      783.99, null, 659.25, 587.33,
      523.25, 587.33, 659.25, null,
      523.25, null, null, null,
    ];

    const bass: Array<number | null> = [
      130.81, null, null, null,
      196.0, null, null, null,
      174.61, null, null, null,
      196.0, null, null, null,
      164.81, null, null, null,
      220.0, null, null, null,
      174.61, null, 196.0, null,
      130.81, null, null, null,
    ];

    const mel = melody[step % melody.length];
    if (mel) {
      // Soft flute-like sine/triangle pluck
      this.playMusicNote(mel, 0.42, 'sine', 0.085);
    }

    const bas = bass[step % bass.length];
    if (bas) {
      this.playMusicNote(bas, 0.9, 'triangle', 0.065);
    }

    // Gentle distant forest bird chirp every ~16 steps
    if (step === 14 || step === 30) {
      this.playMusicNote(1480, 0.08, 'sine', 0.032, 1980);
      window.setTimeout(() => {
        if (!this.muted && this.musicMode === 'forest') {
          this.playMusicNote(1650, 0.09, 'sine', 0.028, 2200);
        }
      }, 110);
    }
  }

  private playTimerStep(step: number) {
    // Upbeat quiz countdown groove: rhythmic woodblock tick + bouncy bass + tension arpeggio
    const pulseMelody: Array<number | null> = [
      659.25, null, 783.99, null,
      880.0, null, 783.99, null,
      698.46, null, 783.99, null,
      880.0, 987.77, 1046.5, null,
    ];
    const pulseBass: Array<number | null> = [
      164.81, 164.81, null, 196.0,
      220.0, null, 196.0, null,
      174.61, 174.61, null, 196.0,
      220.0, null, 246.94, 196.0,
    ];

    const tickFreq = step % 2 === 0 ? 1150 : 880;
    this.playMusicNote(tickFreq, 0.045, 'triangle', this.timerUrgent ? 0.07 : 0.045, tickFreq * 0.7);

    const mel = pulseMelody[step % pulseMelody.length];
    if (mel) {
      this.playMusicNote(mel, 0.16, 'triangle', 0.085);
    }

    const bas = pulseBass[step % pulseBass.length];
    if (bas) {
      this.playMusicNote(bas, 0.18, 'square', 0.032);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    startTimeOffset = 0,
    volume = 0.16,
    endFreq?: number
  ) {
    const ctx = this.getContext(false);
    if (!ctx) return;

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
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playButtonClick() {
    this.playTone(520, 0.07, 'triangle', 0, 0.12, 680);
  }

  playChestOpen() {
    this.playTone(260, 0.12, 'triangle', 0, 0.14, 340);
    this.playTone(440, 0.14, 'sine', 0.06, 0.14);
    this.playTone(587.33, 0.18, 'sine', 0.13, 0.14);
  }

  playCorrect() {
    // Cheerful ascending major arpeggio + sparkle note
    this.playTone(523.25, 0.13, 'triangle', 0, 0.18);
    this.playTone(659.25, 0.13, 'triangle', 0.09, 0.18);
    this.playTone(783.99, 0.15, 'triangle', 0.18, 0.18);
    this.playTone(1046.5, 0.32, 'sine', 0.27, 0.2);
  }

  playWrong() {
    // Soft cartoon descending boing
    this.playTone(310, 0.18, 'sawtooth', 0, 0.09, 210);
    this.playTone(220, 0.28, 'triangle', 0.14, 0.14, 130);
  }

  playTimeUp() {
    this.playTone(400, 0.15, 'square', 0, 0.08, 320);
    this.playTone(320, 0.25, 'square', 0.18, 0.08, 220);
  }

  playBasketDrop() {
    this.playTone(660, 0.09, 'sine', 0, 0.14, 880);
    this.playTone(880, 0.14, 'sine', 0.07, 0.14, 1174);
  }

  playIdleReminder() {
    // Gentle two-note inquisitive "hmm?" chime
    this.playTone(440, 0.12, 'triangle', 0, 0.12, 520);
    this.playTone(587.33, 0.18, 'sine', 0.13, 0.13, 660);
  }

  playDisappointed() {
    // Soft descending sympathetic sigh notes
    this.playTone(392.0, 0.18, 'triangle', 0, 0.13, 349.23);
    this.playTone(329.63, 0.22, 'triangle', 0.18, 0.13, 293.66);
    this.playTone(261.63, 0.36, 'sine', 0.38, 0.14, 220.0);
  }

  playFunnyBoing() {
    // Playful cartoon spring wobble + cheeky pop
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
      this.playTone(n.f, n.d, 'triangle', n.t, 0.16);
    }
  }

  playOwlHoot() {
    const ctx = this.getContext(false);
    if (!ctx) return;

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

      // Subtle warm octave-below resonance for hollow-tree depth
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
      gain.connect(ctx.destination);
      subGain.connect(ctx.destination);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + duration + 0.03);
      subOsc.stop(now + duration + 0.03);
    };

    // Classic woodland owl cadence: "Hoo... hoo-hoooo!"
    scheduleHoot(0, 390, 425, 355, 0.24, 0.17);
    scheduleHoot(0.32, 415, 440, 395, 0.14, 0.14);
    scheduleHoot(0.5, 405, 420, 315, 0.44, 0.19);
  }

  playSignHang() {
    // Soft wooden knock when the "DO NOT DISTURB" sign pops out
    this.playTone(220, 0.08, 'triangle', 0, 0.16, 150);
    this.playTone(340, 0.1, 'triangle', 0.09, 0.14, 290);
  }

  playFrogConfused() {
    // Playful croaky "ribbit?" followed by a rising confused upward inflection
    this.playTone(175, 0.09, 'sawtooth', 0, 0.07, 250);
    this.playTone(215, 0.11, 'triangle', 0.08, 0.13, 310);
    this.playTone(320, 0.22, 'sine', 0.24, 0.15, 560);
  }

  playMushroomNote(noteIndex: number) {
    // Warm woodland marimba/kalimba pentatonic notes (C5, D5, E5, G5, A5, C6)
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = scale[((noteIndex % scale.length) + scale.length) % scale.length];
    this.playTone(freq, 0.34, 'sine', 0, 0.18);
    this.playTone(freq * 2, 0.14, 'triangle', 0, 0.055);
  }

  playBerryPluck() {
    this.playTone(460, 0.06, 'sine', 0, 0.14, 780);
    this.playTone(920, 0.08, 'triangle', 0.04, 0.11, 1180);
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
      this.playTone(n.f, n.d, 'triangle', n.t, 0.17);
    }
  }
}

export const soundFX = new SoundEffects();
