class SoundEngine {
  private ctx: AudioContext | null = null;
  private bgmInterval: number | null = null;
  private isMuted = false;
  private isBgmPlaying = false;
  private noteIndex = 0;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopBgm();
      this.stopSpeech();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public startBgm() {
    if (this.isMuted || this.isBgmPlaying) return;
    const ctx = this.getContext();
    if (!ctx) return;
    this.isBgmPlaying = true;
    // Cheerful pentatonic marimba melody
    const melody = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];
    this.bgmInterval = window.setInterval(() => {
      if (this.isMuted || !this.isBgmPlaying) return;
      const freq = melody[this.noteIndex % melody.length];
      this.noteIndex += 1;
      this.playTone(freq, 0.22, 'sine', 0.035);
    }, 520);
  }

  public stopBgm() {
    this.isBgmPlaying = false;
    if (this.bgmInterval !== null) {
      window.clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0
  ) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(540, 0.08, 'triangle', 0.08);
  }

  public playCorrect() {
    if (this.isMuted) return;
    // Bright cheerful chime + gentle applause burst
    this.playTone(523.25, 0.16, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.16, 'triangle', 0.16, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.18, 0.18);
    this.playTone(1046.5, 0.35, 'sine', 0.16, 0.27);
    this.playApplause();
  }

  public playWrong() {
    if (this.isMuted) return;
    // Soft, gentle descending boop (never harsh or scary)
    this.playTone(330, 0.16, 'sine', 0.11, 0);
    this.playTone(262, 0.24, 'sine', 0.11, 0.12);
  }

  public playCelebration() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.25, 'triangle', 0.16, idx * 0.11);
    });
    this.playApplause();
  }

  public playCookPop() {
    this.playTone(620, 0.1, 'sine', 0.12, 0);
    this.playTone(840, 0.12, 'triangle', 0.12, 0.06);
  }

  private playApplause() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Synthesize gentle soft clapping bursts using filtered white noise
    const claps = [0.05, 0.16, 0.28, 0.39, 0.52, 0.64];
    claps.forEach((delay) => {
      const bufferSize = Math.floor(ctx.sampleRate * 0.07);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      gain.gain.value = 0.09;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(ctx.currentTime + delay);
    });
  }

  public speak(text: string) {
    if (this.isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[\u{1F300}-\u{1FAFF}✅❌⭐🥇🏆]/gu, '').trim();
      if (!cleaned) return;
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'id-ID';
      utter.rate = 0.94;
      utter.pitch = 1.12;
      window.speechSynthesis.speak(utter);
    } catch {
      // Fallback gracefully to text-only display
    }
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }
}

export const soundEngine = new SoundEngine();

export const POSITIVE_PRAISES = [
  'Hebat sekali!',
  'Wah, kamu pintar!',
  'Yeay! Jawabanmu benar!',
  'Kamu luar biasa!',
  'Chef Cici bangga padamu!',
];

export const GENTLE_ENCOURAGEMENTS = [
  'Ups, belum tepat. Yuk, kita coba lagi!',
  'Hampir benar! Ayo perhatikan gambarnya.',
  'Tidak apa-apa, kita belajar bersama, ya!',
];

export function randomPraise(): string {
  return POSITIVE_PRAISES[Math.floor(Math.random() * POSITIVE_PRAISES.length)];
}

export function randomEncouragement(): string {
  return GENTLE_ENCOURAGEMENTS[Math.floor(Math.random() * GENTLE_ENCOURAGEMENTS.length)];
}
