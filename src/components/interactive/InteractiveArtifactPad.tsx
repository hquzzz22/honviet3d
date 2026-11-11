"use client";

import React from "react";
import type { InteractionGlyph, InteractionMotion } from "@/types/heritage";

interface GlyphProps {
  glyph: InteractionGlyph;
  motion: InteractionMotion;
  hitKey: number;
  lit: boolean;
  customIconUrl?: string;
}

export function InteractiveArtifactVisual({
  glyph,
  motion,
  hitKey,
  lit,
  customIconUrl,
}: GlyphProps) {
  const animClass =
    hitKey > 0
      ? motion === "strike"
        ? glyph === "gong" || glyph === "bell"
          ? "gong-swing"
          : "drum-bounce"
        : motion === "pluck"
          ? "pad-pluck"
          : motion === "shake"
            ? "pad-shake"
            : ""
      : "";

  return (
    <div className="relative h-full w-full select-none">
      {customIconUrl?.trim() ? (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <image
              href={customIconUrl.trim()}
              x="12"
              y="12"
              width="76"
              height="76"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} />
        </svg>
      ) : (
        <BuiltInGlyphSvg
          glyph={glyph}
          motion={motion}
          hitKey={hitKey}
          lit={lit}
          animClass={animClass}
        />
      )}
    </div>
  );
}

function MotionEffects({
  motion,
  hitKey,
  lit,
  cx = 50,
  cy = 50,
}: {
  motion: InteractionMotion;
  hitKey: number;
  lit: boolean;
  cx?: number;
  cy?: number;
}) {
  return (
    <>
      {motion === "strike" && hitKey > 0 && (
        <g key={`ring-${hitKey}`}>
          <circle
            cx={cx}
            cy={cy}
            r="20"
            fill="none"
            stroke="#f6d586"
            strokeWidth="2"
            className="sound-ring"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          <circle
            cx={cx}
            cy={cy}
            r="20"
            fill="none"
            stroke="#f6d586"
            strokeWidth="1.2"
            className="sound-ring"
            style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: "0.22s" }}
          />
        </g>
      )}

      {motion === "pluck" && hitKey > 0 && (
        <g key={`note-${hitKey}`}>
          <text
            x="30"
            y="42"
            fill="#fde68a"
            fontSize="14"
            fontWeight="bold"
            className="note-float"
            style={{ ["--nx" as string]: "-10px" }}
          >
            ♪
          </text>
          <text
            x="62"
            y="38"
            fill="#fbbf24"
            fontSize="15"
            fontWeight="bold"
            className="note-float"
            style={{ ["--nx" as string]: "12px", animationDelay: "0.14s" }}
          >
            ♫
          </text>
        </g>
      )}

      {motion === "shake" && hitKey > 0 && (
        <g key={`spark-${hitKey}`}>
          <circle
            cx={cx}
            cy={cy - 12}
            r="16"
            fill="none"
            stroke="#fcd34d"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="sound-ring"
            style={{ transformOrigin: `${cx}px ${cy - 12}px` }}
          />
        </g>
      )}

      {motion === "light" && lit && (
        <g>
          <circle cx={cx} cy="24" r="3.2" fill="#ff7a2f" className="incense-ember" />
          <circle
            cx={cx - 4}
            cy="20"
            r="4"
            fill="rgba(250,235,200,0.5)"
            className="incense-smoke"
            style={{ ["--drift" as string]: "-7px", transformOrigin: `${cx}px 20px` }}
          />
          <circle
            cx={cx + 4}
            cy="20"
            r="3.2"
            fill="rgba(250,235,200,0.4)"
            className="incense-smoke"
            style={{ animationDelay: "1.3s", ["--drift" as string]: "8px", transformOrigin: `${cx}px 20px` }}
          />
        </g>
      )}
    </>
  );
}

function BuiltInGlyphSvg({
  glyph,
  motion,
  hitKey,
  lit,
  animClass,
}: {
  glyph: InteractionGlyph;
  motion: InteractionMotion;
  hitKey: number;
  lit: boolean;
  animClass: string;
}) {
  switch (glyph) {
    case "gong":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <rect x="8" y="8" width="84" height="6" rx="3" fill="#7a4a24" />
          <rect x="12" y="12" width="5" height="84" rx="2" fill="#5c3418" />
          <rect x="83" y="12" width="5" height="84" rx="2" fill="#5c3418" />
          <g key={hitKey} className={animClass}>
            <line x1="42" y1="14" x2="45" y2="28" stroke="#c9a46a" strokeWidth="1.4" />
            <line x1="58" y1="14" x2="55" y2="28" stroke="#c9a46a" strokeWidth="1.4" />
            <circle cx="50" cy="56" r="29" fill="#d1a043" stroke="#6b4a12" strokeWidth="2" />
            <circle cx="50" cy="56" r="22" fill="none" stroke="#fbe3a0" strokeWidth="1" opacity="0.55" />
            <circle cx="50" cy="56" r="9" fill="#fff0be" stroke="#6b4a12" strokeWidth="1.2" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={56} />
        </svg>
      );

    case "drum":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <path d="M24 92 L34 64 M76 92 L66 64 M30 84 L70 84" stroke="#5c3418" strokeWidth="4" strokeLinecap="round" />
          <g key={hitKey} className={animClass}>
            <path d="M20 40 Q18 58 22 72 L78 72 Q82 58 80 40 Z" fill="#a82e24" stroke="#5a1a10" strokeWidth="1.5" />
            <path d="M22 50 L78 50 M21 62 L79 62" stroke="#e0b252" strokeWidth="1.2" opacity="0.8" />
            <ellipse cx="50" cy="40" rx="30" ry="8" fill="#ebd2a4" stroke="#5a1a10" strokeWidth="1.5" />
            <ellipse cx="50" cy="40" rx="11" ry="3" fill="none" stroke="#a67821" strokeWidth="1" opacity="0.7" />
          </g>
          <g key={`s-${hitKey}`} className={hitKey ? "stick-hit" : ""}>
            <line x1="86" y1="8" x2="60" y2="34" stroke="#7a4a24" strokeWidth="4" strokeLinecap="round" />
            <circle cx="59" cy="35" r="4" fill="#9b6a3a" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={40} />
        </svg>
      );

    case "incense": {
      const sticks = [40, 50, 60];
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          {sticks.map((x, i) => (
            <g key={x}>
              <line x1={x} y1="66" x2={x + (i - 1) * 3} y2="22" stroke="#b5452e" strokeWidth="2" strokeLinecap="round" />
              {lit && (
                <>
                  <circle cx={x + (i - 1) * 3} cy="22" r="2.4" fill="#ff5a1f" className="incense-ember" />
                  <circle
                    cx={x + (i - 1) * 3}
                    cy="18"
                    r="4"
                    fill="rgba(230,230,230,0.55)"
                    className="incense-smoke"
                    style={{ animationDelay: `${i * 0.9}s`, ["--drift" as string]: `${(i - 1) * 8 + 4}px`, transformOrigin: `${x}px 18px` }}
                  />
                </>
              )}
            </g>
          ))}
          <path d="M22 64 L78 64 Q76 86 50 88 Q24 86 22 64 Z" fill="#c99738" stroke="#6b4a12" strokeWidth="1.5" />
          <ellipse cx="50" cy="64" rx="28" ry="5" fill="#8a6418" />
          <path d="M30 74 Q50 80 70 74" stroke="#f6d586" strokeWidth="1" fill="none" opacity="0.7" />
          <rect x="36" y="88" width="28" height="5" rx="2" fill="#5c3418" />
        </svg>
      );
    }

    case "zither":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <path d="M10 62 L90 54 L88 68 L12 74 Z" fill="#7a441e" stroke="#4a260e" strokeWidth="1.5" />
            <path d="M14 58 L88 50 L90 55 L12 63 Z" fill="#9c5b2b" stroke="#4a260e" strokeWidth="1.2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <line
                  x1="15"
                  y1={56 + i * 1.4}
                  x2="87"
                  y2={49 + i * 1.4}
                  stroke="#f6d586"
                  strokeWidth="0.9"
                  opacity="0.9"
                />
                <polygon
                  points={`${32 + i * 11},${55 + i * 0.8} ${35 + i * 11},${50 + i * 0.8} ${38 + i * 11},${55 + i * 0.8}`}
                  fill="#e0b252"
                />
              </g>
            ))}
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={52} />
        </svg>
      );

    case "bell":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <rect x="12" y="10" width="76" height="6" rx="3" fill="#6b3e1e" />
          <rect x="16" y="14" width="5" height="78" rx="2" fill="#4f2c14" />
          <rect x="79" y="14" width="5" height="78" rx="2" fill="#4f2c14" />
          <g key={hitKey} className={animClass}>
            <line x1="50" y1="16" x2="50" y2="26" stroke="#d4a84f" strokeWidth="2" />
            <path d="M36 28 Q50 23 64 28 L70 72 Q50 78 30 72 Z" fill="#cfa03e" stroke="#6b4a12" strokeWidth="1.8" />
            <line x1="33" y1="54" x2="67" y2="54" stroke="#fbe3a0" strokeWidth="1.2" opacity="0.7" />
            <circle cx="50" cy="54" r="4" fill="#fff0be" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={54} />
        </svg>
      );

    case "lantern":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <ellipse cx="50" cy="80" rx="34" ry="7" fill="rgba(56,189,248,0.22)" />
          <g key={hitKey} className={animClass}>
            {[
              "M50 38 Q34 52 26 72 Q40 76 50 72 Z",
              "M50 38 Q66 52 74 72 Q60 76 50 72 Z",
              "M50 32 Q38 54 38 74 Q50 78 62 74 Q62 54 50 32 Z",
            ].map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill={lit ? "#fb7185" : "#be185d"}
                stroke="#f9a8d4"
                strokeWidth="1"
                opacity="0.92"
              />
            ))}
            <ellipse cx="50" cy="75" rx="24" ry="5" fill="#15803d" />
            {lit && (
              <>
                <circle cx="50" cy="52" r="14" fill="rgba(253,224,71,0.32)" />
                <path d="M50 36 Q55 46 50 54 Q45 46 50 36 Z" fill="#fef08a" className="incense-ember" />
              </>
            )}
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={false} cx={50} cy={52} />
        </svg>
      );

    case "bonfire":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <rect x="20" y="72" width="60" height="8" rx="4" fill="#6b3e1e" transform="rotate(-10 50 76)" />
            <rect x="20" y="72" width="60" height="8" rx="4" fill="#542f15" transform="rotate(10 50 76)" />
            <path
              d="M50 18 Q70 42 64 68 Q50 76 36 68 Q30 42 50 18 Z"
              fill={lit ? "#f97316" : "#9a3412"}
              opacity={lit ? 0.95 : 0.65}
              className={lit ? "incense-ember" : ""}
            />
            <path
              d="M50 32 Q62 48 58 67 Q50 72 42 67 Q38 48 50 32 Z"
              fill={lit ? "#fde047" : "#ea580c"}
              opacity={lit ? 0.95 : 0.55}
            />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={45} />
        </svg>
      );

    case "flute":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <g transform="rotate(-24 50 54)">
              <rect x="12" y="49" width="76" height="10" rx="5" fill="#d6b370" stroke="#785323" strokeWidth="1.4" />
              <line x1="24" y1="49" x2="24" y2="59" stroke="#785323" strokeWidth="1.8" />
              <line x1="78" y1="49" x2="78" y2="59" stroke="#785323" strokeWidth="1.8" />
              {[34, 45, 55, 65].map((cx) => (
                <circle key={cx} cx={cx} cy="54" r="2.2" fill="#3b230c" />
              ))}
            </g>
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={50} />
        </svg>
      );

    case "cards":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <rect x="33" y="16" width="11" height="38" rx="2" fill="#fde68a" stroke="#92400e" strokeWidth="1.2" transform="rotate(-12 38 40)" />
            <rect x="45" y="12" width="11" height="40" rx="2" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
            <rect x="56" y="16" width="11" height="38" rx="2" fill="#fde68a" stroke="#92400e" strokeWidth="1.2" transform="rotate(12 61 40)" />
            <rect x="30" y="44" width="40" height="42" rx="6" fill="#b47b38" stroke="#5c3418" strokeWidth="1.6" />
            <line x1="30" y1="54" x2="70" y2="54" stroke="#fde68a" strokeWidth="1.4" />
            <line x1="30" y1="76" x2="70" y2="76" stroke="#fde68a" strokeWidth="1.4" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={46} />
        </svg>
      );

    case "loom":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <rect x="18" y="16" width="64" height="7" rx="3" fill="#6b3e1e" />
            <rect x="18" y="77" width="64" height="7" rx="3" fill="#6b3e1e" />
            <rect x="22" y="20" width="5" height="60" fill="#542f15" />
            <rect x="73" y="20" width="5" height="60" fill="#542f15" />
            {[32, 39, 46, 53, 60, 67].map((x) => (
              <line key={x} x1={x} y1="23" x2={x} y2="77" stroke="#e7d3a8" strokeWidth="1" />
            ))}
            <rect x="27" y="42" width="46" height="8" fill="#b91c1c" />
            <rect x="27" y="50" width="46" height="6" fill="#eab308" />
            <rect x="27" y="56" width="46" height="7" fill="#15803d" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={50} />
        </svg>
      );

    case "winejar":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g key={hitKey} className={animClass}>
            <path d="M46 40 Q32 18 18 16" stroke="#d6b370" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M54 40 Q68 18 82 16" stroke="#d6b370" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <ellipse cx="50" cy="38" rx="13" ry="4" fill="#5c2d16" stroke="#f6d586" strokeWidth="1.2" />
            <path d="M37 38 Q24 56 32 82 Q50 88 68 82 Q76 56 63 38 Z" fill="#8c3b1e" stroke="#4a1d0c" strokeWidth="1.6" />
            <path d="M31 58 Q50 64 69 58" stroke="#f6d586" strokeWidth="1.4" fill="none" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={50} cy={56} />
        </svg>
      );

    case "clapper":
    default:
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <rect x="18" y="48" width="64" height="12" rx="5" fill="#c9a46a" stroke="#7a5a2a" strokeWidth="1.5" />
          <path d="M30 48 L30 60 M50 48 L50 60 M70 48 L70 60" stroke="#7a5a2a" strokeWidth="1" />
          <g key={hitKey} className={hitKey ? "stick-hit" : ""}>
            <rect x="40" y="18" width="44" height="7" rx="3.5" fill="#d8b77e" stroke="#7a5a2a" strokeWidth="1.2" transform="rotate(-24 62 22)" />
          </g>
          <MotionEffects motion={motion} hitKey={hitKey} lit={lit} cx={52} cy={48} />
        </svg>
      );
  }
}

