// Gentle, atmospheric editorial piano/pad soundscape using Web Audio API.
// Zero external MP3 dependencies — works seamlessly offline and on GitHub Pages.

class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private isPlaying = false;
  private chordIndex = 0;

  // Serene minor-9 / major-7 editorial progression (Hz)
  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [196.0, 246.94, 293.66, 392.0, 440.0],  // G6
    [164.81, 196.0, 246.94, 329.63, 392.0], // Em7
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 920;
      filter.Q.value = 0.6;

      this.masterGain.connect(filter);
      filter.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playChord(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.isPlaying) return;

    const chord = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;
      sub.type = 'triangle';
      sub.frequency.value = freq * 0.5;

      const delay = idx * 0.14;
      const peak = idx === 0 ? 0.055 : 0.032;

      noteGain.gain.setValueAtTime(0.0001, now + delay);
      noteGain.gain.linearRampToValueAtTime(peak, now + delay + 1.1);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 5.8);

      const subGain = ctx.createGain();
      subGain.gain.value = 0.18;

      osc.connect(noteGain);
      sub.connect(subGain);
      subGain.connect(noteGain);
      noteGain.connect(master);

      osc.start(now + delay);
      sub.start(now + delay);
      osc.stop(now + delay + 6.1);
      sub.stop(now + delay + 6.1);
    });
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.65, now + 0.9);

    this.playChord();
    this.timer = window.setInterval(() => {
      this.playChord();
    }, 5200);
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }
}

export const ambientAudio = new AmbientSoundscape();
