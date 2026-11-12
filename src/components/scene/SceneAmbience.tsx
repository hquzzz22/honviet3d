"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export type WeatherMode = "auto" | "sun" | "rain" | "off";
type Resolved = "sun" | "rain";
type WalkerKind = "gui" | "ganh" | "luoi" | "aodai";

/** Thời tiết "Tự động" gán theo đặc trưng từng vùng đất. */
const AUTO_WEATHER: Record<string, Resolved> = {
  "lam-dong": "rain", // cao nguyên sương mưa
  "thanh-pho-hue": "rain", // mưa Huế
};

/** Kiểu người đi qua hợp với từng địa phương. */
function walkerKindsFor(provinceId: string | null): WalkerKind[] {
  switch (provinceId) {
    case "quang-ngai":
    case "dak-lak":
    case "lam-dong":
      return ["gui"];
    case "gia-lai":
      return ["aodai", "ganh"];
    case "quang-tri":
    case "da-nang":
    case "khanh-hoa":
      return ["luoi", "ganh"];
    case "thanh-pho-hue":
      return ["aodai", "ganh"];
    case "thanh-hoa":
    case "nghe-an":
    case "ha-tinh":
      return ["ganh", "aodai"];
    default:
      return ["gui", "ganh", "aodai", "luoi"];
  }
}

/* ------------------------------------------------------------------ */
/* Bóng người (silhouette) – SVG rất nhẹ, chân tay chuyển động bằng CSS */
/* ------------------------------------------------------------------ */
function WalkerSilhouette({ kind }: { kind: WalkerKind }) {
  return (
    <svg viewBox="0 0 80 130" className="h-full w-full overflow-visible" aria-hidden="true">
      <g className="walker-body" fill="currentColor">
        {/* Phụ kiện phía sau lưng */}
        {kind === "gui" && (
          <path d="M20 34 L36 34 L34 66 L22 66 Z M21 40 L35 40 M21 48 L35 48 M22 56 L34 56" />
        )}
        {kind === "luoi" && (
          <path d="M24 30 Q14 52 22 76 L30 74 Q24 54 32 32 Z" opacity="0.9" />
        )}

        {/* Đầu + nón */}
        <circle cx="40" cy="20" r="7.5" />
        {(kind === "ganh" || kind === "luoi" || kind === "aodai") && (
          <path d="M26 17 L40 5 L54 17 Z" />
        )}

        {/* Thân */}
        {kind === "aodai" ? (
          <path d="M33 28 L47 28 L49 58 L52 92 L43 92 L40 64 L37 92 L28 92 L31 58 Z" />
        ) : (
          <path d="M33 28 L47 28 L48 66 L32 66 Z" />
        )}

        {/* Đòn gánh + hai quang gánh */}
        {kind === "ganh" && (
          <g>
            <rect x="6" y="27" width="68" height="2.2" rx="1" />
            <path d="M10 29 L6 52 M10 29 L14 52 M70 29 L66 52 M70 29 L74 52" stroke="currentColor" strokeWidth="1" />
            <path d="M3 52 L17 52 L15 62 L5 62 Z M63 52 L77 52 L75 62 L65 62 Z" />
          </g>
        )}
      </g>

      {/* Tay */}
      <g className="walker-arm-a">
        <rect x="38" y="29" width="4.5" height="28" rx="2.2" fill="currentColor" />
      </g>
      {kind !== "ganh" && (
        <g className="walker-arm-b">
          <rect x="38" y="29" width="4.5" height="28" rx="2.2" fill="currentColor" />
        </g>
      )}

      {/* Chân */}
      <g className="walker-leg-a">
        <rect x="37.5" y="64" width="5.5" height="40" rx="2.6" fill="currentColor" />
      </g>
      <g className="walker-leg-b">
        <rect x="37.5" y="64" width="5.5" height="40" rx="2.6" fill="currentColor" />
      </g>
    </svg>
  );
}

interface Walker {
  id: number;
  kind: WalkerKind;
  dir: 1 | -1;
  duration: number;
  scale: number;
  lane: number;
}

/* ------------------------------------------------------------------ */
/* Lớp hiệu ứng không gian                                              */
/* ------------------------------------------------------------------ */
interface SceneAmbienceProps {
  provinceId: string | null;
  isNight: boolean;
  weather: WeatherMode;
  lowSpecMode: boolean;
  /** Khoảng cách chân người đi so với mép dưới (px) – tránh thanh chọn tỉnh */
  groundOffset?: number;
}

export function SceneAmbience({
  provinceId,
  isNight,
  weather,
  lowSpecMode,
  groundOffset = 118,
}: SceneAmbienceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [walkers, setWalkers] = useState<Walker[]>([]);
  const walkerSeq = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const disabled = weather === "off" || lowSpecMode || reducedMotion;
  const resolved: Resolved =
    weather === "auto" ? (provinceId && AUTO_WEATHER[provinceId]) || "sun" : weather === "rain" ? "rain" : "sun";

  const kinds = useMemo(() => walkerKindsFor(provinceId), [provinceId]);

  /* ---------------- Người đi qua: sinh ngẫu nhiên mỗi 7–14 giây ---------------- */
  useEffect(() => {
    setWalkers([]);
    if (disabled) return;
    let timer: ReturnType<typeof setTimeout>;
    const spawn = () => {
      if (!document.hidden) {
        walkerSeq.current += 1;
        const w: Walker = {
          id: walkerSeq.current,
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          dir: Math.random() < 0.5 ? 1 : -1,
          duration: 20 + Math.random() * 10,
          scale: 0.75 + Math.random() * 0.4,
          lane: Math.random() * 14,
        };
        setWalkers((prev) => [...prev.slice(-2), w]);
      }
      timer = setTimeout(spawn, 7000 + Math.random() * 7000);
    };
    timer = setTimeout(spawn, 1500);
    return () => clearTimeout(timer);
  }, [disabled, kinds]);

  /* ---------------- Canvas: mưa / bụi nắng / đom đóm ---------------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || disabled) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = window.innerWidth < 640;
    const mode: "rain" | "dust" | "firefly" =
      resolved === "rain" ? "rain" : isNight ? "firefly" : "dust";
    const count = mode === "rain" ? (isMobile ? 90 : 170) : mode === "firefly" ? 38 : 34;

    const parts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 10 + Math.random() * 14,
      speed: mode === "rain" ? 9 + Math.random() * 7 : 0.15 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.4,
      r: mode === "firefly" ? 1.2 + Math.random() * 1.8 : 0.8 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.5,
    }));

    let raf = 0;
    let last = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, w, h);

      if (mode === "rain") {
        ctx.strokeStyle = "rgba(200, 220, 240, 0.38)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (const p of parts) {
          p.y += p.speed * dt;
          p.x -= p.speed * 0.22 * dt;
          if (p.y > h) {
            p.y = -p.len;
            p.x = Math.random() * (w + 120);
          }
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.len * 0.22, p.y - p.len);
        }
        ctx.stroke();
      } else {
        for (const p of parts) {
          p.phase += 0.02 * dt;
          p.y -= p.speed * dt;
          p.x += (p.vx + Math.sin(p.phase) * 0.3) * dt;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          const a = p.alpha * (mode === "firefly" ? 0.5 + 0.5 * Math.sin(p.phase * 2.2) : 1);
          ctx.beginPath();
          if (mode === "firefly") {
            ctx.shadowColor = "rgba(214, 255, 140, 0.9)";
            ctx.shadowBlur = 10;
            ctx.fillStyle = `rgba(222, 255, 150, ${a})`;
          } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = `rgba(255, 230, 170, ${a * 0.7})`;
          }
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [disabled, resolved, isNight]);

  if (disabled) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {/* Nắng: vệt nắng chéo + ánh ấm */}
      {resolved === "sun" && !isNight && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(255,214,140,0.22),transparent_55%)]" />
          <div className="sun-ray absolute -right-[10%] -top-[20%] h-[140%] w-[18%] rotate-[28deg]" />
          <div className="sun-ray absolute right-[14%] -top-[20%] h-[140%] w-[9%] rotate-[28deg]" style={{ animationDelay: "-4s" }} />
          <div className="sun-ray absolute right-[30%] -top-[20%] h-[140%] w-[5%] rotate-[28deg]" style={{ animationDelay: "-8s" }} />
        </>
      )}

      {/* Mưa: trời tối lại + sương mờ */}
      {resolved === "rain" && (
        <>
          <div className="absolute inset-0 bg-slate-900/30" />
          <div className="rain-mist absolute inset-x-0 bottom-0 h-1/2" />
        </>
      )}

      {/* Mây trôi chậm */}
      {!isNight && (
        <>
          <div className={`cloud-drift absolute top-[9%] h-24 w-[42vw] ${resolved === "rain" ? "opacity-50" : "opacity-25"}`} style={{ animationDuration: "95s" }} />
          <div className={`cloud-drift absolute top-[20%] h-16 w-[30vw] ${resolved === "rain" ? "opacity-40" : "opacity-20"}`} style={{ animationDuration: "130s", animationDelay: "-60s" }} />
        </>
      )}

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Người đi qua */}
      {walkers.map((wk) => (
        <div
          key={wk.id}
          className={`walker absolute ${isNight ? "text-black/80" : "text-[#120d09]/75"}`}
          style={{
            bottom: groundOffset + wk.lane,
            height: 92 * wk.scale,
            width: 58 * wk.scale,
            animationName: wk.dir === 1 ? "walk-ltr" : "walk-rtl",
            animationDuration: `${wk.duration}s`,
          }}
          onAnimationEnd={() => setWalkers((prev) => prev.filter((x) => x.id !== wk.id))}
        >
          <div className="h-full w-full" style={{ transform: wk.dir === 1 ? undefined : "scaleX(-1)" }}>
            <WalkerSilhouette kind={wk.kind} />
          </div>
        </div>
      ))}
    </div>
  );
}

