"use client";
import { useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronLeft, ChevronRight, Home, Landmark, Layers, Menu, Moon, Sun, Trophy, Volume2, VolumeX, X } from "lucide-react";
import { OVERVIEW_HERO_IMAGE, PROVINCE_LANDMARK_IMAGES } from "@/lib/landmark-images";
import { useHeritage } from "@/context/HeritageContext";

type Props = { isOverviewMode: boolean; setIsOverviewMode: (value: boolean) => void; isNight: boolean; setIsNight: React.Dispatch<React.SetStateAction<boolean>> };
const LINKS = [["/gioi-thieu", "Giới thiệu", Landmark], ["/bao-tang", "Bảo tàng", Layers], ["/nhiem-vu", "Hoạt động khám phá", Trophy], ["/ho-so-khkt", "Hồ sơ dự án", BookOpen]] as const;

export function Tour360HUD({ isOverviewMode, setIsOverviewMode, isNight, setIsNight }: Props) {
  const { provinces, activeProvince, selectProvince, audioEnabled, toggleAudio } = useHeritage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [carouselStart, setCarouselStart] = useState(0);
  const visibleProvinces = Array.from(
    { length: Math.min(5, provinces.length) },
    (_, index) => provinces[(carouselStart + index) % provinces.length]
  );
  return <>
      <div className="pointer-events-none fixed left-1/2 top-4 z-20 w-[min(76vw,680px)] -translate-x-1/2 text-center"><div className="inline-flex max-w-full flex-col items-center rounded-2xl border border-white/15 bg-slate-950/75 px-5 py-2.5 shadow-xl backdrop-blur-xl sm:px-7"><span className="text-[9px] font-bold uppercase tracking-[.24em] text-amber-200">HỒN VIỆT 3D · HÀNH TRÌNH DI SẢN</span><h1 className="mt-0.5 line-clamp-2 font-display text-lg font-bold leading-tight text-white sm:text-2xl">{isOverviewMode ? "Khám phá miền Trung & Tây Nguyên" : activeProvince.name}</h1>{!isOverviewMode && <p className="mt-0.5 line-clamp-1 text-[11px] text-white/75">{activeProvince.spaceTitle}</p>}</div></div>    <div className="fixed bottom-3 left-1/2 z-20 w-[min(94vw,760px)] -translate-x-1/2 rounded-2xl border border-white/15 bg-slate-950/85 p-2 shadow-2xl backdrop-blur-xl sm:bottom-5 sm:p-3">
      <div className="mb-1.5 flex items-center justify-between px-1">
        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-amber-200 sm:text-[10px]">Chọn địa phương</span>
        <span className="text-[10px] text-slate-400">{activeProvince.order} / {provinces.length}</span>
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <button onClick={() => setCarouselStart((start) => (start - 1 + provinces.length) % provinces.length)} aria-label="Địa phương trước" className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-amber-200 hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto sm:gap-2">
          {visibleProvinces.map((province) => (
            <button key={province.id} onClick={() => { selectProvince(province.id, true); setIsOverviewMode(false); }} aria-current={!isOverviewMode && activeProvince.id === province.id ? "true" : undefined} className={`group relative h-14 min-w-[82px] flex-1 overflow-hidden rounded-xl border text-left sm:h-[4.25rem] sm:min-w-[105px] ${!isOverviewMode && activeProvince.id === province.id ? "border-amber-200 ring-1 ring-amber-200/50" : "border-white/15 hover:border-white/40"}`}>
              <img src={PROVINCE_LANDMARK_IMAGES[province.id]?.thumb || OVERVIEW_HERO_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-300 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent" />
              <span className="absolute inset-x-1.5 bottom-1 line-clamp-1 text-center text-[10px] font-semibold text-white sm:text-xs">{province.name}</span>
            </button>
          ))}
        </div>
        <button onClick={() => setCarouselStart((start) => (start + 1) % provinces.length)} aria-label="Địa phương tiếp theo" className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-amber-200 hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>

  </>;
}
