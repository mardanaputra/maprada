/**
 * Balinese Rindik & Audio Controller
 * Handles background music playback with automatic fallback to Web Audio API
 * pentatonic Balinese Rindik (Selisir scale) bamboo chime synthesizer.
 */

class AudioController {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private isSynthesizing = false;
  private synthTimer: number | null = null;
  private _isPlaying = false;
  private listeners: Set<(playing: boolean) => void> = new Set();

  constructor() {
    // Lazy initialized on user gesture
  }

  public subscribe(listener: (playing: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this._isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this._isPlaying));
  }

  public get isPlaying(): boolean {
    return this._isPlaying;
  }

  public async play(url?: string): Promise<boolean> {
    try {
      // 1. Try HTML5 Audio if URL exists
      if (url) {
        if (!this.audioEl) {
          this.audioEl = new Audio(url);
          this.audioEl.loop = true;
          this.audioEl.preload = 'auto';
          this.audioEl.volume = 0.65;

          // Fallback loop handler for mobile/WebKit browsers where loop attribute can occasionally pause
          this.audioEl.addEventListener('ended', () => {
            if (this.audioEl && this._isPlaying) {
              this.audioEl.currentTime = 0;
              this.audioEl.play().catch(() => {});
            }
          });

          this.audioEl.addEventListener('error', () => {
            console.warn('Audio URL playback error, switching to Balinese Rindik synthesizer fallback');
            this.stopAudioElement();
            this.startRindikSynth();
          });
        } else {
          // Ensure loop stays enabled and update source if URL changed
          this.audioEl.loop = true;
          if (!this.audioEl.src.endsWith(url)) {
            this.audioEl.src = url;
          }
        }

        const playPromise = this.audioEl.play();
        if (playPromise !== undefined) {
          await playPromise;
          this.stopRindikSynth();
          this._isPlaying = true;
          this.notify();
          return true;
        }
      }
    } catch (err) {
      console.warn('Audio element play blocked or failed, using Rindik synthesis:', err);
    }

    // 2. Fallback to Web Audio API Rindik synthesis
    this.startRindikSynth();
    this._isPlaying = true;
    this.notify();
    return true;
  }

  public pause(): void {
    this.stopAudioElement();
    this.stopRindikSynth();
    this._isPlaying = false;
    this.notify();
  }

  public toggle(url?: string): void {
    if (this._isPlaying) {
      this.pause();
    } else {
      this.play(url);
    }
  }

  private stopAudioElement(): void {
    if (this.audioEl) {
      try {
        this.audioEl.pause();
      } catch {
        // ignore
      }
    }
  }

  /**
   * Generates authentic, meditative Balinese bamboo Rindik notes
   * using Web Audio API oscillators and gain envelopes.
   */
  private startRindikSynth(): void {
    if (this.isSynthesizing) return;
    this.isSynthesizing = true;

    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.audioCtx) {
        this.audioCtx = new AudioContextClass();
      }

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      // Balinese Pelog Selisir Pentatonic Frequencies (Hz):
      // Ding (311.13 - Eb4), Dong (329.63 - E4), Deng (415.30 - G#4), Deung (440.00 - A4), Dang (493.88 - B4)
      const selisirScale = [
        311.13, 329.63, 415.30, 440.00, 493.88,
        622.25, 659.25, 830.61, 880.00, 987.77
      ];

      // A gentle calming traditional kotekan melody pattern
      const pattern = [0, 2, 4, 3, 1, 4, 2, 5, 3, 6, 4, 2, 7, 5, 3, 1];
      let step = 0;

      const playBambooBar = () => {
        if (!this.isSynthesizing || !this.audioCtx) return;

        const noteIndex = pattern[step % pattern.length];
        const freq = selisirScale[noteIndex % selisirScale.length];
        step++;

        const now = this.audioCtx.currentTime;

        // Primary bamboo oscillator
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        // Overtone oscillator for hollow bamboo resonance
        const harmonic = this.audioCtx.createOscillator();
        const harmonicGain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        harmonic.type = 'sine';
        harmonic.frequency.setValueAtTime(freq * 2.75, now); // Metallic bamboo acoustic overtone

        // Gentle strike decay envelope
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.12, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

        harmonicGain.gain.setValueAtTime(0.001, now);
        harmonicGain.gain.linearRampToValueAtTime(0.04, now + 0.01);
        harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

        osc.connect(gain);
        harmonic.connect(harmonicGain);

        gain.connect(this.audioCtx.destination);
        harmonicGain.connect(this.audioCtx.destination);

        osc.start(now);
        harmonic.start(now);

        osc.stop(now + 1.3);
        harmonic.stop(now + 0.7);

        // Schedule next note with a gentle Balinese tempo (approx 340ms - 420ms)
        const nextDelay = 380 + (Math.sin(step) * 20);
        this.synthTimer = window.setTimeout(playBambooBar, nextDelay);
      };

      playBambooBar();
    } catch (e) {
      console.warn('Web Audio Rindik failed to start:', e);
    }
  }

  private stopRindikSynth(): void {
    this.isSynthesizing = false;
    if (this.synthTimer) {
      clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
  }
}

export const audioController = new AudioController();
