"use client";

import { useEffect, useState } from "react";

import { useHeritage } from "@/context/HeritageContext";
import { OVERVIEW_HERO_IMAGE, PROVINCE_LANDMARK_IMAGES, getProvinceImage } from "@/lib/landmark-images";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import { SceneAmbience, type WeatherMode } from "@/components/scene/SceneAmbience";
import { RitualCorner } from "@/components/interactive/RitualCorner";
import { Check, Compass, MapPin, PanelLeftClose, PanelLeftOpen, PlayCircle, Volume2 } from "lucide-react";


interface Panorama360ViewerProps {
  isOverviewMode: boolean;
  setIsOverviewMode: (val: boolean) => void;
  isNight: boolean;
  weather: WeatherMode;
}

// Vị trí ghim 11 tỉnh/thành tĩnh, cân đối trên ảnh Toàn cảnh Miền Trung & Tây Nguyên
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
const ARTIFACT_SLOTS_WITH_CARD = [
  { x: 44, y: 28 }, { x: 68, y: 26 }, { x: 56, y: 41 },
  { x: 82, y: 39 }, { x: 42, y: 56 }, { x: 65, y: 57 }, { x: 84, y: 61 },
];
const ARTIFACT_SLOTS_FULL = [
  { x: 24, y: 29 }, { x: 52, y: 26 }, { x: 78, y: 30 },
  { x: 36, y: 45 }, { x: 66, y: 46 }, { x: 26, y: 61 },
  { x: 55, y: 62 }, { x: 82, y: 60 },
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

  const [showInfoCard, setShowInfoCard] = useState<boolean>(true);
  const [showExploreTip, setShowExploreTip] = useState<boolean>(false);
  const [groundOffset, setGroundOffset] = useState<number>(118);
  const slots = showInfoCard ? ARTIFACT_SLOTS_WITH_CARD : ARTIFACT_SLOTS_FULL;

  // Chân người đi qua luôn nằm ngay trên thanh chọn địa phương
  useEffect(() => {
    const update = () => setGroundOffset(window.innerWidth < 640 ? 108 : 146);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);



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
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-slate-950"
    >
      {/* ====================================================================
          1. ẢNH ĐỊA DANH TĨNH TOÀN MÀN HÌNH (SIÊU NHẸ, KHÔNG CHUYỂN ĐỘNG NỀN)
          ==================================================================== */}
      <div className="absolute inset-0">
        <img
          key={currentHeroImage}
          src={currentHeroImage}
          alt={currentCaption}
          decoding="async"
          className={`scene-fade w-full h-full object-cover ${
            isNight ? "brightness-50" : "brightness-95"
          }`}
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/75 pointer-events-none" />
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
          3. HỆ THỐNG GHIM TƯƠNG TÁC TĨNH, ĐƠN GIẢN, HIỆN ĐẠI (0% GPU ANIMATION)
          ==================================================================== */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {isOverviewMode
          ? /* CHẾ ĐỘ TOÀN CẢNH: 11 Ghim Tỉnh / Thành phố */
            provinces.map((prov) => {
              const pos = OVERVIEW_PIN_POSITIONS[prov.id] || { x: 50, y: 50 };
              return (
                <div
                  key={prov.id}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectProvince(prov.id, true);
                    setIsOverviewMode(false);
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex flex-col items-center"
                >
                  <div className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-slate-900/95 hover:bg-slate-800 border border-white/25 group-hover:border-amber-400 shadow-lg transition-colors">
                    <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5 stroke-[2.2]" />
                    </div>
                    <span className="text-white font-semibold text-xs whitespace-nowrap">
                      {prov.name}
                    </span>
                    {prov.isPilot && (
                      <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full">
                        Mẫu
                      </span>
                    )}
                  </div>
                  <div className="w-px h-2 bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-white" />
                </div>
              );
            })
          : /* CHẾ ĐỘ ĐỊA PHƯƠNG: 6–7 Ghim Hiện vật tĩnh, gọn nhẹ */
            activeProvince.objects.map((obj, idx) => {
              const slot = slots[idx % slots.length];
              const isDiscovered = discoveredArtifacts.includes(obj.id);
              return (
                <div
                  key={obj.id}
                  style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    openArtifactModal(obj, activeProvince);
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex flex-col items-center hover:z-30"
                >
                  <div
                    className={`flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full border shadow-lg transition-colors ${
                      isDiscovered
                        ? "bg-slate-900/95 border-emerald-400/70 hover:border-emerald-300"
                        : "bg-slate-900/95 border-white/25 hover:border-amber-400 hover:bg-slate-800"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        isDiscovered
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-amber-400 text-slate-950"
                      }`}
                    >
                      <ModernCategoryIcon
                        visualType={obj.visualType}
                        category={obj.category}
                        className="w-3.5 h-3.5 stroke-[2.2]"
                      />
                    </div>

                    <span className="text-white font-semibold text-xs whitespace-nowrap">
                      {obj.name}
                    </span>
                    <PlayCircle className="h-3.5 w-3.5 shrink-0 text-amber-200" aria-label="Mở video minh họa hoặc tư liệu" />

                    {isDiscovered && (
                      <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                    )}
                  </div>

                  <div
                    className={`w-px h-2.5 ${
                      isDiscovered ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                  <span
                    className={`w-2.5 h-2.5 rounded-full border border-white ${
                      isDiscovered ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                </div>
              );
            })}

      </div>

      {/* ====================================================================
          4. THẺ THÔNG TIN ĐỊA PHƯƠNG & NHIỆM VỤ (GỌN NHẸ, KHÔNG DÙNG BLUR NẶNG)
          ==================================================================== */}
      {!isOverviewMode && (
        <div className="fixed left-3 top-28 z-30 w-[min(350px,calc(100vw-1.5rem))] sm:left-5 sm:top-28 sm:w-[min(370px,calc(100vw-2.5rem))]">
          {showInfoCard ? (
            <div className="max-h-[calc(100vh-18rem)] space-y-3 overflow-y-auto rounded-[22px] border border-white/15 bg-[#101923]/90 p-3.5 text-white shadow-[0_18px_55px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:max-h-[calc(100vh-20rem)] sm:space-y-3.5 sm:p-4 xl:max-h-[calc(100vh-23rem)]">
              {/* Top Meta & Collapse Button */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex max-w-[calc(100%-2.25rem)] items-center gap-1.5 rounded-full border border-amber-200/20 bg-amber-200/[0.08] px-3 py-1.5 text-[9px] font-bold uppercase leading-snug tracking-[0.08em] text-amber-100 sm:text-[10px]">
                  <MapPin className="w-3 h-3 stroke-[2.2]" />
                  {activeProvince.subRegion}
                </span>

                <button
                  onClick={() => setShowInfoCard(false)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:border-amber-200/30 hover:bg-amber-200/10 hover:text-amber-100"
                  title="Thu gọn thẻ thông tin"
                >
                  <PanelLeftClose className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Title & Progress */}
              <div>
                <h2 className="mt-3 border-b border-white/[0.08] pb-3">
                  {activeProvince.order}. {activeProvince.name} –{" "}
                  <span className="font-display text-xl font-bold leading-tight tracking-tight text-white sm:text-[1.4rem]">
                    {activeProvince.spaceTitle.replace("Không gian ", "")}
                  </span>
                </h2>

                <div className="mt-3 space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <div className="mb-1.5 flex items-center justify-between text-[10px]">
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
              <p className="text-xs leading-relaxed text-slate-300 line-clamp-3 sm:line-clamp-4">
                {activeProvince.summary}
              </p>

              {showExploreTip && (
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <div className="mb-2 flex items-center gap-2 text-amber-200">
                    <Compass className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em]">Gợi ý khám phá</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">{activeProvince.questHint}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeProvince.coreValues.map((value) => <span key={value} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-slate-300">{value}</span>)}
                  </div>
                </div>
              )}


              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setShowExploreTip((show) => !show)}
                  aria-expanded={showExploreTip}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08]"
                >
                  <Compass className="h-4 w-4 text-amber-200" />
                  {showExploreTip ? "Ẩn gợi ý" : "Gợi ý khám phá"}
                </button>
                <button
                  onClick={() => playSoundWithSubtitle(
                    activeProvince.objects[0]?.soundPreset || "gong-xodang",
                    activeProvince.objects[0]?.soundSubtitle || `Âm thanh không gian: ${activeProvince.spaceTitle}`,
                    activeProvince.name
                  )}
                  className="flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-200"
                >
                  <Volume2 className="h-4 w-4" /> Nghe thuyết minh
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowInfoCard(true)}
              title="Hiện thẻ thông tin địa phương"
              aria-label="Hiện thẻ thông tin địa phương"
              className="fixed left-3 top-28 z-30 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition hover:border-amber-200/40 hover:text-amber-100 sm:left-5"
            >
              <PanelLeftOpen className="w-4 h-4 text-amber-400" />
              <span>Hiện thẻ {activeProvince.name}</span>
            </button>
          )}
        </div>
      )}

      {/* 5. GÓC TRẢI NGHIỆM: gõ chiêng, đánh trống, dâng hương (chỉ khi đang xem một địa phương) */}
      {!isOverviewMode && <RitualCorner />}

    </div>
  );
}
