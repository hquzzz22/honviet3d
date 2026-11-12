"use client";

import { useEffect, useState } from "react";

import { useHeritage } from "@/context/HeritageContext";
import { OVERVIEW_HERO_IMAGE, PROVINCE_LANDMARK_IMAGES, getProvinceImage } from "@/lib/landmark-images";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import { SceneAmbience, type WeatherMode } from "@/components/scene/SceneAmbience";
import { RitualCorner } from "@/components/interactive/RitualCorner";
import { resolveArtifactInteraction } from "@/lib/default-interactions";
import { getHeritageVideoSource } from "@/lib/heritage-video";
import { ambientMusic } from "@/lib/ambient-music";
import {
  BookOpen,
  Check,
  Compass,
  Hand,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  PlayCircle,
  Volume2,
  X,
} from "lucide-react";

interface Panorama360ViewerProps {
  isOverviewMode: boolean;
  setIsOverviewMode: (val: boolean) => void;
  isNight: boolean;
  weather: WeatherMode;
}

// Vị trí ghim 11 tỉnh/thành trên màn hình ngang (máy tính / máy tính bảng)
const OVERVIEW_PIN_POSITIONS: Record<string, { x: number; y: number }> = {
  "thanh-hoa": { x: 17, y: 30 },
  "nghe-an": { x: 27, y: 42 },
  "ha-tinh": { x: 21, y: 56 },
  "quang-tri": { x: 37, y: 51 },
  "thanh-pho-hue": { x: 48, y: 36 },
  "da-nang": { x: 54, y: 55 },
  "quang-ngai": { x: 65, y: 44 },
  "gia-lai": { x: 61, y: 27 },
  "dak-lak": { x: 75, y: 33 },
  "khanh-hoa": { x: 79, y: 57 },
  "lam-dong": { x: 87, y: 42 },
};

// Vị trí ghim 11 tỉnh/thành bố cục dọc cho màn hình điện thoại (< 640px) – không chồng lấn, không tràn mép
const MOBILE_OVERVIEW_PIN_POSITIONS: Record<string, { x: number; y: number }> = {
  "thanh-hoa": { x: 27, y: 18 },
  "nghe-an": { x: 72, y: 21 },
  "ha-tinh": { x: 27, y: 28 },
  "quang-tri": { x: 72, y: 31 },
  "thanh-pho-hue": { x: 27, y: 38 },
  "da-nang": { x: 73, y: 41 },
  "gia-lai": { x: 27, y: 48 },
  "quang-ngai": { x: 72, y: 51 },
  "dak-lak": { x: 27, y: 58 },
  "khanh-hoa": { x: 72, y: 60 },
  "lam-dong": { x: 50, y: 68 },
};

export const ARTIFACT_SLOTS_WITH_CARD = [
  { x: 44, y: 28 },
  { x: 68, y: 26 },
  { x: 56, y: 41 },
  { x: 82, y: 39 },
  { x: 42, y: 56 },
  { x: 65, y: 57 },
  { x: 84, y: 61 },
  { x: 54, y: 21 },
  { x: 84, y: 23 },
  { x: 44, y: 43 },
  { x: 71, y: 48 },
  { x: 54, y: 67 },
];

const ARTIFACT_SLOTS_FULL = [
  { x: 24, y: 29 },
  { x: 52, y: 26 },
  { x: 78, y: 30 },
  { x: 36, y: 45 },
  { x: 66, y: 46 },
  { x: 26, y: 61 },
  { x: 55, y: 62 },
  { x: 82, y: 60 },
  { x: 38, y: 22 },
  { x: 65, y: 22 },
  { x: 50, y: 40 },
  { x: 40, y: 68 },
];

// Ghim hiện vật bố cục 2 cột so le thoáng đãng trên màn hình dọc di động (< 640px)
const MOBILE_ARTIFACT_SLOTS = [
  { x: 27, y: 21 },
  { x: 73, y: 24 },
  { x: 27, y: 33 },
  { x: 73, y: 36 },
  { x: 27, y: 45 },
  { x: 73, y: 48 },
  { x: 28, y: 57 },
  { x: 72, y: 60 },
  { x: 28, y: 68 },
  { x: 72, y: 70 },
  { x: 50, y: 28 },
  { x: 50, y: 53 },
];

export function Panorama360Viewer({
  isOverviewMode,
  setIsOverviewMode,
  isNight,
  weather,
}: Panorama360ViewerProps) {
  const {
    provinces,
    activeProvince,
    selectProvince,
    discoveredArtifacts,
    openArtifactModal,
    playSoundWithSubtitle,
    lowSpecMode,
  } = useHeritage();

  // Mặc định ẩn thẻ thông tin & góc trải nghiệm trên di động để màn hình thoáng sạch; chỉ mở sẵn trên màn hình lớn
  const [showInfoCard, setShowInfoCard] = useState<boolean>(false);
  const [ritualOpen, setRitualOpen] = useState<boolean>(false);
  const [showExploreTip, setShowExploreTip] = useState<boolean>(false);
  const [overviewVideoOpen, setOverviewVideoOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [groundOffset, setGroundOffset] = useState<number>(72);
  const provinceVideoSource = getHeritageVideoSource(activeProvince.overviewVideoUrl);

  useEffect(() => {
    setOverviewVideoOpen(false);
  }, [activeProvince.id]);

  useEffect(() => {
    if (!overviewVideoOpen) return;
    ambientMusic.holdDuck();
    return () => ambientMusic.releaseDuck();
  }, [overviewVideoOpen]);

  useEffect(() => {
    const w = window.innerWidth;
    setShowInfoCard(w >= 1024);
    setRitualOpen(w >= 1280);

    const updateViewport = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      // Chân người đi qua luôn nằm ngay trên thanh chọn địa phương
      setGroundOffset(mobile ? 72 : 146);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Trên điện thoại, khi chuyển sang tỉnh khác thì tự đóng bảng đang mở để nhìn trọn không gian mới
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setShowInfoCard(false);
      setRitualOpen(false);
    }
  }, [activeProvince.id]);

  const slots = isMobile
    ? MOBILE_ARTIFACT_SLOTS
    : showInfoCard
    ? ARTIFACT_SLOTS_WITH_CARD
    : ARTIFACT_SLOTS_FULL;

  const currentHeroImage = isOverviewMode
    ? OVERVIEW_HERO_IMAGE
    : getProvinceImage(activeProvince.id, activeProvince.heroImage);

  const currentCaption = isOverviewMode
    ? "Toàn cảnh Không gian Văn hóa Miền Trung & Tây Nguyên (11 Địa phương)"
    : PROVINCE_LANDMARK_IMAGES[activeProvince.id]?.caption ||
      activeProvince.spaceTitle;

  const discoveredInProvinceCount = activeProvince.objects.filter((o) =>
    discoveredArtifacts.includes(o.id)
  ).length;

  return (
    <div className="relative h-dvh-safe w-full overflow-hidden select-none bg-slate-950">
      {/* ====================================================================
          1. ẢNH ĐỊA DANH TĨNH TOÀN MÀN HÌNH (SIÊU NHẸ, KHÔNG CHUYỂN ĐỘNG NỀN)
          ==================================================================== */}
      <div className="absolute inset-0">
        <img
          key={currentHeroImage}
          src={currentHeroImage}
          alt={currentCaption}
          decoding="async"
          className={`scene-fade h-full w-full object-cover ${
            isNight ? "brightness-50" : "brightness-95"
          }`}
          draggable={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/75" />
      </div>

      {/* 2. HIỆU ỨNG KHÔNG GIAN: nắng, mưa, mây, đom đóm & người đi qua (tự tắt ở chế độ máy yếu) */}
      <SceneAmbience
        provinceId={isOverviewMode ? null : activeProvince.id}
        isNight={isNight}
        weather={weather}
        lowSpecMode={lowSpecMode}
        groundOffset={groundOffset}
      />

      {/* ====================================================================
          3. HỆ THỐNG GHIM TƯƠNG TÁC TĨNH, ĐƠN GIẢN, KHÔNG ĐÈ NHAU TRÊN DI ĐỘNG
          ==================================================================== */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {isOverviewMode
          ? /* CHẾ ĐỘ TOÀN CẢNH: 11 Ghim Tỉnh / Thành phố */
            provinces.map((prov) => {
              const pos = isMobile
                ? MOBILE_OVERVIEW_PIN_POSITIONS[prov.id] || { x: 50, y: 50 }
                : OVERVIEW_PIN_POSITIONS[prov.id] || { x: 50, y: 50 };
              const shortName =
                prov.id === "thanh-pho-hue" ? "TP. Huế" : prov.name;

              return (
                <div
                  key={prov.id}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectProvince(prov.id, true);
                    setIsOverviewMode(false);
                  }}
                  className="group pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center"
                >
                  <div className="flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-900/95 py-0.5 pl-1 pr-2.5 shadow-lg transition-colors hover:bg-slate-800 group-hover:border-amber-400 sm:gap-2 sm:py-1 sm:pl-1.5 sm:pr-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[10px] font-extrabold text-slate-950 sm:h-6 sm:w-6">
                      <span className="sm:hidden">{prov.order}</span>
                      <MapPin className="hidden h-3.5 w-3.5 stroke-[2.2] sm:block" />
                    </div>
                    <span className="whitespace-nowrap text-[11px] font-semibold text-white sm:text-xs">
                      <span className="sm:hidden">{shortName}</span>
                      <span className="hidden sm:inline">{prov.name}</span>
                    </span>
                    {prov.isPilot && (
                      <span className="hidden rounded-full border border-amber-400/40 bg-amber-400/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300 sm:inline-block">
                        Mẫu
                      </span>
                    )}
                  </div>
                  <div className="hidden h-2 w-px bg-amber-400/80 sm:block" />
                  <span className="hidden h-2.5 w-2.5 rounded-full border border-white bg-amber-400 sm:block" />
                </div>
              );
            })
          : /* CHẾ ĐỘ ĐỊA PHƯƠNG: Ghim Hiện vật (ưu tiên tọa độ customPin do Admin chấm trên ảnh) */
            activeProvince.objects.map((obj, idx) => {
              const baseSlot = slots[idx % slots.length];
              const wrapCycle = Math.floor(idx / slots.length);
              const fallbackSlot = {
                x: Math.min(88, baseSlot.x + wrapCycle * 5),
                y: Math.min(72, baseSlot.y + wrapCycle * 4),
              };
              const slot =
                !isMobile &&
                obj.customPin &&
                typeof obj.customPin.x === "number" &&
                typeof obj.customPin.y === "number"
                  ? {
                      x: Math.min(92, Math.max(8, obj.customPin.x)),
                      y: Math.min(76, Math.max(15, obj.customPin.y)),
                    }
                  : fallbackSlot;
              const isDiscovered = discoveredArtifacts.includes(obj.id);
              const compactName = obj.name.replace(/\s*\([^)]*\)\s*/g, "").trim();

              return (
                <div
                  key={obj.id}
                  style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    openArtifactModal(obj, activeProvince);
                  }}
                  className="group pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center hover:z-30"
                >
                  <div
                    className={`flex items-center gap-1.5 rounded-full border py-1 pl-1 pr-2.5 shadow-lg transition-colors sm:gap-2 sm:py-1.5 sm:pl-1.5 sm:pr-3.5 ${
                      isDiscovered
                        ? "border-emerald-400/70 bg-slate-900/95 hover:border-emerald-300"
                        : "border-white/25 bg-slate-900/95 hover:border-amber-400 hover:bg-slate-800"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full sm:h-7 sm:w-7 ${
                        isDiscovered
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-amber-400 text-slate-950"
                      }`}
                    >
                      <ModernCategoryIcon
                        visualType={obj.visualType}
                        category={obj.category}
                        className="h-3 w-3 stroke-[2.2] sm:h-3.5 sm:w-3.5"
                      />
                    </div>

                    <span className="max-w-[114px] truncate text-[11px] font-semibold text-white sm:max-w-none sm:text-xs">
                      <span className="sm:hidden">{compactName || obj.name}</span>
                      <span className="hidden sm:inline">{obj.name}</span>
                    </span>

                    {resolveArtifactInteraction(obj) ? (
                      <Hand
                        className="hidden h-3.5 w-3.5 shrink-0 text-amber-300 sm:block"
                        aria-label="Hiện vật có tương tác trực tiếp"
                      />
                    ) : (
                      <PlayCircle
                        className="hidden h-3.5 w-3.5 shrink-0 text-amber-200 sm:block"
                        aria-label="Mở video minh họa hoặc tư liệu"
                      />
                    )}

                    {isDiscovered && (
                      <Check className="h-3 w-3 shrink-0 stroke-[2.5] text-emerald-400 sm:h-3.5 sm:w-3.5" />
                    )}
                  </div>

                  <div
                    className={`h-1.5 w-px sm:h-2.5 ${
                      isDiscovered ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-full border border-white sm:h-2.5 sm:w-2.5 ${
                      isDiscovered ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                </div>
              );
            })}
      </div>

      {/* ====================================================================
          4. CẶP NÚT GỌN TRÊN DI ĐỘNG: "THÔNG TIN" & "TRẢI NGHIỆM" (MẶC ĐỊNH ẨN BẢNG)
          ==================================================================== */}
      {!isOverviewMode && (
        <div className="fixed bottom-[74px] left-3 z-30 flex items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={() => {
              setShowInfoCard((prev) => {
                const next = !prev;
                if (next) setRitualOpen(false);
                return next;
              });
            }}
            aria-expanded={showInfoCard}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-semibold shadow-xl backdrop-blur-xl transition ${
              showInfoCard
                ? "border-amber-300 bg-amber-300 text-slate-950"
                : "border-white/20 bg-slate-950/90 text-white"
            }`}
          >
            <BookOpen className={`h-3.5 w-3.5 ${showInfoCard ? "text-slate-950" : "text-amber-300"}`} />
            <span>Thông tin</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[9px] font-bold ${
                showInfoCard ? "bg-slate-950/15 text-slate-950" : "bg-amber-300/15 text-amber-200"
              }`}
            >
              {discoveredInProvinceCount}/{activeProvince.objects.length}
            </span>
          </button>

          {(activeProvince.objects || []).some((o) =>
            Boolean(resolveArtifactInteraction(o))
          ) && (
            <button
              type="button"
              onClick={() => {
                setRitualOpen((prev) => {
                  const next = !prev;
                  if (next) setShowInfoCard(false);
                  return next;
                });
              }}
              aria-expanded={ritualOpen}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-semibold shadow-xl backdrop-blur-xl transition ${
                ritualOpen
                  ? "border-amber-300 bg-amber-300 text-slate-950"
                  : "border-amber-200/30 bg-slate-950/90 text-white"
              }`}
            >
              <Hand className={`h-3.5 w-3.5 ${ritualOpen ? "text-slate-950" : "text-amber-300"}`} />
              <span>Trải nghiệm</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[9px] font-bold ${
                  ritualOpen ? "bg-slate-950/15 text-slate-950" : "bg-amber-300/15 text-amber-200"
                }`}
              >
                {
                  (activeProvince.objects || []).filter((o) =>
                    Boolean(resolveArtifactInteraction(o))
                  ).length
                }
              </span>
            </button>
          )}

          {provinceVideoSource && (
            <button
              type="button"
              onClick={() => {
                setShowInfoCard(false);
                setRitualOpen(false);
                setOverviewVideoOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-300/40 bg-slate-950/90 px-2.5 py-2 text-[11px] font-semibold text-emerald-200 shadow-xl backdrop-blur-xl transition active:scale-95"
            >
              <PlayCircle className="h-3.5 w-3.5 text-emerald-300" />
              <span>Video</span>
            </button>
          )}
        </div>
      )}

      {/* ====================================================================
          5. THẺ THÔNG TIN ĐỊA PHƯƠNG & NHIỆM VỤ
          ==================================================================== */}
      {!isOverviewMode && (
        <>
          {/* Lớp mờ đóng nhanh khi mở thẻ thông tin trên di động */}
          {showInfoCard && (
            <div
              onClick={() => setShowInfoCard(false)}
              aria-hidden="true"
              className="fixed inset-0 z-30 bg-black/50 sm:hidden"
            />
          )}

          {showInfoCard ? (
            <div className="chat-pop fixed inset-x-3 bottom-[118px] z-40 max-h-[calc(100dvh-11rem)] space-y-3 overflow-y-auto rounded-[22px] border border-white/15 bg-[#101923]/95 p-3.5 text-white shadow-[0_18px_55px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:inset-x-auto sm:bottom-auto sm:left-5 sm:top-24 sm:z-30 sm:max-h-[calc(100vh-16.5rem)] sm:w-[min(370px,calc(100vw-2.5rem))] sm:space-y-3 sm:p-4 lg:top-24">
              {/* Top Meta & Collapse Button */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex max-w-[calc(100%-2.25rem)] items-center gap-1.5 rounded-full border border-amber-200/20 bg-amber-200/[0.08] px-3 py-1 text-[9px] font-bold uppercase leading-snug tracking-[0.08em] text-amber-100 sm:py-1.5 sm:text-[10px]">
                  <MapPin className="h-3 w-3 shrink-0 stroke-[2.2]" />
                  <span className="truncate">{activeProvince.subRegion}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setShowInfoCard(false)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:border-amber-200/30 hover:bg-amber-200/10 hover:text-amber-100"
                  title="Đóng thẻ thông tin"
                  aria-label="Đóng thẻ thông tin"
                >
                  <X className="h-4 w-4 sm:hidden" />
                  <PanelLeftClose className="hidden h-3.5 w-3.5 sm:block" />
                </button>
              </div>

              {/* Title & Progress */}
              <div>
                <h2 className="mt-2 border-b border-white/[0.08] pb-2.5 text-sm text-amber-200 sm:mt-3 sm:pb-3">
                  {activeProvince.order}. {activeProvince.name} –{" "}
                  <span className="font-display text-lg font-bold leading-tight tracking-tight text-white sm:text-[1.35rem]">
                    {activeProvince.spaceTitle.replace("Không gian ", "")}
                  </span>
                </h2>

                <div className="mt-2.5 space-y-1.5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 sm:mt-3 sm:space-y-2 sm:p-3">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Tiến độ khám phá</span>
                    <span className="font-semibold text-amber-200">
                      {discoveredInProvinceCount}/{activeProvince.objects.length} hiện vật
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{
                        width: `${Math.max(
                          8,
                          (discoveredInProvinceCount /
                            Math.max(1, activeProvince.objects.length)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="line-clamp-3 text-xs leading-relaxed text-slate-300 sm:line-clamp-4">
                {activeProvince.summary}
              </p>

              {/* Danh sách chọn nhanh hiện vật trên di động */}
              <div className="space-y-1.5 sm:hidden">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
                  Chạm nhanh hiện vật
                </p>
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
                  {activeProvince.objects.map((obj) => {
                    const done = discoveredArtifacts.includes(obj.id);
                    return (
                      <button
                        key={obj.id}
                        type="button"
                        onClick={() => {
                          setShowInfoCard(false);
                          openArtifactModal(obj, activeProvince);
                        }}
                        className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                          done
                            ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-100"
                            : "border-white/15 bg-white/[0.05] text-slate-200"
                        }`}
                      >
                        {done ? "✓ " : ""}
                        {obj.name.replace(/\s*\([^)]*\)\s*/g, "").trim() || obj.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {showExploreTip && (
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <div className="mb-2 flex items-center gap-2 text-amber-200">
                    <Compass className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em]">Gợi ý khám phá</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">{activeProvince.questHint}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeProvince.coreValues.map((value) => (
                      <span key={value} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-slate-300">
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {provinceVideoSource && (
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined" && window.innerWidth < 640) {
                      setShowInfoCard(false);
                    }
                    setOverviewVideoOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <PlayCircle className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span className="truncate">Xem Video Tổng Quát Không Gian</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShowExploreTip((show) => !show)}
                  aria-expanded={showExploreTip}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08]"
                >
                  <Compass className="h-4 w-4 shrink-0 text-amber-200" />
                  <span className="truncate">{showExploreTip ? "Ẩn gợi ý" : "Gợi ý"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playSoundWithSubtitle(
                      activeProvince.objects[0]?.soundPreset || "gong-xodang",
                      activeProvince.objects[0]?.soundSubtitle || `Âm thanh không gian: ${activeProvince.spaceTitle}`,
                      activeProvince.name
                    )
                  }
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-300 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-200"
                >
                  <Volume2 className="h-4 w-4 shrink-0" />
                  <span className="truncate">Thuyết minh</span>
                </button>
              </div>
            </div>
          ) : (
            /* Nút mở lại thẻ & nút xem nhanh Video tổng quát trên máy tính bảng / máy tính (>= 640px) */
            <div className="fixed left-5 top-24 z-30 hidden items-center gap-2 sm:flex lg:top-28">
              <button
                type="button"
                onClick={() => setShowInfoCard(true)}
                title="Hiện thẻ thông tin địa phương"
                aria-label="Hiện thẻ thông tin địa phương"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition hover:border-amber-200/40 hover:text-amber-100"
              >
                <PanelLeftOpen className="h-4 w-4 text-amber-400" />
                <span>Hiện thẻ {activeProvince.name}</span>
              </button>
              {provinceVideoSource && (
                <button
                  type="button"
                  onClick={() => setOverviewVideoOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-950/85 px-3.5 py-2.5 text-xs font-bold text-emerald-200 shadow-xl backdrop-blur-xl transition hover:bg-emerald-500/25"
                >
                  <PlayCircle className="h-4 w-4 text-emerald-300" />
                  <span>Xem Video Tổng Quát</span>
                </button>
              )}
            </div>
          )}
        </>
      )}

      {/* 6. GÓC TRẢI NGHIỆM: gõ chiêng, đánh trống, dâng hương (mặc định thu gọn trên điện thoại) */}
      {!isOverviewMode && (
        <RitualCorner
          open={ritualOpen}
          onOpenChange={(val) => {
            setRitualOpen(val);
            if (val && typeof window !== "undefined" && window.innerWidth < 640) {
              setShowInfoCard(false);
            }
          }}
          hideMobileTrigger
        />
      )}

      {/* 7. CỬA SỔ VIDEO TỔNG QUÁT ĐỊA PHƯƠNG / LỄ HỘI */}
      {overviewVideoOpen && provinceVideoSource && (
        <div
          onClick={() => setOverviewVideoOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="chat-pop w-full max-w-4xl overflow-hidden rounded-2xl border border-amber-300/35 bg-[#0e151f] shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Video tư liệu tổng quát • {activeProvince.name}
                </p>
                <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                  {activeProvince.spaceTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOverviewVideoOpen(false)}
                aria-label="Đóng video tổng quát"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {provinceVideoSource.kind === "youtube" ? (
                <iframe
                  src={provinceVideoSource.src}
                  title={`Video tổng quát ${activeProvince.name}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  src={provinceVideoSource.src}
                  poster={
                    activeProvince.overviewPosterUrl ||
                    getProvinceImage(activeProvince.id, activeProvince.heroImage)
                  }
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                >
                  Trình duyệt của bạn không hỗ trợ phát video.
                </video>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
