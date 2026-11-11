import { SoundPreset } from "@/types/heritage";

class HeritageAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  public enabled: boolean = true;
  public volume: number = 0.65;

  public stopExternalAudio() {
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
      } catch {
        /* bỏ qua */
      }
      this.activeAudio = null;
    }
  }

  private ensureContext() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public play(preset: SoundPreset | string) {
    if (!this.enabled || typeof window === "undefined" || !preset) return;

    // Hỗ trợ phát trực tiếp file âm thanh thật tải lên Cloudflare R2 hoặc /uploads/...
    if (
      preset.startsWith("http://") ||
      preset.startsWith("https://") ||
      preset.startsWith("/")
    ) {
      this.stopExternalAudio();
      try {
        const audio = new Audio(preset);
        audio.volume = Math.min(1, this.volume * 1.3);
        this.activeAudio = audio;
        audio.addEventListener("ended", () => {
          if (this.activeAudio === audio) this.activeAudio = null;
        });
        audio.play().catch(() => {});
      } catch {
        /* bỏ qua */
      }
      return;
    }

    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    switch (preset) {
      case "gong-xodang":
        this.playGongSequence(now);
        break;
      case "drum-festival":
        this.playFestivalDrum(now);
        break;
      case "dan-tranh-hue":
        this.playDanTranh(now);
        break;
      case "vigiam-song":
      case "pentatonic-flute":
        this.playPentatonicMelody(now);
        break;
      case "baichoi-chant":
        this.playBaiChoiClapper(now);
        break;
      case "cham-music":
        this.playChamSaranai(now);
        break;
      case "imperial-bell":
        this.playBronzeBell(now);
        break;
      case "loom-weave":
      case "craft-bamboo":
        this.playBambooClick(now);
        break;
      // Âm thanh đơn lẻ cho Góc trải nghiệm (gõ chiêng, đánh trống, thắp nhang, gõ phách)
      case "gong-strike":
        this.playGongStrike(now);
        break;
      case "drum-hit":
        this.playDrumHit(now);
        break;
      case "temple-bell":
        this.playTempleBell(now);
        break;
      case "clapper-hit":
        this.playClapperHit(now);
        break;
      default:
        this.strikeGong(440, now, 1.1);
        break;
    }
  }

  private playGongSequence(now: number) {
    const notes = [196.0, 220.0, 261.63, 293.66, 392.0, 293.66];
    notes.forEach((freq, idx) => {
      this.strikeGong(freq, now + idx * 0.34, 1.8);
    });
  }

  private strikeGong(freq: number, startTime: number, duration: number) {
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.414, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(this.volume * 0.32, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration);
    osc2.stop(startTime + duration);
  }

  private playFestivalDrum(now: number) {
    if (!this.ctx) return;
    const beats = [0, 0.28, 0.56, 0.72, 0.92, 1.25];
    beats.forEach((offset, i) => {
      if (!this.ctx) return;
      const t = now + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      const baseFreq = i === beats.length - 1 ? 115 : 88;
      osc.frequency.setValueAtTime(baseFreq * 1.6, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.24);

      gain.gain.setValueAtTime(this.volume * 0.48, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.34);
    });
  }

  private playDanTranh(now: number) {
    if (!this.ctx) return;
    const scale = [261.63, 293.66, 349.23, 392.0, 440.0, 523.25, 392.0];
    scale.forEach((freq, i) => {
      if (!this.ctx) return;
      const t = now + i * 0.22;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(this.volume * 0.28, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.85);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.88);
    });
  }

  private playPentatonicMelody(now: number) {
    if (!this.ctx) return;
    const notes = [329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const t = now + i * 0.32;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(this.volume * 0.25, t + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.48);
    });
  }

  private playBaiChoiClapper(now: number) {
    if (!this.ctx) return;
    const pattern = [0, 0.18, 0.36, 0.6, 0.78];
    pattern.forEach((offset, idx) => {
      if (!this.ctx) return;
      const t = now + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(idx % 2 === 0 ? 780 : 620, t);

      gain.gain.setValueAtTime(this.volume * 0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.1);
    });
  }

  private playChamSaranai(now: number) {
    if (!this.ctx) return;
    const melody = [349.23, 415.3, 440.0, 523.25, 440.0, 415.3];
    melody.forEach((freq, idx) => {
      if (!this.ctx) return;
      const t = now + idx * 0.25;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(this.volume * 0.15, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  private playBronzeBell(now: number) {
    this.strikeGong(523.25, now, 2.2);
    this.strikeGong(659.25, now + 0.45, 2.2);
  }

  /** Một tiếng chiêng ngân: nhiều bồi âm không hài hòa + rung nhẹ (beating). */
  private playGongStrike(now: number) {
    if (!this.ctx) return;
    const base = 174 + Math.random() * 18;
    const partials = [
      { ratio: 1, gain: 0.34, decay: 3.6 },
      { ratio: 1.006, gain: 0.2, decay: 3.4 },
      { ratio: 2.02, gain: 0.12, decay: 2.2 },
      { ratio: 2.76, gain: 0.08, decay: 1.6 },
      { ratio: 4.1, gain: 0.04, decay: 0.9 },
    ];
    partials.forEach((p) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * p.ratio * 1.015, now);
      osc.frequency.exponentialRampToValueAtTime(base * p.ratio, now + 0.12);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(this.volume * p.gain, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
    // Tiếng dùi chạm mặt chiêng
    this.noiseBurst(now, 0.05, 1800, this.volume * 0.18);
  }

  /** Một tiếng trống "tùng" trầm ấm. */
  private playDrumHit(now: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.35);
    gain.gain.setValueAtTime(this.volume * 0.75, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.72);
    this.noiseBurst(now, 0.06, 900, this.volume * 0.22);
  }

  /** Tiếng chuông chùa ngân nhẹ khi dâng hương. */
  private playTempleBell(now: number) {
    this.strikeGong(392.0, now, 3.2);
    this.strikeGong(587.33, now + 0.02, 2.4);
  }

  /** Tiếng phách tre Bài Chòi "cắc cắc". */
  private playClapperHit(now: number) {
    if (!this.ctx) return;
    [0, 0.13].forEach((offset, i) => {
      if (!this.ctx) return;
      const t = now + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(i === 0 ? 1250 : 1050, t);
      gain.gain.setValueAtTime(this.volume * 0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.06);
    });
  }

  private noiseBurst(start: number, duration: number, cutoff: number, level: number) {
    if (!this.ctx) return;
    const length = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const gain = this.ctx.createGain();
    gain.gain.value = level;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(start);
  }

  private playBambooClick(now: number) {
    if (!this.ctx) return;
    [0, 0.16, 0.32, 0.5].forEach((offset) => {
      if (!this.ctx) return;
      const t = now + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(180, t + 0.07);
      gain.gain.setValueAtTime(this.volume * 0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    });
  }
}

export const soundSynth = new HeritageAudioSynthesizer();
