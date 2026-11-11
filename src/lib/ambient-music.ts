/**
 * Nhạc nền du dương cho HỒN VIỆT 3D.
 *
 * - Nếu có file nhạc thật tại /audio/nhac-nen.mp3 (đàn tranh / sáo trúc không lời,
 *   bản quyền tự do) thì ưu tiên phát file đó, lặp liên tục.
 * - Nếu chưa có file: tự tổng hợp một khúc nhạc ngũ cung nhẹ nhàng bằng Web Audio API
 *   (tiếng gảy kiểu đàn tranh + nền âm trầm như tiếng gió), 0 MB dung lượng tải.
 *
 * Trình duyệt chặn tự phát nhạc khi chưa có thao tác người dùng, vì vậy hàm start()
 * cần được gọi bên trong một sự kiện click (ví dụ nút "Bước vào hành trình").
 */

const MUSIC_FILE_URL = "/audio/nhac-nen.mp3";
const BASE_VOLUME = 0.28;
const DUCK_VOLUME = 0.07;

// Thang ngũ cung (Cung – Thương – Giốc – Chủy – Vũ) quanh nốt Rê
const PENTATONIC = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
const DRONES = [146.83, 220.0];

class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private fileAudio: HTMLAudioElement | null = null;
  private mode: "file" | "synth" | null = null;
  private schedulerTimer: ReturnType<typeof setInterval> | null = null;
  private nextNoteTime = 0;
  private phraseStep = 0;
  private droneNodes: { osc: OscillatorNode; gain: GainNode }[] = [];
  private duckTimer: ReturnType<typeof setTimeout> | null = null;
  private duckHolds = 0;
  public playing = false;

  private targetVolume() {
    return this.duckHolds > 0 || this.duckTimer ? DUCK_VOLUME : BASE_VOLUME;
  }

  private async detectFile(): Promise<boolean> {
    try {
      const res = await fetch(MUSIC_FILE_URL, { method: "HEAD", cache: "no-store" });
      const type = res.headers.get("content-type") || "";
      return res.ok && type.startsWith("audio");
    } catch {
      return false;
    }
  }

  private ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;

      // Lọc mềm + vang nhẹ (delay feedback) cho âm hưởng không gian
      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 2600;

      const delay = this.ctx.createDelay(1.5);
      delay.delayTime.value = 0.42;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.32;
      const wet = this.ctx.createGain();
      wet.gain.value = 0.35;

      this.master.connect(lowpass);
      lowpass.connect(this.ctx.destination);
      lowpass.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  /** Gọi trong sự kiện click của người dùng. */
  public async start() {
    if (typeof window === "undefined" || this.playing) return;
    this.playing = true;

    // Tạo AudioContext ngay trong cử chỉ người dùng (tránh bị chặn), rồi mới dò file
    const ctx = this.ensureContext();

    if (this.mode === null) {
      this.mode = (await this.detectFile()) ? "file" : "synth";
    }
    if (!this.playing) return; // người dùng đã tắt trong lúc đang dò

    if (this.mode === "file") {
      if (!this.fileAudio) {
        this.fileAudio = new Audio(MUSIC_FILE_URL);
        this.fileAudio.loop = true;
        this.fileAudio.volume = 0;
      }
      try {
        await this.fileAudio.play();
        this.fadeFileTo(this.targetVolume(), 3000);
      } catch {
        // Nếu file lỗi thì chuyển sang nhạc tổng hợp
        this.mode = "synth";
      }
    }

    if (this.mode === "synth" && ctx && this.master) {
      this.startDrones();
      this.nextNoteTime = ctx.currentTime + 0.3;
      this.schedulerTimer = setInterval(() => this.schedule(), 200);
      this.master.gain.cancelScheduledValues(ctx.currentTime);
      this.master.gain.setValueAtTime(this.master.gain.value, ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(this.targetVolume(), ctx.currentTime + 3);
    }
  }

  public stop() {
    this.playing = false;
    if (this.fileAudio) {
      const audio = this.fileAudio;
      this.fadeFileTo(0, 800, () => audio.pause());
    }
    if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(0, t + 0.8);
    }
    if (this.schedulerTimer) clearInterval(this.schedulerTimer);
    this.schedulerTimer = null;
    const drones = this.droneNodes;
    this.droneNodes = [];
    setTimeout(() => {
      drones.forEach(({ osc }) => {
        try {
          osc.stop();
        } catch {
          /* đã dừng */
        }
      });
    }, 900);
  }

  /** Hạ nhỏ nhạc tạm thời (khi phát âm thanh hiện vật). */
  public duck(ms = 4500) {
    if (this.duckTimer) clearTimeout(this.duckTimer);
    this.duckTimer = setTimeout(() => {
      this.duckTimer = null;
      this.applyVolume();
    }, ms);
    this.applyVolume();
  }

  /** Giữ nhạc ở mức nhỏ cho tới khi gọi releaseDuck (khi xem video / nghe thuyết minh). */
  public holdDuck() {
    this.duckHolds += 1;
    this.applyVolume();
  }

  public releaseDuck() {
    this.duckHolds = Math.max(0, this.duckHolds - 1);
    this.applyVolume();
  }

  private applyVolume() {
    if (!this.playing) return;
    const v = this.targetVolume();
    if (this.mode === "file" && this.fileAudio) {
      this.fadeFileTo(v, 600);
    } else if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(v, t + 0.6);
    }
  }

  private fadeTimer: ReturnType<typeof setInterval> | null = null;
  private fadeFileTo(target: number, ms: number, done?: () => void) {
    const audio = this.fileAudio;
    if (!audio) return;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const start = audio.volume;
    const steps = Math.max(1, Math.round(ms / 50));
    let i = 0;
    this.fadeTimer = setInterval(() => {
      i += 1;
      audio.volume = Math.min(1, Math.max(0, start + ((target - start) * i) / steps));
      if (i >= steps) {
        if (this.fadeTimer) clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        done?.();
      }
    }, 50);
  }

  private startDrones() {
    if (!this.ctx || !this.master) return;
    DRONES.forEach((freq, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = i === 0 ? 0.09 : 0.05;
      // Dao động âm lượng rất chậm như tiếng gió
      lfo.frequency.value = 0.07 + i * 0.04;
      lfoGain.gain.value = 0.035;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start();
      lfo.start();
      this.droneNodes.push({ osc, gain }, { osc: lfo, gain: lfoGain });
    });
  }

  private pluck(freq: number, time: number, velocity: number) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);
    // Luyến láy nhẹ kiểu nhấn nhá đàn tranh
    if (Math.random() < 0.25) {
      osc.frequency.linearRampToValueAtTime(freq * 1.03, time + 0.25);
      osc.frequency.linearRampToValueAtTime(freq, time + 0.55);
    }
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.16 * velocity, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.4);
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.25;
    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(this.master);
    osc.start(time);
    osc2.start(time);
    osc.stop(time + 2.5);
    osc2.stop(time + 2.5);
  }

  /** Lập lịch các nốt trước ~1 giây để nhạc không bị vấp. */
  private schedule() {
    if (!this.ctx) return;
    while (this.nextNoteTime < this.ctx.currentTime + 1.2) {
      const step = this.phraseStep % 16;
      // Mỗi câu nhạc 16 nhịp, nghỉ ở cuối câu cho thoáng
      if (step < 13) {
        const center = 2 + Math.round(Math.sin(this.phraseStep / 9) * 2 + 2);
        const offset = Math.floor(Math.random() * 3) - 1;
        const idx = Math.min(PENTATONIC.length - 1, Math.max(0, center + offset));
        if (Math.random() < 0.82) {
          this.pluck(PENTATONIC[idx], this.nextNoteTime, 0.6 + Math.random() * 0.4);
        }
        if (step % 4 === 0 && Math.random() < 0.5) {
          this.pluck(PENTATONIC[Math.max(0, idx - 3)] / 2, this.nextNoteTime, 0.5);
        }
      }
      this.nextNoteTime += step % 2 === 0 ? 0.62 : 0.48;
      this.phraseStep += 1;
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();

