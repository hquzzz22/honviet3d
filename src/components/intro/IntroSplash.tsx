"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { soundSynth } from "@/lib/audio-engine";
import { OVERVIEW_HERO_IMAGE } from "@/lib/landmark-images";
import { ArrowRight, Music2, SkipForward, VolumeX } from "lucide-react";

/* ==========================================================================
   MẶT TRỐNG ĐỒNG ĐÔNG SƠN – GHÉP TỪNG MẢNH
   Mỗi vành trống được chia thành nhiều mảnh (hình quạt). Các mảnh bay từ xa
   vào, xoay và khớp lại thành mặt trống hoàn chỉnh, sau đó trống bừng sáng.
   ========================================================================== */

const C = 200; // tâm trống trong viewBox 400x400

function polar(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
}

/** Đường viền một mảnh hình quạt giữa bán kính r1–r2, từ góc a0 đến a1 (độ). */
function sectorPath(r1: number, r2: number, a0: number, a1: number) {
  const large = a1 - a0 > 180 ? 1 : 0;
  const o0 = polar(r2, a0);
  const o1 = polar(r2, a1);
  const i1 = polar(r1, a1);
  const i0 = polar(r1, a0);
  return `M${o0.x.toFixed(2)} ${o0.y.toFixed(2)} A${r2} ${r2} 0 ${large} 1 ${o1.x.toFixed(2)} ${o1.y.toFixed(2)} L${i1.x.toFixed(2)} ${i1.y.toFixed(2)} A${r1} ${r1} 0 ${large} 0 ${i0.x.toFixed(2)} ${i0.y.toFixed(2)} Z`;
}

interface PieceStyle extends React.CSSProperties {
  "--tx": string;
  "--ty": string;
  "--rot": string;
  "--s": string;
}

/** Vị trí xuất phát của mảnh: bay vào theo hướng tâm, kèm xoay. */
function flyIn(midDeg: number, distance: number, rot: number, delay: number, scale = 1.25): PieceStyle {
  const a = ((midDeg - 90) * Math.PI) / 180;
  return {
    "--tx": `${(Math.cos(a) * distance).toFixed(1)}px`,
    "--ty": `${(Math.sin(a) * distance).toFixed(1)}px`,
    "--rot": `${rot}deg`,
    "--s": `${scale}`,
    animationDelay: `${delay}s`,
  };
}

interface Band {
  key: string;
  r1: number;
  r2: number;
  count: number;
  startDelay: number;
  step: number;
  distance: number;
  rotSign: 1 | -1;
}

const BANDS: Band[] = [
  { key: "rim", r1: 176, r2: 197, count: 8, startDelay: 0.25, step: 0.08, distance: 420, rotSign: 1 },
  { key: "birds", r1: 116, r2: 172, count: 8, startDelay: 0.95, step: 0.08, distance: 360, rotSign: -1 },
  { key: "spiral", r1: 84, r2: 112, count: 6, startDelay: 1.65, step: 0.09, distance: 300, rotSign: 1 },
  { key: "inner", r1: 62, r2: 80, count: 4, startDelay: 2.15, step: 0.1, distance: 240, rotSign: -1 },
];

/**
 * Đường nét nguyên bản họa tiết Chim Lạc Đông Sơn (mỏ dài cong có rãnh, mắt tròn,
 * mào lông rời có khuyên tròn & chùm lông đứng, thân rỗng uốn cong, đôi cánh xẻ nan,
 * đuôi xòe 4 khe và đôi chân duỗi). Định nghĩa 1 lần trong <defs> và tái sử dụng qua <use>
 * để hiển thị sắc nét tuyệt đối mà không tốn tài nguyên DOM/GPU.
 */
const LAC_BIRD_PATH =
  "M49.6 -26.5l 0.4-0.1l 0.1 0.4l-0.7 0.8l-1.8 1.7l-3.9 2.9l-8 5.2l-7.3 4.3l-4.2 2.2l-5.8 3.8l-1.2 1.2l-0.9 1.3l-2.8 6.4l-1.3 1.9l-1.5 1.6l-1.1 1l-2.7 1.7l-4.3 2l-4.1 1.2l-2.8 0.6l-9.4 0.9l-14.4 0l-5-0.4l-7.1-1l-5.5-1.1l-3.9-1.1l-0.4-0.3l-0.1-0.4l 0.3-0.5l 0.2-0.3l 0.5-0.1l 8 2l 0.8-0.2l 0-0.2l-0.7-0.3l-7.5-1.8l-0.5-0.5l 0.4-0.8l 0.7-0.1l 6.7 1.9l 1.2 0.2l 0.3-0.3l-0.6-0.3l-5.5-1.6l-2.1-0.7l-0.1-0.3l 0.3-0.7l 0.7-0.1l 7.4 2.2l 0.4 0l 0.1-0.2l-0.5-0.4l-7.2-2.3l-0.2-0.5l 0.4-0.6l 7.3 2.2l 0.5 0.1l 0.2-0.3l-0.2-0.2l-7.2-2.5l-0.3-0.3l 0.4-0.9l 0.3-0.4l 0.5-0.2l 5.3 1.9l 7.4 2.1l 6.1 1.4l 6.6 1.1l 7.6 0.7l 5.3 0l 4.3-0.4l 3.3-0.7l 2.2-0.7l 1.7-0.8l 2.2-1.3l 1.5-1.5l 1.3-1.7l 0.8-1.7l 0.7-2.3l 0.3-4.6l 0.6-2.4l 0.4-1l 1.7-1.4l 1.4-0.7l 0.8-0.1l 2.1 0l 0.9 0.3l 1.6 0l 7.4-2.5l 5.9-2.5l 4.9-2.5l 6.1-3.5zM28.4 -13.3l 0.4 0l-2.4 1.4l-4.2 2l-0.4-0.1l-0.2-0.3l 0.3-0.6zM11.2 -13.1l 0.5-0.1l 0.3 0.4l-1.4 4.6l-2.4 0.4l-2.8 0.2l-0.1-0.4l 0.7-4.3l 0.4-0.4l 0.6 0.1l 0.3 0.4l-0.3 1.5l 0.2 0.6l 0.2-1.6l 0.3-0.8l 0.4-0.3l 0.4 0l 0.3 0.5l-0.4 2.3l 0.3 0.2l 0.5-2.8l 0.8-0.5l 0.4 0.5l-0.5 2.1l 0.2 0.4zM15.5 -10.7l 1.2 0l 0.7 0.3l 0.7 0.7l 0.6 1l 0 0.8l-0.4 1.2l-0.6 0.6l-0.9 0.6l-0.8 0.1l-1-0.3l-0.8-0.6l-0.4-0.8l-0.1-2.1l 0.6-0.8zM-6.7 -10.5l 0.8-0.1l 0.6 0.4l 2.7 4.3l 0.3 1.5l 0.1 2.1l 0.7 5.9l 0.1 2.8l-0.4 0.5l-0.8-0.1l-0.3-0.4l-0.8-8.5l-0.5-3.4l-2.7-4.6l-0.1-0.2zM-9.3 -10.3l 0.8-0.1l 0.5 0.2l 2.9 4.7l 1.1 10.1l 0.1 2.1l-0.2 0.3l-3 0.4l-3.2 0l-0.4-0.2l 0-0.6l 0.2-0.2l 3.7-0.3l 0.6-0.4l-0.6-0.3l-2.3 0.2l-1.6-0.1l-0.1-0.9l 0.3-0.5l 3.5-0.2l 0.4-0.1l 0.2-0.4l-0.5-0.3l-2.2 0.2l-1.6-0.1l-0.4-0.7l 0.5-0.6l 3.7-0.2l 0.3-0.4l-0.5-0.3l-3.5 0.1l-0.3-0.4l-0.1-0.8l 0.3-0.3l 3.7-0.3l 0.3-0.5l-0.3-0.3l-3.7 0.2l-0.3-0.2l-0.1-0.6l 0.3-0.6l 3.5-0.3l 0.4-0.5l-0.8-0.5l-2.8 0.3l-0.6-0.1l-0.5-1.6l-2.3-3.9l-0.2-0.6l 0.6-0.4l 0.9 0.4l 2.3 4.1l 0.7 0.7l 0.2-0.3l 0-0.4l-2.5-4l 0.3-0.5l 1 0.2l 0.5 0.4l 2.7 4.2l 0.4 0.2l 0.1-0.5l-2.4-4zM15.4 -10l 1.4 0l 0.7 0.4l 0.5 0.7l 0.1 1.1l-0.3 0.6l-1 1l-1.4 0l-0.7-0.6l-0.5-0.7l 0-1.5l 0.5-0.6zM15.8 -9.4l 0.4-0.1l 0.5 0.2l 0.6 0.8l-0.1 1.1l-0.9 0.6l-1.1-0.5l-0.4-1.1l 0.3-0.6zM9.9 -7.5l 0.6 0.1l 0.1 1.7l-0.2 2.8l-0.5 0.6l-10.3 1.2l-0.5-0.2l-0.1-0.5l 0.3-0.2l 1-0.1l 0.3-0.3l-0.3-0.2l-0.6 0l-0.4-0.2l-0.2-0.3l 1.4-0.5l 0.2-0.3l-0.2-0.2l-1 0.1l-0.2-0.3l 0-0.2l 1.3-0.3l 0.3-0.4l-0.1-0.2l-1.3-0.2l-0.1-0.4l 0.3-0.3zM7.4 -6l 1 0l 0.6 0.3l 0.3 0.4l 0.1 0.6l-0.1 0.6l-0.9 1.1l-0.6 0.1l-0.5-0.2l-0.6-0.7l-0.2-0.6l 0-0.9zM4.6 -5.5l 0.3 0.2l 0.1 0.3l-0.1 1.8l-0.2 0.3l-0.3 0l-0.2-0.5l 0-1.6zM2.9 -5.3l 0.3 0.1l-0.1 2.2l-0.3 0.4l-0.4-0.3l 0-1.7l 0.1-0.5zM7.4 -5.3l 1-0.1l 0.4 0.2l 0.2 0.7l-0.6 0.8l-0.9 0l-0.4-0.3l-0.1-0.6zM14 -4.1l 0.4-0.1l 0.4 0.3l-0.7 3.3l-1.1 2.4l-1.7 2.4l-1.9 1.9l-2.2 1.6l-1.8 1l-2.4 1.1l-5 1.4l-5.1 0.8l-11.9 0.3l-7.7-0.3l-0.5-0.2l-0.2-0.4l 0.1-1.2l 0.4-0.7l 1.6 0l 8.4 0.9l 8 0l 5.9-0.5l 3.7-0.9l 3.2-1.1l 3.5-1.9l 3.4-3.1l 1.1-1.4l 1-1.9l 0.8-2zM-36.3 8l 0.5-0.1l 0.4 0.3l-0.3 1.7l-0.5 0.8l-0.5 0.1l-0.3-0.5l 0.1-1.2zM-34.1 8.6l 0.6-0.1l 0.3 0.4l-0.6 1.8l-0.5 0.2l-0.3-0.2l 0-0.7zM-31.9 8.7l 0.5 0l 0.3 0.6l-0.7 1.7l-0.3 0.2l-0.3-0.5l 0.1-1.4zM-29.6 9.3l 0.4-0.1l 0.3 0.4l-0.5 1.5l-0.3 0.2l-0.3-0.3l 0-1zM0.1 13.5l 0.5 0l 0.3 0.6l 1.3 8.3l-0.2 0.9l-1.5 2.8l-0.5 0.4l-0.4 0l-0.5-0.3l-0.2-0.4l 1.2-2.5l 0-1.9l-1.6-7.1l 0.3-0.4zM-4.2 14.2l 1.7-0.1l 0.4 0.4l 1.3 6.3l 0.1 2.3l-0.9 2.1l-0.6 0.5l-0.6-0.2l-0.3-0.3l 0.5-1.2l-0.1-0.5l-0.5 0.3l-0.5 1.1l-0.2 0.1l-0.7-0.4l-0.1-1l-0.3 0.1l-0.6 0.7l-0.4-0.1l-0.2-0.5l 0.2-0.8l 0.4-0.4l 2.5-0.5l 0.4-0.3l 0-0.3l-3.3 0.1l-0.7-0.3l-0.3-0.3l 0.4-0.4l 3-0.3l 0.4-0.6l-0.4-0.2l-4 0.3l-0.4-0.1l-0.4-0.7l 0.1-0.2l 0.8-0.2l 3.7-0.4l 0.3-0.4l-0.1-0.4l-5.3 0.7l-0.8-0.3l-0.3-0.6l 0.2-0.3l 5.5-0.6l 0.4-0.4l-0.1-0.2l-6.3 0.6l-0.6-0.3l-0.5-0.7l 0.1-0.2l 1.2-0.2zM-38 14.8l 1.1-0.1l 7.7 1.9l 6.4 1.2l 0.2-0.2l 0-0.2l-1.6-1.7l 0.2-0.2l 0.7-0.1l 3.7 2.6l 2 0.8l 1-0.1l 0.8-0.4l 1.8-1.8l 1-0.8l 0.4 0.2l 0.3 0.5l-1.4 1.6l-2.1 1.9l-1.3 0.6l-12.4-2.8l-7.8-2.2l-0.7-0.4zM-11.8 17.6l 0.6 0.1l 0.2 0.3l 0 0.4l-2.3 2.8l-1.3 1.1l-1.8 0.6l-1 0l-11.4-1.7l-8-1.4l-2.3-0.5l-0.4-0.3l 0.3-0.5l 0.5 0l 7.2 1.1l-0.1-0.4l-1.1-0.6l-0.1-0.4l 0.4-0.1l 6.1 2l 2.5 0.6l 6.9 0.9l 1.3-0.4l 0.8-0.5z";

function LacBird({ deg, r = 144 }: { deg: number; r?: number }) {
  const p = polar(r, deg);
  return (
    <g transform={`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${deg.toFixed(2)}) scale(-0.84 0.84) rotate(23) translate(0 1)`}>
      <use href="#lac-bird-glyph" />
    </g>
  );
}

function DrumPieces({ animate }: { animate: boolean }) {
  const pieces = useMemo(() => {
    const list: React.ReactNode[] = [];
    BANDS.forEach((band) => {
      const span = 360 / band.count;
      for (let i = 0; i < band.count; i++) {
        const a0 = i * span + 0.45;
        const a1 = (i + 1) * span - 0.45;
        const mid = (a0 + a1) / 2;
        const style = flyIn(
          mid,
          band.distance + (i % 2) * 60,
          band.rotSign * (35 + (i % 3) * 20),
          band.startDelay + i * band.step
        );

        list.push(
          <g key={`${band.key}-${i}`} className={animate ? "drum-piece" : ""} style={animate ? style : undefined}>
            <path d={sectorPath(band.r1, band.r2, a0, a1)} fill={`url(#bronze-${band.key})`} stroke="#3d2608" strokeWidth="1.2" />

            {/* Hoa văn riêng trên từng mảnh */}
            {band.key === "rim" &&
              Array.from({ length: 9 }, (_, k) => {
                const d = a0 + ((k + 0.5) * (a1 - a0)) / 9;
                const p0 = polar(179.5, d);
                const p1 = polar(193.5, d);
                return <line key={k} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#f6d586" strokeWidth="1.35" opacity="0.78" />;
              })}
            {band.key === "birds" && <LacBird deg={mid} r={144} />}
            {band.key === "spiral" &&
              (() => {
                // Vòng tròn đồng tâm nối với nhau bằng tiếp tuyến – hoa văn đặc trưng Đông Sơn
                const n = 4;
                const angles = Array.from({ length: n }, (_, k) => a0 + ((k + 0.5) * (a1 - a0)) / n);
                const pts = angles.map((d) => polar(98, d));
                return (
                  <g>
                    {angles.slice(0, -1).map((d, k) =>
                      [103.6, 92.4].map((rr) => {
                        const s = polar(rr, d);
                        const e = polar(rr, angles[k + 1]);
                        return <line key={`t${k}-${rr}`} x1={s.x} y1={s.y} x2={e.x} y2={e.y} stroke="#f6d586" strokeWidth="1" opacity="0.75" />;
                      })
                    )}
                    {pts.map((pt, k) => (
                      <g key={k}>
                        <circle cx={pt.x} cy={pt.y} r="5.6" fill="#7a5216" stroke="#f6d586" strokeWidth="1.15" />
                        <circle cx={pt.x} cy={pt.y} r="2.3" fill="none" stroke="#f6d586" strokeWidth="0.95" />
                        <circle cx={pt.x} cy={pt.y} r="0.85" fill="#f6d586" />
                      </g>
                    ))}
                  </g>
                );
              })()}
            {band.key === "inner" &&
              Array.from({ length: 9 }, (_, k) => {
                const d = a0 + ((k + 0.5) * (a1 - a0)) / 9;
                const p = polar(71, d);
                return <circle key={k} cx={p.x} cy={p.y} r="1.9" fill="#f6d586" opacity="0.85" />;
              })}
          </g>
        );
      }
    });
    return list;
  }, [animate]);

  const rays = Array.from({ length: 14 }, (_, i) => (i * 360) / 14);

  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        {BANDS.map((b, idx) => (
          <radialGradient key={b.key} id={`bronze-${b.key}`} cx={C} cy={C} r="200" gradientUnits="userSpaceOnUse" fx={C - 40} fy={C - 60}>
            <stop offset="0%" stopColor={idx % 2 === 0 ? "#d9a441" : "#c28f35"} />
            <stop offset="70%" stopColor={idx % 2 === 0 ? "#9a6a1f" : "#8a5c18"} />
            <stop offset="100%" stopColor="#5c3a0e" />
          </radialGradient>
        ))}
        <radialGradient id="drum-core" cx="45%" cy="40%">
          <stop offset="0%" stopColor="#fff4cf" />
          <stop offset="60%" stopColor="#e0b252" />
          <stop offset="100%" stopColor="#8a5c18" />
        </radialGradient>
        <linearGradient id="drum-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6d8" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="drum-clip">
          <circle cx={C} cy={C} r="197" />
        </clipPath>
        <path id="lac-bird-glyph" d={LAC_BIRD_PATH} fill="#fbe7b0" fillRule="evenodd" />
      </defs>

      {/* Nền mặt trống (hiện mờ dần khi các mảnh khớp xong) */}
      <circle cx={C} cy={C} r="197" fill="#2a1a07" className={animate ? "drum-base" : ""} />

      {pieces}

      {/* 14 cánh sao trung tâm mọc ra từ tâm, xen giữa là hoa văn lông công */}
      {rays.map((deg, i) => (
        <g key={deg} transform={`rotate(${deg} ${C} ${C})`}>
          <path
            d={`M${C} ${C - 58} L${C + 7} ${C - 14} L${C - 7} ${C - 14} Z`}
            fill="url(#drum-core)"
            className={animate ? "drum-ray" : ""}
            style={animate ? { animationDelay: `${2.45 + i * 0.04}s` } : undefined}
          />
          <g transform={`rotate(${180 / 14} ${C} ${C})`}>
            <path
              d={`M${C} ${C - 18} L${C} ${C - 50} M${C} ${C - 30} L${C - 4} ${C - 38} M${C} ${C - 30} L${C + 4} ${C - 38} M${C} ${C - 40} L${C - 3} ${C - 47} M${C} ${C - 40} L${C + 3} ${C - 47}`}
              stroke="#e0b252"
              strokeWidth="1"
              opacity="0.7"
              className={animate ? "drum-ray" : ""}
              style={animate ? { animationDelay: `${2.7 + i * 0.04}s` } : undefined}
            />
          </g>
        </g>
      ))}
      <circle
        cx={C}
        cy={C}
        r="15"
        fill="url(#drum-core)"
        stroke="#5c3a0e"
        strokeWidth="1.5"
        className={animate ? "drum-boss" : ""}
      />

      {/* Vệt sáng lướt qua mặt trống khi đã ghép xong */}
      {animate && (
        <g clipPath="url(#drum-clip)">
          <rect x="-200" y="-40" width="140" height="480" fill="url(#drum-shine)" className="drum-shine" transform="rotate(20 200 200)" />
        </g>
      )}
    </svg>
  );
}

/* ========================================================================== */

type Phase = "assemble" | "reveal" | "exit";

export function IntroSplash() {
  const { introOpen, closeIntro, lowSpecMode, audioEnabled, siteMusicAllowed } = useHeritage();
  const [phase, setPhase] = useState<Phase>("assemble");
  const [visible, setVisible] = useState(false);
  const [animateDrum, setAnimateDrum] = useState(true);

  // Mỗi lần mở màn giới thiệu: chạy lại hoạt cảnh ghép trống
  useEffect(() => {
    if (!introOpen) return;
    setVisible(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || lowSpecMode) {
      setAnimateDrum(false);
      setPhase("reveal");
      return;
    }
    setAnimateDrum(true);
    setPhase("assemble");
    const t = setTimeout(() => setPhase("reveal"), 4100);
    return () => clearTimeout(t);
  }, [introOpen, lowSpecMode]);

  // Khóa cuộn trang nền + phím Enter để vào nhanh
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const enter = (withMusic: boolean) => {
    if (phase === "exit") return;
    if (audioEnabled && (withMusic || !siteMusicAllowed)) {
      soundSynth.play("drum-hit");
      setTimeout(() => soundSynth.play("gong-strike"), 160);
    }
    // Gọi ngay trong cú bấm để trình duyệt cho phép phát nhạc (nếu Admin đang bật nhạc nền)
    closeIntro(siteMusicAllowed ? withMusic : false);
    setPhase("exit");
    setTimeout(() => setVisible(false), 1100);
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && phase === "reveal") enter(siteMusicAllowed);
      if (e.key === "Escape" && phase === "assemble") setPhase("reveal");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, phase, siteMusicAllowed]);

  if (!visible) return null;

  const revealed = phase !== "assemble";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      className={`intro-splash fixed inset-0 z-[80] overflow-hidden bg-[#070504] text-white ${phase === "exit" ? "intro-exit" : ""}`}
    >
      {/* Nền ảnh toàn cảnh – chỉ hiện khi trống đã ghép xong */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-[1600ms] ${revealed ? "opacity-100" : "opacity-0"}`}>
        <img src={OVERVIEW_HERO_IMAGE} alt="" className="h-full w-full scale-105 object-cover opacity-35 blur-[3px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,5,4,0.55)_0%,rgba(7,5,4,0.94)_72%)]" />
      </div>

      {/* Bụi vàng lơ lửng (ít hạt cho nhẹ máy) */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="intro-mote absolute rounded-full bg-amber-200"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              animationDelay: `${(i % 7) * 0.9}s`,
              animationDuration: `${7 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* MẶT TRỐNG ĐỒNG */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className={`intro-drum-stage ${revealed ? "is-revealed" : ""}`}>
          {/* Hào quang tĩnh phía sau trống (thay cho bộ lọc phát sáng tốn tài nguyên) */}
          <div className="drum-halo absolute inset-[-12%] rounded-full" />
          {/* Hào quang & sóng sáng khi ghép xong */}
          {animateDrum && (
            <>
              <div className="drum-flash absolute inset-[-30%] rounded-full" />
              <div className="drum-shock absolute inset-0 rounded-full border-2 border-amber-200/70" />
              <div className="drum-shock absolute inset-0 rounded-full border border-amber-200/50" style={{ animationDelay: "3.55s" }} />
            </>
          )}
          <div className={`h-full w-full ${revealed && !lowSpecMode ? "animate-spin-slow" : ""}`}>
            <DrumPieces animate={animateDrum} />
          </div>
        </div>
      </div>

      {/* Chữ trong lúc ghép trống */}
      {phase === "assemble" && (
        <>
          <p className="intro-assemble-caption pointer-events-none absolute inset-x-4 bottom-[12%] text-center text-[10px] font-semibold uppercase text-amber-200/80 sm:inset-x-0 sm:text-xs">
            Đánh thức hồn trống đồng
          </p>
          <button
            type="button"
            onClick={() => setPhase("reveal")}
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-xs text-stone-300 transition hover:border-amber-200/40 hover:text-amber-100 sm:bottom-5 sm:right-5 sm:px-3.5 sm:py-2"
          >
            <SkipForward className="h-3.5 w-3.5" /> Bỏ qua
          </button>
        </>
      )}

      {/* NỘI DUNG GIỚI THIỆU */}
      {revealed && (
        <div className="intro-content absolute inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center px-4 py-4 sm:px-8 sm:py-8">
            <div className="w-full max-w-3xl text-center">
              <div className="intro-line mx-auto mb-2.5 inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-black/40 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200 sm:mb-4 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.28em]">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                Dự án Khoa học Kỹ thuật
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              </div>

              <h1 id="intro-title" className="intro-line font-display uppercase" style={{ animationDelay: "0.12s" }}>
                <span className="intro-title-gold -mt-1.5 -mb-1 text-3xl font-extrabold tracking-tight sm:-mt-2 sm:-mb-1.5 sm:text-5xl md:text-[56px]">
                  Hồn Việt
                </span>
                <span className="mx-auto mt-1 block max-w-[26ch] text-balance text-xs font-bold leading-snug tracking-[0.1em] text-amber-50/90 sm:mt-2 sm:max-w-none sm:text-lg md:text-xl sm:tracking-[0.14em]">
                  Hành trình khám phá Miền&nbsp;Trung và Tây&nbsp;Nguyên
                </span>
              </h1>

              <div className="intro-line mx-auto my-3 flex items-center justify-center gap-3 sm:my-5" style={{ animationDelay: "0.3s" }}>
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/70 sm:w-24" />
                <span className="h-2 w-2 rotate-45 border border-amber-300" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/70 sm:w-24" />
              </div>

              <div
                className="intro-line mx-auto max-w-2xl space-y-2 rounded-2xl border border-amber-200/15 bg-black/50 p-3.5 text-left text-xs leading-relaxed text-stone-200 shadow-[0_20px_70px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:space-y-3 sm:rounded-3xl sm:p-6 sm:text-[15px] sm:leading-7"
                style={{ animationDelay: "0.48s" }}
              >
                <p>
                  <strong className="text-amber-200">Hồn Việt 3D</strong> là nền tảng trải nghiệm và tương tác số do{" "}
                  <strong className="text-white">Huỳnh Ngọc Duy</strong> và <strong className="text-white">Phạm Nguyễn Bảo Hân</strong>, học sinh{" "}
                  <strong className="text-amber-200">Trường THPT Kon Tum</strong>, xây dựng với mong muốn đưa những giá trị văn hóa truyền thống
                  đến gần hơn với thế hệ trẻ.
                </p>
                <p>
                  Thông qua công nghệ 3D và các hình thức khám phá trực quan, dự án mở ra hành trình tìm hiểu những lễ hội, phong tục và nét đẹp
                  văn hóa đặc sắc của miền Trung và Tây Nguyên. Qua đó, góp phần lan tỏa tình yêu di sản, nâng cao ý thức bảo tồn và phát huy bản
                  sắc văn hóa dân tộc trong thời đại số.
                </p>
              </div>

              <p
                className="intro-line mx-auto mt-3 max-w-[32ch] text-balance font-display text-sm font-semibold italic leading-snug text-amber-200 sm:mt-5 sm:max-w-none sm:text-2xl"
                style={{ animationDelay: "0.68s" }}
              >
                “Hồn Việt 3D – Chạm vào di sản, kết nối những giá trị trường&nbsp;tồn!”
              </p>

              <div className="intro-line mt-4 flex flex-col items-center gap-2 sm:mt-6 sm:gap-2.5" style={{ animationDelay: "0.85s" }}>
                <button
                  type="button"
                  autoFocus
                  onClick={() => enter(siteMusicAllowed)}
                  className="intro-cta group inline-flex items-center gap-2.5 rounded-2xl border border-amber-100/50 bg-gradient-to-r from-[#f6d586] via-[#e0b252] to-[#c8922f] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#1a120a] shadow-[0_10px_40px_rgba(224,178,82,0.35)] transition hover:brightness-110 sm:gap-3 sm:px-7 sm:py-3.5 sm:text-base"
                >
                  {siteMusicAllowed && <Music2 className="h-4 w-4 sm:h-5 sm:w-5" />}
                  Bước vào hành trình
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
                </button>
                {siteMusicAllowed && (
                  <button
                    type="button"
                    onClick={() => enter(false)}
                    className="inline-flex items-center gap-1.5 py-0.5 text-[11px] text-stone-400 underline-offset-4 transition hover:text-amber-200 hover:underline sm:text-xs"
                  >
                    <VolumeX className="h-3.5 w-3.5" /> Vào không có nhạc nền
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
