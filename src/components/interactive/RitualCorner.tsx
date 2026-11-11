"use client";

import React, { useEffect, useRef, useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { ChevronDown, Hand, Sparkles } from "lucide-react";

type RitualKind = "gong" | "drum" | "incense" | "clapper";

interface RitualItem {
  kind: RitualKind;
  label: string;
  hint: string;
}

/** Hiện vật tương tác phù hợp với từng địa phương. */
function ritualsFor(provinceId: string): RitualItem[] {
  const gong: RitualItem = { kind: "gong", label: "Cồng chiêng", hint: "Gõ chiêng" };
  const drum: RitualItem = { kind: "drum", label: "Trống hội", hint: "Đánh trống" };
  const incense: RitualItem = { kind: "incense", label: "Dâng hương", hint: "Thắp nhang" };
  const clapper: RitualItem = { kind: "clapper", label: "Phách tre", hint: "Gõ phách" };

  switch (provinceId) {
    case "quang-ngai":
    case "gia-lai":
    case "dak-lak":
    case "lam-dong":
      return [gong];
    case "thanh-hoa":
    case "thanh-pho-hue":
    case "quang-tri":
      return [drum, incense];
    case "khanh-hoa":
      return [{ ...drum, label: "Trống Ghi-năng" }, incense];
    case "da-nang":
      return [drum, clapper];
    case "nghe-an":
    case "ha-tinh":
      return [drum];
    default:
      return [gong, drum];
  }
}

/** Lời tưởng niệm trang nghiêm khi dâng hương (Mục X – Đạo đức văn hóa). */
const INCENSE_WORDS: Record<string, string> = {
  "thanh-hoa":
    "Kính dâng nén tâm hương tưởng nhớ Anh hùng dân tộc Lê Lợi và các nghĩa sĩ khởi nghĩa Lam Sơn.",
  "thanh-pho-hue":
    "Kính dâng nén tâm hương tưởng nhớ các bậc tiền nhân đã dựng xây và gìn giữ Cố đô Huế.",
  "khanh-hoa":
    "Thành kính dâng nén tâm hương trước Thánh Mẫu Thiên Y A Na – Tháp Bà Ponagar, cầu bình an.",
  "quang-tri":
    "Kính dâng nén tâm hương tưởng nhớ tiền nhân, cầu mong biển lặng, an lành cho ngư dân Quảng Trị.",
};

/* ------------------------------ Cồng chiêng ------------------------------ */
function GongArt({ hitKey }: { hitKey: number }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
      {/* Giá treo gỗ */}
      <rect x="8" y="8" width="84" height="6" rx="3" fill="#7a4a24" />
      <rect x="12" y="12" width="5" height="84" rx="2" fill="#5c3418" />
      <rect x="83" y="12" width="5" height="84" rx="2" fill="#5c3418" />
      <g key={hitKey} className={hitKey ? "gong-swing" : ""}>
        <line x1="42" y1="14" x2="45" y2="28" stroke="#c9a46a" strokeWidth="1.4" />
        <line x1="58" y1="14" x2="55" y2="28" stroke="#c9a46a" strokeWidth="1.4" />
        <circle cx="50" cy="56" r="29" fill="url(#gongMetal)" stroke="#6b4a12" strokeWidth="2" />
        <circle cx="50" cy="56" r="22" fill="none" stroke="#8a6418" strokeWidth="1" opacity="0.7" />
        <circle cx="50" cy="56" r="9" fill="url(#gongBoss)" stroke="#6b4a12" strokeWidth="1.2" />
      </g>
      {hitKey > 0 && (
        <g key={`r-${hitKey}`}>
          <circle cx="50" cy="56" r="20" fill="none" stroke="#f6d586" strokeWidth="2" className="sound-ring" style={{ transformOrigin: "50px 56px" }} />
          <circle cx="50" cy="56" r="20" fill="none" stroke="#f6d586" strokeWidth="1.2" className="sound-ring" style={{ transformOrigin: "50px 56px", animationDelay: "0.25s" }} />
        </g>
      )}
      <defs>
        <radialGradient id="gongMetal" cx="40%" cy="38%">
          <stop offset="0%" stopColor="#fbe3a0" />
          <stop offset="55%" stopColor="#d1a043" />
          <stop offset="100%" stopColor="#8a5f18" />
        </radialGradient>
        <radialGradient id="gongBoss" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#fff2c4" />
          <stop offset="100%" stopColor="#b5832a" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* --------------------------------- Trống --------------------------------- */
function DrumArt({ hitKey }: { hitKey: number }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
      {/* Chân trống */}
      <path d="M24 92 L34 64 M76 92 L66 64 M30 84 L70 84" stroke="#5c3418" strokeWidth="4" strokeLinecap="round" />
      <g key={hitKey} className={hitKey ? "drum-bounce" : ""}>
        <path d="M20 40 Q18 58 22 72 L78 72 Q82 58 80 40 Z" fill="url(#drumBody)" stroke="#5a1a10" strokeWidth="1.5" />
        <path d="M22 50 L78 50 M21 62 L79 62" stroke="#e0b252" strokeWidth="1.2" opacity="0.8" />
        <ellipse cx="50" cy="40" rx="30" ry="8" fill="url(#drumHead)" stroke="#5a1a10" strokeWidth="1.5" />
        <ellipse cx="50" cy="40" rx="11" ry="3" fill="none" stroke="#a67821" strokeWidth="1" opacity="0.7" />
      </g>
      {/* Dùi trống */}
      <g key={`s-${hitKey}`} className={hitKey ? "stick-hit" : ""}>
        <line x1="86" y1="8" x2="60" y2="34" stroke="#7a4a24" strokeWidth="4" strokeLinecap="round" />
        <circle cx="59" cy="35" r="4" fill="#9b6a3a" />
      </g>
      {hitKey > 0 && (
        <ellipse key={`r-${hitKey}`} cx="50" cy="40" rx="20" ry="6" fill="none" stroke="#f6d586" strokeWidth="2" className="sound-ring" style={{ transformOrigin: "50px 40px" }} />
      )}
      <defs>
        <linearGradient id="drumBody" x1="0" x2="1">
          <stop offset="0%" stopColor="#7a1e12" />
          <stop offset="50%" stopColor="#b8342a" />
          <stop offset="100%" stopColor="#6a1810" />
        </linearGradient>
        <radialGradient id="drumHead" cx="45%" cy="40%">
          <stop offset="0%" stopColor="#f3dfb8" />
          <stop offset="100%" stopColor="#c9a46a" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ------------------------------ Bát hương ------------------------------ */
function IncenseArt({ lit }: { lit: boolean }) {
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
              <circle
                cx={x + (i - 1) * 3}
                cy="18"
                r="3"
                fill="rgba(230,230,230,0.45)"
                className="incense-smoke"
                style={{ animationDelay: `${i * 0.9 + 1.5}s`, ["--drift" as string]: `${(1 - i) * 6 - 3}px`, transformOrigin: `${x}px 18px` }}
              />
            </>
          )}
        </g>
      ))}
      {/* Bát hương */}
      <path d="M22 64 L78 64 Q76 86 50 88 Q24 86 22 64 Z" fill="url(#bowl)" stroke="#6b4a12" strokeWidth="1.5" />
      <ellipse cx="50" cy="64" rx="28" ry="5" fill="#8a6418" />
      <path d="M30 74 Q50 80 70 74" stroke="#f6d586" strokeWidth="1" fill="none" opacity="0.6" />
      <rect x="36" y="88" width="28" height="5" rx="2" fill="#5c3418" />
      <defs>
        <linearGradient id="bowl" x1="0" x2="1">
          <stop offset="0%" stopColor="#8a5f18" />
          <stop offset="50%" stopColor="#e0b252" />
          <stop offset="100%" stopColor="#8a5f18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* -------------------------------- Phách tre -------------------------------- */
function ClapperArt({ hitKey }: { hitKey: number }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
      <rect x="18" y="46" width="64" height="12" rx="5" fill="#c9a46a" stroke="#7a5a2a" strokeWidth="1.5" />
      <path d="M30 46 L30 58 M50 46 L50 58 M70 46 L70 58" stroke="#7a5a2a" strokeWidth="1" />
      <g key={hitKey} className={hitKey ? "stick-hit" : ""}>
        <rect x="40" y="16" width="44" height="7" rx="3.5" fill="#d8b77e" stroke="#7a5a2a" strokeWidth="1.2" transform="rotate(-24 62 20)" />
      </g>
      {hitKey > 0 && (
        <circle key={`r-${hitKey}`} cx="52" cy="46" r="12" fill="none" stroke="#f6d586" strokeWidth="2" className="sound-ring" style={{ transformOrigin: "52px 46px" }} />
      )}
    </svg>
  );
}

interface RitualCornerProps {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
  hideMobileTrigger?: boolean;
}

/* ------------------------------------------------------------------------- */
export function RitualCorner({
  open: controlledOpen,
  onOpenChange,
  hideMobileTrigger = false,
}: RitualCornerProps = {}) {
  const { activeProvince, playSoundWithSubtitle, lowSpecMode } = useHeritage();
  const [internalOpen, setInternalOpen] = useState(false);
  const [hits, setHits] = useState<Record<RitualKind, number>>({ gong: 0, drum: 0, incense: 0, clapper: 0 });
  const [incenseLit, setIncenseLit] = useState(false);
  const incenseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (val: boolean) => {
    if (!isControlled) setInternalOpen(val);
    onOpenChange?.(val);
  };

  // Mặc định mở sẵn trên màn hình lớn, thu gọn trên điện thoại (khi không dùng controlled state)
  useEffect(() => {
    if (!isControlled) {
      setInternalOpen(window.innerWidth >= 1280);
    }
  }, [isControlled]);

  // Đổi tỉnh thì tắt nhang và reset hoạt ảnh
  useEffect(() => {
    setIncenseLit(false);
    setHits({ gong: 0, drum: 0, incense: 0, clapper: 0 });
    if (incenseTimer.current) clearTimeout(incenseTimer.current);
  }, [activeProvince.id]);

  useEffect(() => () => {
    if (incenseTimer.current) clearTimeout(incenseTimer.current);
  }, []);

  const items = ritualsFor(activeProvince.id);

  const interact = (kind: RitualKind) => {
    setHits((h) => ({ ...h, [kind]: h[kind] + 1 }));
    switch (kind) {
      case "gong":
        playSoundWithSubtitle("gong-strike", "");
        break;
      case "drum":
        playSoundWithSubtitle("drum-hit", "");
        break;
      case "clapper":
        playSoundWithSubtitle("clapper-hit", "");
        break;
      case "incense": {
        if (incenseLit) return;
        setIncenseLit(true);
        playSoundWithSubtitle(
          "temple-bell",
          INCENSE_WORDS[activeProvince.id] ||
            `Kính dâng nén tâm hương tưởng nhớ tiền nhân vùng đất ${activeProvince.name}.`,
          `${activeProvince.name} – Dâng hương tưởng niệm`
        );
        incenseTimer.current = setTimeout(() => setIncenseLit(false), 20000);
        break;
      }
    }
  };

  if (items.length === 0) return null;

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-30 bg-black/50 sm:hidden"
        />
      )}

      <div
        className={
          open
            ? "fixed inset-x-3 bottom-[118px] z-40 mx-auto max-w-[320px] sm:inset-x-auto sm:bottom-[146px] sm:left-5 sm:z-30 sm:mx-0 sm:max-w-none xl:bottom-5"
            : `fixed bottom-[74px] left-3 z-30 sm:bottom-[146px] sm:left-5 xl:bottom-5 ${
                hideMobileTrigger ? "hidden sm:block" : ""
              }`
        }
      >
        {open ? (
          <div className="chat-pop w-full rounded-[22px] border border-amber-200/20 bg-[#101923]/95 p-3 text-white shadow-[0_18px_55px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:w-[300px]">
            <div className="mb-2 flex items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-200">
                  <Sparkles className="h-3 w-3" /> Góc trải nghiệm
                </p>
                <p className="truncate text-[11px] text-slate-400">Chạm vào hiện vật để nghe âm thanh</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Thu gọn góc trải nghiệm"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 hover:text-amber-100"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className={`grid gap-2 ${items.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {items.map((item) => {
                const isIncense = item.kind === "incense";
                const key = lowSpecMode ? 0 : hits[item.kind];
                return (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => interact(item.kind)}
                    disabled={isIncense && incenseLit}
                    className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.035] px-2 pb-2 pt-1.5 transition hover:border-amber-200/40 hover:bg-white/[0.07] disabled:cursor-default"
                    aria-label={`${item.hint}: ${item.label}`}
                  >
                    <div className={`${items.length > 1 ? "h-20 w-20" : "h-24 w-24"}`}>
                      {item.kind === "gong" && <GongArt hitKey={key} />}
                      {item.kind === "drum" && <DrumArt hitKey={key} />}
                      {item.kind === "clapper" && <ClapperArt hitKey={key} />}
                      {item.kind === "incense" && <IncenseArt lit={incenseLit} />}
                    </div>
                    <span className="text-xs font-semibold text-white">{item.label}</span>
                    <span className="text-[10px] text-amber-200/80">
                      {isIncense ? (incenseLit ? "Hương đang cháy…" : "Chạm để thắp nhang") : `Chạm để ${item.hint.toLowerCase()}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-200/30 bg-slate-950/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition hover:border-amber-200/60 hover:text-amber-100"
          >
            <Hand className="h-4 w-4 text-amber-300" />
            Góc trải nghiệm
          </button>
        )}
      </div>
    </>
  );
}

