"use client";

import React, { useId } from "react";
import { BadgeArtKey, BadgeTier } from "@/types/heritage";

interface HeritageBadgeEmblemProps {
  artKey?: BadgeArtKey;
  tier?: BadgeTier;
  unlocked: boolean;
  size?: "sm" | "md" | "lg";
}

const TIER_PALETTES: Record<
  BadgeTier,
  {
    outerFrom: string;
    outerTo: string;
    innerFrom: string;
    innerTo: string;
    ring: string;
    accent: string;
    glow: string;
  }
> = {
  bronze: {
    outerFrom: "#fbbf24",
    outerTo: "#b45309",
    innerFrom: "#3b2313",
    innerTo: "#1c120b",
    ring: "#fde68a",
    accent: "#fcd34d",
    glow: "rgba(245, 158, 11, 0.35)",
  },
  jade: {
    outerFrom: "#34d399",
    outerTo: "#047857",
    innerFrom: "#0b2e26",
    innerTo: "#071a16",
    ring: "#a7f3d0",
    accent: "#6ee7b7",
    glow: "rgba(16, 185, 129, 0.35)",
  },
  crimson: {
    outerFrom: "#fb7185",
    outerTo: "#be123c",
    innerFrom: "#3b101d",
    innerTo: "#1e0810",
    ring: "#fecdd3",
    accent: "#fda4af",
    glow: "rgba(244, 63, 94, 0.35)",
  },
  royal: {
    outerFrom: "#fde047",
    outerTo: "#d97706",
    innerFrom: "#2e1a47",
    innerTo: "#140b24",
    ring: "#fef08a",
    accent: "#fde047",
    glow: "rgba(250, 204, 21, 0.45)",
  },
};

export function HeritageBadgeEmblem({
  artKey = "xodang-rice",
  tier = "bronze",
  unlocked,
  size = "md",
}: HeritageBadgeEmblemProps) {
  const uid = useId().replace(/:/g, "");
  const palette = TIER_PALETTES[tier] || TIER_PALETTES.bronze;

  const sizeClass =
    size === "sm"
      ? "w-12 h-12"
      : size === "lg"
      ? "w-20 h-20"
      : "w-16 h-16 sm:w-[72px] sm:h-[72px]";

  const outerGradId = `bgo-${uid}`;
  const innerGradId = `bgi-${uid}`;
  const symbolGradId = `bgs-${uid}`;

  const strokeColor = unlocked ? palette.ring : "#64748b";
  const fillAccent = unlocked ? `url(#${symbolGradId})` : "#475569";
  const subStroke = unlocked ? palette.accent : "#64748b";

  return (
    <div
      className={`relative mx-auto select-none flex items-center justify-center transition-transform duration-300 ${sizeClass}`}
      style={{
        filter: unlocked ? `drop-shadow(0 6px 16px ${palette.glow})` : "none",
      }}
    >
      <svg
        viewBox="0 0 80 80"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={outerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor={unlocked ? palette.outerFrom : "#475569"}
            />
            <stop
              offset="100%"
              stopColor={unlocked ? palette.outerTo : "#1e293b"}
            />
          </linearGradient>
          <radialGradient id={innerGradId} cx="35%" cy="30%" r="75%">
            <stop
              offset="0%"
              stopColor={unlocked ? palette.innerFrom : "#1e293b"}
            />
            <stop
              offset="100%"
              stopColor={unlocked ? palette.innerTo : "#0f172a"}
            />
          </radialGradient>
          <linearGradient id={symbolGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.ring} />
            <stop offset="100%" stopColor={palette.outerFrom} />
          </linearGradient>
        </defs>

        {/* KHUNG HUY HIỆU ĐA DẠNG THEO CẤP BẬC (4 HÌNH DÁNG KHÁC NHAU) */}
        {tier === "bronze" && (
          <>
            {/* Khung Bát Giác Trống Đồng Đông Sơn */}
            <polygon
              points="40,4 65,15 76,40 65,65 40,76 15,65 4,40 15,15"
              fill={`url(#${outerGradId})`}
              stroke={strokeColor}
              strokeWidth="1.8"
            />
            <polygon
              points="40,10 61,19 70,40 61,61 40,70 19,61 10,40 19,19"
              fill={`url(#${innerGradId})`}
              stroke={strokeColor}
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <circle
              cx="40"
              cy="40"
              r="25"
              fill="none"
              stroke={strokeColor}
              strokeOpacity="0.3"
              strokeDasharray="2 3"
              strokeWidth="1.2"
            />
          </>
        )}

        {tier === "jade" && (
          <>
            {/* Khung Khiên Ngọc Bích Nghệ Thuật */}
            <path
              d="M40 4 L70 15 V41 C70 59 57 71 40 77 C23 71 10 59 10 41 V15 Z"
              fill={`url(#${outerGradId})`}
              stroke={strokeColor}
              strokeWidth="1.8"
            />
            <path
              d="M40 10 L64 19 V40 C64 55 53 65 40 71 C27 65 16 55 16 40 V19 Z"
              fill={`url(#${innerGradId})`}
              stroke={strokeColor}
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
          </>
        )}

        {tier === "crimson" && (
          <>
            {/* Khung Ấn Chương 8 Cánh Chu Sa */}
            <path
              d="M40 3 L50 11 L63 11 L69 23 L77 33 L72 46 L74 59 L62 65 L55 76 L40 73 L25 76 L18 65 L6 59 L8 46 L3 33 L11 23 L17 11 L30 11 Z"
              fill={`url(#${outerGradId})`}
              stroke={strokeColor}
              strokeWidth="1.6"
            />
            <circle
              cx="40"
              cy="40"
              r="27"
              fill={`url(#${innerGradId})`}
              stroke={strokeColor}
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
          </>
        )}

        {tier === "royal" && (
          <>
            {/* Khung Hoàng Kim Tinh Hoa 12 Đỉnh Hào Quang */}
            <polygon
              points="40,2 49,9 60,6 64,17 75,21 72,32 78,42 70,51 71,62 60,65 55,75 44,72 35,77 27,69 16,70 15,58 6,51 11,40 6,29 15,22 16,10 27,11 35,4"
              fill={`url(#${outerGradId})`}
              stroke={strokeColor}
              strokeWidth="1.8"
            />
            <circle
              cx="40"
              cy="40"
              r="28"
              fill={`url(#${innerGradId})`}
              stroke={strokeColor}
              strokeWidth="1.6"
            />
            <circle
              cx="40"
              cy="40"
              r="24"
              fill="none"
              stroke={strokeColor}
              strokeOpacity="0.45"
              strokeDasharray="3 2"
              strokeWidth="1"
            />
          </>
        )}

        {/* BIỂU TƯỢNG VĂN HÓA BÊN TRONG (16 HỌA TIẾT RIÊNG BIỆT, KHÔNG LỖI FONT) */}
        {artKey === "first-step" && (
          <g stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <circle cx="40" cy="40" r="16" strokeOpacity="0.5" />
            <polygon
              points="40,21 45,35 59,40 45,45 40,59 35,45 21,40 35,35"
              fill={fillAccent}
              stroke={strokeColor}
              strokeWidth="1.4"
            />
            <circle cx="40" cy="40" r="3.2" fill="#0f172a" />
          </g>
        )}

        {artKey === "xodang-rice" && (
          <g stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Mái Nhà Rông vươn cao + Bông lúa mới */}
            <path d="M26 52 L40 20 L54 52 Z" fill={fillAccent} />
            <line x1="40" y1="20" x2="40" y2="52" stroke="#0f172a" strokeWidth="1.4" />
            <path d="M22 52 H58" strokeWidth="2.2" />
            <path d="M23 45 C20 38 22 30 27 25" fill="none" stroke={subStroke} strokeWidth="2" />
            <path d="M57 45 C60 38 58 30 53 25" fill="none" stroke={subStroke} strokeWidth="2" />
            <circle cx="25" cy="27" r="2" fill={fillAccent} />
            <circle cx="55" cy="27" r="2" fill={fillAccent} />
          </g>
        )}

        {artKey === "lotus-gong" && (
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {/* Hoa Sen Chùa Ông Núi & Cồng Chiêng Tây Nguyên (Thay thế hoàn toàn icon 🪷 lỗi ô vuông) */}
            <circle cx="40" cy="36" r="13" fill="none" stroke={subStroke} strokeWidth="2" />
            <circle cx="40" cy="36" r="5" fill={fillAccent} />
            <path
              d="M40 42 C35 46 32 52 34 57 C38 56 40 53 40 53 C40 53 42 56 46 57 C48 52 45 46 40 42 Z"
              fill={fillAccent}
            />
            <path
              d="M33 56 C27 55 23 51 23 46 C28 46 32 49 34 54"
              fill="none"
              stroke={subStroke}
              strokeWidth="1.8"
            />
            <path
              d="M47 56 C53 55 57 51 57 46 C52 46 48 49 46 54"
              fill="none"
              stroke={subStroke}
              strokeWidth="1.8"
            />
          </g>
        )}

        {artKey === "imperial-gate" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Cổng Ngọ Môn & Bia Đá Lam Kinh */}
            <path d="M22 34 Q40 22 58 34 Z" fill={fillAccent} />
            <rect x="26" y="34" width="28" height="7" fill="none" />
            <path d="M21 41 H59 V55 H45 V46 C45 43.5 35 43.5 35 46 V55 H21 Z" fill={fillAccent} />
          </g>
        )}

        {artKey === "sea-tower" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Tháp Bà Ponagar & Sóng biển Cầu ngư */}
            <path d="M33 48 V33 L36 26 L40 21 L44 26 L47 33 V48 Z" fill={fillAccent} />
            <rect x="37.5" y="38" width="5" height="10" fill="#0f172a" stroke="none" />
            <path d="M22 53 Q30 48 38 53 T54 53" fill="none" stroke={subStroke} strokeWidth="2.2" />
            <path d="M25 58 Q33 54 41 58 T57 58" fill="none" stroke={subStroke} strokeWidth="1.8" />
          </g>
        )}

        {artKey === "baichoi-card" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Thẻ Bài Chòi Tre */}
            <rect x="25" y="23" width="19" height="31" rx="3" transform="rotate(-10 34 38)" fill="none" stroke={subStroke} />
            <rect x="34" y="22" width="20" height="32" rx="3" transform="rotate(8 44 38)" fill={fillAccent} />
            <circle cx="44" cy="34" r="3.5" fill="#0f172a" stroke="none" />
            <path d="M39 44 H49" stroke="#0f172a" strokeWidth="2" />
          </g>
        )}

        {artKey === "baichoi-crown" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Cờ Hội & Thẻ Bài Trạng Nguyên Bài Chòi */}
            <path d="M25 54 L28 31 L36 39 L40 24 L44 39 L52 31 L55 54 Z" fill={fillAccent} />
            <line x1="24" y1="58" x2="56" y2="58" strokeWidth="2.2" />
            <circle cx="40" cy="22" r="2.3" fill={fillAccent} />
          </g>
        )}

        {artKey === "vigiam-boat" && (
          <g stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Thuyền Đò Đưa Sông Lam & Khúc hát Ví Giặm */}
            <path d="M21 46 Q40 58 59 46 L53 53 H27 Z" fill={fillAccent} />
            <path d="M39 24 V45 M39 25 L51 35 L39 40" fill="none" stroke={subStroke} />
            <circle cx="28" cy="30" r="2.2" fill={fillAccent} />
            <path d="M30 30 V22 L35 24" fill="none" />
          </g>
        )}

        {artKey === "sound-wave" && (
          <g stroke={strokeColor} strokeWidth="2.4" strokeLinecap="round">
            {/* Sóng Thanh Âm Nhạc Cụ Dân Tộc */}
            <line x1="23" y1="40" x2="23" y2="40" />
            <line x1="29" y1="33" x2="29" y2="47" stroke={subStroke} />
            <line x1="35" y1="25" x2="35" y2="55" />
            <line x1="41" y1="21" x2="41" y2="59" stroke={subStroke} />
            <line x1="47" y1="28" x2="47" y2="52" />
            <line x1="53" y1="34" x2="53" y2="46" stroke={subStroke} />
            <line x1="58" y1="39" x2="58" y2="41" />
          </g>
        )}

        {artKey === "royal-music" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Đàn Tỳ Bà / Biên Khánh Nhã Nhạc Cung Đình */}
            <path
              d="M40 20 L44 25 V33 C49 36 51 43 48 50 C46 55 34 55 32 50 C29 43 31 36 36 33 V25 Z"
              fill={fillAccent}
            />
            <line x1="39" y1="26" x2="39" y2="50" stroke="#0f172a" strokeWidth="1.2" />
            <line x1="41.5" y1="26" x2="41.5" y2="50" stroke="#0f172a" strokeWidth="1.2" />
          </g>
        )}

        {artKey === "sequence-scroll" && (
          <g stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Cuốn Thư Quy Trình & Dòng Thời Gian */}
            <rect x="26" y="23" width="28" height="34" rx="3" fill={fillAccent} />
            <line x1="32" y1="31" x2="48" y2="31" stroke="#0f172a" strokeWidth="2" />
            <line x1="32" y1="39" x2="48" y2="39" stroke="#0f172a" strokeWidth="2" />
            <line x1="32" y1="47" x2="43" y2="47" stroke="#0f172a" strokeWidth="2" />
          </g>
        )}

        {artKey === "scholar-star" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Sao Khuê Học Giả Di Sản */}
            <polygon
              points="40,20 45,32 58,33 48,42 51,55 40,48 29,55 32,42 22,33 35,32"
              fill={fillAccent}
            />
            <circle cx="40" cy="39" r="4" fill="#0f172a" stroke="none" />
          </g>
        )}

        {artKey === "craft-loom" && (
          <g stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Khung Dệt Thổ Cẩm & Hoa Văn Thủ Công */}
            <rect x="24" y="25" width="32" height="30" rx="2" fill="none" />
            <line x1="31" y1="25" x2="31" y2="55" strokeOpacity="0.7" />
            <line x1="40" y1="25" x2="40" y2="55" strokeOpacity="0.7" />
            <line x1="49" y1="25" x2="49" y2="55" strokeOpacity="0.7" />
            <polygon points="40,31 50,40 40,49 30,40" fill={fillAccent} />
          </g>
        )}

        {artKey === "compass-11" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Bản Đồ Hành Trình 11 Vùng Đất */}
            <circle cx="40" cy="40" r="17" fill="none" stroke={subStroke} />
            <path d="M36 25 C43 29 45 35 42 41 C39 46 42 51 46 55" fill="none" strokeWidth="2.5" />
            <circle cx="37" cy="27" r="2.5" fill={fillAccent} />
            <circle cx="43" cy="39" r="2.5" fill={fillAccent} />
            <circle cx="45" cy="53" r="2.5" fill={fillAccent} />
          </g>
        )}

        {artKey === "ambassador-crown" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Vương Miện Đại Sứ Hồn Việt 3D */}
            <path d="M22 51 L25 30 L34 39 L40 23 L46 39 L55 30 L58 51 Z" fill={fillAccent} />
            <rect x="23" y="51" width="34" height="5" rx="1.5" fill={fillAccent} />
            <circle cx="40" cy="21" r="2.5" fill={fillAccent} />
            <circle cx="25" cy="28" r="2" fill={fillAccent} />
            <circle cx="55" cy="28" r="2" fill={fillAccent} />
          </g>
        )}

        {artKey === "dragon-seal" && (
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Bảo Ấn Mặt Trời Lạc Việt Tối Cao */}
            <circle cx="40" cy="40" r="9" fill={fillAccent} />
            {Array.from({ length: 8 }).map((_, idx) => {
              const angle = (idx * 45 * Math.PI) / 180;
              const x1 = 40 + Math.cos(angle) * 11;
              const y1 = 40 + Math.sin(angle) * 11;
              const x2 = 40 + Math.cos(angle) * 20;
              const y2 = 40 + Math.sin(angle) * 20;
              return (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={subStroke}
                  strokeWidth="2.1"
                />
              );
            })}
            <circle cx="40" cy="40" r="3.5" fill="#0f172a" stroke="none" />
          </g>
        )}
      </svg>

      {/* Dấu khóa nhỏ gọn ở góc phải dưới nếu chưa mở */}
      {!unlocked && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-slate-900 border border-slate-600 flex items-center justify-center text-[10px] text-slate-300 shadow"
          title="Chưa mở khóa"
        >
          🔒
        </span>
      )}
    </div>
  );
}

