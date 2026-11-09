"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronLeft, ChevronRight, Home, Landmark, Layers, MapPin, Menu, Moon, ShieldCheck, Sun, Trophy, Volume2, VolumeX, X } from "lucide-react";
import { useHeritage } from "@/context/HeritageContext";
import { PROVINCE_LANDMARK_IMAGES } from "@/lib/landmark-images";

type Props = {
  isOverviewMode: boolean;
  setIsOverviewMode: (value: boolean) => void;
  isNight: boolean;
  setIsNight: React.Dispatch<React.SetStateAction<boolean>>;
};

const LINKS = [
  ["/ban-do", "Bản đồ hành trình", MapPin],
  ["/bao-tang", "Bảo tàng hiện vật", Layers],
  ["/nhiem-vu", "Hoạt động & Trò chơi", Trophy],
  ["/gioi-thieu", "Cổng thông tin di sản", Landmark],
  ["/ho-so-khkt", "Hồ sơ dự án KHKT", BookOpen],
  ["/admin", "Trang Quản trị (Admin)", ShieldCheck],
] as const;

export function Tour360HUD({ isOverviewMode, setIsOverviewMode, isNight, setIsNight }: Props) {
  const { provinces, activeProvince, selectProvince, audioEnabled, toggleAudio } = useHeritage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [carouselStart, setCarouselStart] = useState(0);
  const visible = Array.from({ length: Math.min(5, provinces.length) }, (_, index) => provinces[(carouselStart + index) % provinces.length]);

  return (
    <>
      {/* Nút truy cập nhanh góc trên bên trái: Bản đồ & Bảo tàng */}
      <div className="fixed left-3 top-3 z-30 flex items-center gap-2 sm:left-5 sm:top-5">
        <Link
          href="/ban-do"
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-slate-950/85 px-3 py-2 text-xs font-bold text-amber-300 shadow-xl backdrop-blur-xl transition hover:bg-amber-400 hover:text-slate-950"
        >
          <MapPin className="h-4 w-4" />
          <span className="hidden sm:inline">Bản Đồ 11 Vùng Đất</span>
          <span className="sm:hidden">Bản Đồ</span>
        </Link>
        <Link
          href="/bao-tang"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/85 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition hover:border-amber-300/50 hover:bg-white/10"
        >
          <Layers className="h-4 w-4 text-amber-200" />
          <span className="hidden sm:inline">Bảo Tàng Hiện Vật</span>
          <span className="sm:hidden">Bảo Tàng</span>
        </Link>
      </div>

      <div className="pointer-events-none fixed left-1/2 top-3 z-20 w-[min(72vw,660px)] -translate-x-1/2 text-center sm:top-4">
        <div className="inline-flex max-w-full flex-col items-center rounded-2xl border border-white/15 bg-slate-950/80 px-4 py-2 shadow-xl backdrop-blur-xl sm:px-7 sm:py-2.5">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200">HỒN VIỆT · HÀNH TRÌNH DI SẢN</span>
          <h1 className="mt-0.5 line-clamp-1 font-display text-base font-bold leading-tight text-white sm:text-xl">{isOverviewMode ? "Khám phá miền Trung & Tây Nguyên" : activeProvince.name}</h1>
          {!isOverviewMode && <p className="mt-0.5 line-clamp-1 text-[10px] text-white/70 sm:text-xs">{activeProvince.spaceTitle}</p>}
        </div>
      </div>

      <div className="fixed right-3 top-3 z-40 flex items-start gap-2 sm:right-5 sm:top-5">
        {menuOpen && (
          <nav className="w-56 space-y-1 rounded-2xl border border-white/15 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl" aria-label="Điều hướng chính">
            <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-widest text-amber-200">Khám phá Hồn Việt</p>
            {LINKS.map(([href, label, Icon]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2.5 text-xs font-semibold text-white transition hover:bg-white/10"><Icon className="h-4 w-4 text-amber-200" />{label}<ChevronRight className="ml-auto h-4 w-4 text-slate-500" /></Link>)}
          </nav>
        )}
        <div className="flex flex-col gap-1 rounded-2xl border border-white/15 bg-slate-950/90 p-1.5 shadow-xl backdrop-blur-xl">
          <button onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Đóng điều hướng" : "Mở điều hướng"} aria-expanded={menuOpen} className="flex h-9 w-9 items-center justify-center rounded-xl text-white hover:bg-white/10">{menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
          <button onClick={toggleAudio} aria-label={audioEnabled ? "Tắt âm thanh" : "Bật âm thanh"} className="flex h-9 w-9 items-center justify-center rounded-xl text-white hover:bg-white/10">{audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}</button>
          <button onClick={() => setIsNight((night) => !night)} aria-label="Đổi ngày đêm" className="flex h-9 w-9 items-center justify-center rounded-xl text-amber-200 hover:bg-white/10">{isNight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</button>
          {!isOverviewMode && <button onClick={() => setIsOverviewMode(true)} aria-label="Trở về toàn cảnh" className="flex h-9 w-9 items-center justify-center rounded-xl text-amber-200 hover:bg-white/10"><Home className="h-4 w-4" /></button>}
        </div>
      </div>

      <div className="fixed bottom-3 left-1/2 z-20 w-[min(94vw,760px)] -translate-x-1/2 rounded-2xl border border-white/15 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-xl sm:bottom-5 sm:p-3">
        <div className="mb-1.5 flex items-center justify-between px-1"><span className="text-[9px] font-bold uppercase tracking-[0.18em] text-amber-200 sm:text-[10px]">Chọn địa phương</span><span className="text-[10px] text-slate-400">{activeProvince.order} / {provinces.length}</span></div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button onClick={() => setCarouselStart((start) => (start - 1 + provinces.length) % provinces.length)} aria-label="Cuộn địa phương trước" className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-amber-200 hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
          <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto sm:gap-2">{visible.map((province) => <button key={province.id} onClick={() => { selectProvince(province.id, true); setIsOverviewMode(false); }} aria-current={!isOverviewMode && activeProvince.id === province.id ? "true" : undefined} className={`group relative h-14 min-w-[82px] flex-1 overflow-hidden rounded-xl border text-left sm:h-[4.25rem] sm:min-w-[105px] ${!isOverviewMode && activeProvince.id === province.id ? "border-amber-200 ring-1 ring-amber-200/50" : "border-white/15 hover:border-white/40"}`}><img src={province.thumbImage || province.heroImage || PROVINCE_LANDMARK_IMAGES[province.id]?.thumb || "/images/landmarks/overview.jpg"} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-300 group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent" /><span className="absolute inset-x-1.5 bottom-1 line-clamp-1 text-center text-[10px] font-semibold text-white sm:text-xs">{province.name}</span></button>)}</div>
          <button onClick={() => setCarouselStart((start) => (start + 1) % provinces.length)} aria-label="Cuộn địa phương tiếp theo" className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-amber-200 hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </>
  );
}
