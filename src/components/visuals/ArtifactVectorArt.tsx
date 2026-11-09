"use client";

import React from "react";
import { VisualType } from "@/types/heritage";

interface ArtifactVectorArtProps {
  visualType: VisualType | string;
  size?: number;
  className?: string;
}

export function ArtifactVectorArt({
  visualType,
  size = 160,
  className = "",
}: ArtifactVectorArtProps) {
  const renderArtwork = () => {
    switch (visualType) {
      case "gong-set":
        return (
          <>
            <path
              d="M35 165 L52 42 M165 165 L148 42 M38 48 L162 48"
              stroke="#a67821"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="78"
              y1="48"
              x2="78"
              y2="75"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <line
              x1="125"
              y1="48"
              x2="125"
              y2="82"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <circle
              cx="78"
              cy="108"
              r="36"
              fill="url(#bronzeGrad)"
              stroke="#fff3d1"
              strokeWidth="2"
            />
            <circle
              cx="78"
              cy="108"
              r="24"
              stroke="#6e4812"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle
              cx="78"
              cy="108"
              r="10"
              fill="#fff3d1"
              stroke="#6e4812"
              strokeWidth="2"
            />
            <circle
              cx="128"
              cy="114"
              r="28"
              fill="url(#bronzeGrad)"
              stroke="#fff3d1"
              strokeWidth="2"
            />
            <circle
              cx="128"
              cy="114"
              r="16"
              stroke="#6e4812"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1="92"
              y1="155"
              x2="138"
              y2="135"
              stroke="#8c5328"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="90" cy="156" r="7" fill="#c93b2b" />
          </>
        );

      case "nha-rong":
        return (
          <>
            <path
              d="M52 162 L52 130 M76 162 L76 130 M124 162 L124 130 M148 162 L148 130"
              stroke="#8c5a32"
              strokeWidth="5"
            />
            <rect
              x="42"
              y="124"
              width="116"
              height="8"
              rx="2"
              fill="#b57c4a"
              stroke="#f6d586"
              strokeWidth="1.5"
            />
            <rect
              x="52"
              y="102"
              width="96"
              height="22"
              fill="#6e4726"
              stroke="#d9a15b"
              strokeWidth="1.5"
            />
            <path
              d="M36 105 Q55 48 64 22 L100 28 L136 22 Q145 48 164 105 Z"
              fill="url(#bronzeGrad)"
              fillOpacity="0.9"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <path
              d="M45 96 L155 96 M54 74 L146 74 M60 50 L140 50"
              stroke="#6e4812"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <circle
              cx="100"
              cy="66"
              r="9"
              fill="#c93b2b"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <path
              d="M92 128 L82 168 M108 128 L118 168 M88 142 L112 142 M85 155 L115 155"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
          </>
        );

      case "nha-dai":
      case "kpan-bench":
        return (
          <>
            <path
              d="M28 152 L28 125 M55 152 L55 125 M95 152 L95 125 M135 152 L135 125 M168 152 L168 125"
              stroke="#8c5a32"
              strokeWidth="4.5"
            />
            <path d="M20 124 L180 124" stroke="#e0b252" strokeWidth="4" />
            <path
              d="M26 100 L174 100 L166 124 L34 124 Z"
              fill="#704828"
              stroke="#d9a15b"
              strokeWidth="1.5"
            />
            <path
              d="M18 102 L42 54 L158 54 L182 102 Z"
              fill="#b07d35"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <path
              d="M35 124 L22 164 M47 124 L36 164"
              stroke="#f6d586"
              strokeWidth="3"
            />
            <circle cx="40" cy="130" r="4" fill="#e65c4c" />
          </>
        );

      case "cham-tower":
        return (
          <>
            <rect
              x="46"
              y="150"
              width="108"
              height="14"
              rx="2"
              fill="#8c2d19"
              stroke="#f6d586"
              strokeWidth="1.5"
            />
            <rect
              x="56"
              y="96"
              width="88"
              height="54"
              fill="url(#crimsonGrad)"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <path
              d="M84 150 L84 114 Q100 98 116 114 L116 150 Z"
              fill="#29120e"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <rect
              x="66"
              y="68"
              width="68"
              height="28"
              fill="#b83723"
              stroke="#f6d586"
              strokeWidth="1.8"
            />
            <rect
              x="78"
              y="45"
              width="44"
              height="23"
              fill="#c9432c"
              stroke="#f6d586"
              strokeWidth="1.8"
            />
            <path d="M88 45 L100 22 L112 45 Z" fill="#f6d586" />
          </>
        );

      case "imperial-palace":
      case "village-communal-house":
        return (
          <>
            <path
              d="M26 156 L36 116 L164 116 L174 156 Z"
              fill="#7a5c43"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <path
              d="M86 156 L86 130 Q100 118 114 130 L114 156 Z"
              fill="#1a120e"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <rect
              x="52"
              y="82"
              width="96"
              height="34"
              fill="#9e2a1c"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <path
              d="M36 84 Q100 68 164 84 L148 64 L52 64 Z"
              fill="url(#bronzeGrad)"
              stroke="#fff3d1"
              strokeWidth="2"
            />
            <path
              d="M52 64 Q100 50 148 64 L132 44 L68 44 Z"
              fill="url(#bronzeGrad)"
              stroke="#fff3d1"
              strokeWidth="2"
            />
          </>
        );

      case "drum-ceremonial":
        return (
          <>
            <path
              d="M54 162 L68 88 M146 162 L132 88"
              stroke="#a67821"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <ellipse
              cx="100"
              cy="96"
              rx="44"
              ry="26"
              fill="url(#crimsonGrad)"
              stroke="#f6d586"
              strokeWidth="3"
            />
            <circle
              cx="100"
              cy="96"
              r="32"
              fill="#f5e6c8"
              stroke="#a67821"
              strokeWidth="2.5"
            />
            <circle cx="100" cy="96" r="12" fill="#c93b2b" />
            <circle
              cx="100"
              cy="96"
              r="22"
              stroke="#c93b2b"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          </>
        );

      case "wine-jar":
        return (
          <>
            <path
              d="M76 58 L124 58 L116 74 Q146 98 132 142 L120 162 L80 162 L68 142 Q54 98 84 74 Z"
              fill="url(#crimsonGrad)"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <path
              d="M68 106 Q100 116 132 106"
              stroke="#f6d586"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M95 62 Q70 28 38 38 M105 62 Q130 28 162 38"
              stroke="#e0b252"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </>
        );

      case "rice-sheaf":
        return (
          <>
            <path
              d="M100 165 Q96 110 62 52 M100 165 Q100 100 100 38 M100 165 Q104 110 138 52"
              stroke="#e0b252"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <ellipse
              cx="68"
              cy="62"
              rx="7"
              ry="12"
              transform="rotate(-25 68 62)"
              fill="#f6d586"
            />
            <ellipse
              cx="82"
              cy="82"
              rx="7"
              ry="12"
              transform="rotate(-20 82 82)"
              fill="#f6d586"
            />
            <ellipse cx="100" cy="48" rx="7" ry="13" fill="#f6d586" />
            <ellipse cx="100" cy="74" rx="7" ry="13" fill="#f6d586" />
            <ellipse
              cx="132"
              cy="62"
              rx="7"
              ry="12"
              transform="rotate(25 132 62)"
              fill="#f6d586"
            />
            <ellipse
              cx="118"
              cy="82"
              rx="7"
              ry="12"
              transform="rotate(20 118 82)"
              fill="#f6d586"
            />
            <path
              d="M84 136 L116 136"
              stroke="#c93b2b"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </>
        );

      case "baichoi-cards":
        return (
          <>
            <g transform="rotate(-12 82 105)">
              <rect
                x="52"
                y="44"
                width="56"
                height="118"
                rx="6"
                fill="#f5e6c8"
                stroke="#c93b2b"
                strokeWidth="3"
              />
              <rect
                x="58"
                y="52"
                width="44"
                height="72"
                fill="#c93b2b"
                rx="3"
              />
              <circle cx="80" cy="88" r="14" fill="#f6d586" />
            </g>
            <g transform="rotate(10 120 105)">
              <rect
                x="92"
                y="44"
                width="56"
                height="118"
                rx="6"
                fill="#f5e6c8"
                stroke="#2d8a74"
                strokeWidth="3"
              />
              <rect
                x="98"
                y="52"
                width="44"
                height="72"
                fill="#1e293b"
                rx="3"
              />
              <path d="M108 98 L120 72 L132 98 Z" fill="#f6d586" />
            </g>
          </>
        );

      case "zither-instrument":
      case "flute-bamboo":
        return (
          <>
            <path
              d="M26 122 L174 78 L168 104 L32 142 Z"
              fill="#704222"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <line
              x1="34"
              y1="124"
              x2="170"
              y2="84"
              stroke="#fff3d1"
              strokeWidth="1.5"
            />
            <line
              x1="34"
              y1="130"
              x2="170"
              y2="90"
              stroke="#fff3d1"
              strokeWidth="1.5"
            />
            <line
              x1="34"
              y1="136"
              x2="170"
              y2="96"
              stroke="#fff3d1"
              strokeWidth="1.5"
            />
            <path
              d="M72 118 L76 108 L80 118 M106 108 L110 98 L114 108 M138 98 L142 88 L146 98"
              stroke="#f6d586"
              strokeWidth="2.2"
            />
          </>
        );

      case "brocade-costume":
      case "imperial-robe":
      case "conical-hat":
        return (
          <>
            <path
              d="M68 46 L132 46 L162 82 L144 98 L130 78 L130 160 L70 160 L70 78 L56 98 L38 82 Z"
              fill="#1c2230"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <rect x="70" y="112" width="60" height="14" fill="#c93b2b" />
            <path
              d="M72 119 L82 113 L92 119 L102 113 L112 119 L122 113 L128 119"
              stroke="#f6d586"
              strokeWidth="2"
            />
            <line
              x1="100"
              y1="46"
              x2="100"
              y2="160"
              stroke="#e0b252"
              strokeWidth="3"
            />
          </>
        );

      case "stone-stele":
        return (
          <>
            <ellipse
              cx="100"
              cy="154"
              rx="48"
              ry="14"
              fill="#6b655e"
              stroke="#e0b252"
              strokeWidth="2"
            />
            <path
              d="M68 150 L68 58 Q100 32 132 58 L132 150 Z"
              fill="#4a453f"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <line
              x1="82"
              y1="76"
              x2="118"
              y2="76"
              stroke="#f6d586"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <line
              x1="82"
              y1="94"
              x2="118"
              y2="94"
              stroke="#f6d586"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <line
              x1="82"
              y1="112"
              x2="118"
              y2="112"
              stroke="#f6d586"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </>
        );

      default:
        return (
          <>
            <polygon
              points="100,32 156,74 136,152 64,152 44,74"
              fill="rgba(224,178,82,0.18)"
              stroke="#f6d586"
              strokeWidth="2.5"
            />
            <circle
              cx="100"
              cy="98"
              r="34"
              fill="url(#bronzeGrad)"
              stroke="#fff3d1"
              strokeWidth="2"
            />
            <circle
              cx="100"
              cy="98"
              r="14"
              fill="#c93b2b"
              stroke="#f6d586"
              strokeWidth="2"
            />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6d586" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#e0b252" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bronzeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6d586" />
          <stop offset="50%" stopColor="#c9933b" />
          <stop offset="100%" stopColor="#6e4812" />
        </linearGradient>
        <linearGradient id="crimsonGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e65c4c" />
          <stop offset="100%" stopColor="#8c1d12" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="105" r="78" fill="url(#goldGlow)" />
      {renderArtwork()}
    </svg>
  );
}
