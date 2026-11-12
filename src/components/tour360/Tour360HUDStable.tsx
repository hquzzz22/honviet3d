"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Ban,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  CloudSun,
  Home,
  Info,
  Landmark,
  Layers,
  MapPin,
  Menu,
  MessageSquareHeart,
  Moon,
  Music2,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useHeritage } from "@/context/HeritageContext";
import { PROVINCE_LANDMARK_IMAGES } from "@/lib/landmark-images";
import type { WeatherMode } from "@/components/scene/SceneAmbience";
import { FeedbackSurveyModal } from "@/components/survey/FeedbackSurveyCard";

type Props = {
  isOverviewMode: boolean;
  setIsOverviewMode: (value: boolean) => void;
  isNight: boolean;
  setIsNight: React.Dispatch<React.SetStateAction<boolean>>;
  weather: WeatherMode;
  setWeather: (value: WeatherMode) => void;
};

const WEATHER_OPTIONS: { value: WeatherMode; label: string; shortLabel: string; Icon: typeof Sun }[] = [
  { value: "auto", label: "Tự động theo vùng", shortLabel: "Tự động", Icon: Sparkles },
  { value: "sun", label: "Trời nắng", shortLabel: "Trời nắng", Icon: Sun },
  { value: "rain", label: "Trời mưa", shortLabel: "Trời mưa", Icon: CloudRain },
  { value: "off", label: "Tắt hiệu ứng", shortLabel: "Tắt", Icon: Ban },
];

const LINKS = [
  ["/ban-do", "Bản đồ hành trình", MapPin],
  ["/bao-tang", "Bảo tàng hiện vật", Layers],
  ["/nhiem-vu", "Hoạt động & Trò chơi", Trophy],
  ["/gioi-thieu", "Cổng thông tin di sản", Landmark],
] as const;

export function Tour360HUD({ isOverviewMode, setIsOverviewMode, isNight, setIsNight, weather, setWeather }: Props) {
  const { provinces, activeProvince, selectProvince, audioEnabled, toggleAudio, siteMusicAllowed, siteMusicTitle, musicEnabled, toggleMusic, openIntro } = useHeritage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [carouselStart, setCarouselStart] = useState(0);
  const mobileItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visible = Array.from({ length: Math.min(5, provinces.length) }, (_, index) => provinces[(carouselStart + index) % provinces.length]);
  const currentWeatherIdx = Math.max(0, WEATHER_OPTIONS.findIndex((o) => o.value === weather));
  const currentWeather = WEATHER_OPTIONS[currentWeatherIdx] || WEATHER_OPTIONS[0];
  const WeatherIcon = weather === "auto" ? CloudSun : currentWeather.Icon;

  const cycleWeather = () => {
    const next = WEATHER_OPTIONS[(currentWeatherIdx + 1) % WEATHER_OPTIONS.length];
    setWeather(next.value);
  };

  // Tự cuộn thanh địa phương trên di động đến tỉnh đang chọn
  useEffect(() => {
    if (isOverviewMode) return;
    const el = mobileItemRefs.current[activeProvince.id];
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeProvince.id, isOverviewMode]);

  return (
    <>
      {/* ==================================================================
          1A. THANH ĐẦU TRANG TRÊN DI ĐỘNG (< 640px): GỌN 1 HÀNG, KHÔNG ĐÈ NHAU
          ================================================================== */}
      <div className="fixed inset-x-3 top-3 z-40 flex items-center gap-2 sm:hidden">
        {!isOverviewMode ? (
          <button
            type="button"
            onClick={() => setIsOverviewMode(true)}
            aria-label="Trở về toàn cảnh 11 vùng đất"
            title="Trở về toàn cảnh"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/40 bg-slate-950/90 text-amber-300 shadow-lg backdrop-blur-xl active:scale-95"
          >
            <Home className="h-4 w-4" />
          </button>
        ) : (
          <Link
            href="/ban-do"
            aria-label="Mở bản đồ 11 vùng đất"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/40 bg-slate-950/90 text-amber-300 shadow-lg backdrop-blur-xl active:scale-95"
          >
            <MapPin className="h-4 w-4" />
          </Link>
        )}

        <div className="min-w-0 flex-1 rounded-xl border border-white/15 bg-slate-950/85 px-3 py-1.5 text-center shadow-lg backdrop-blur-xl">
          <span className="block text-[8px] font-bold uppercase tracking-[0.18em] text-amber-200">
            HỒN VIỆT · DI SẢN SỐ
          </span>
          <h1 className="truncate font-display text-xs font-bold leading-snug text-white">
            {isOverviewMode ? "Miền Trung & Tây Nguyên" : activeProvince.name}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            setMenuOpen((open) => !open);
            setWeatherOpen(false);
          }}
          aria-label={menuOpen ? "Đóng menu" : "Mở menu và tùy chỉnh"}
          aria-expanded={menuOpen}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-lg backdrop-blur-xl transition ${
            menuOpen
              ? "border-amber-300 bg-amber-400 text-slate-950"
              : "border-white/15 bg-slate-950/90 text-white"
          }`}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* ==================================================================
          1B. THANH ĐẦU TRANG TRÊN MÁY TÍNH BẢNG & MÁY TÍNH (>= 640px)
          ================================================================== */}
      <div className="fixed left-5 top-5 z-30 hidden items-center gap-2 sm:flex">
        <Link
          href="/ban-do"
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-slate-950/85 px-3 py-2 text-xs font-bold text-amber-300 shadow-xl backdrop-blur-xl transition hover:bg-amber-400 hover:text-slate-950"
        >
          <MapPin className="h-4 w-4" />
          <span className="hidden lg:inline">Bản Đồ 11 Vùng Đất</span>
          <span className="lg:hidden">Bản Đồ</span>
        </Link>
        <Link
          href="/bao-tang"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/85 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition hover:border-amber-300/50 hover:bg-white/10"
        >
          <Layers className="h-4 w-4 text-amber-200" />
          <span className="hidden lg:inline">Bảo Tàng Hiện Vật</span>
          <span className="lg:hidden">Bảo Tàng</span>
        </Link>
      </div>

      <div className="pointer-events-none fixed left-1/2 top-4 z-20 hidden w-[min(46vw,520px)] -translate-x-1/2 text-center sm:block lg:w-[min(56vw,640px)]">
        <div className="inline-flex max-w-full flex-col items-center rounded-2xl border border-white/15 bg-slate-950/80 px-6 py-2.5 shadow-xl backdrop-blur-xl">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200">HỒN VIỆT · HÀNH TRÌNH DI SẢN</span>
          <h2 className="mt-0.5 line-clamp-1 font-display text-lg font-bold leading-tight text-white lg:text-xl">
            {isOverviewMode ? "Khám phá miền Trung & Tây Nguyên" : activeProvince.name}
          </h2>
          {!isOverviewMode && <p className="mt-0.5 line-clamp-1 text-xs text-white/70">{activeProvince.spaceTitle}</p>}
        </div>
      </div>

      <div className="fixed right-5 top-5 z-40 hidden items-start gap-2 sm:flex">
        {weatherOpen && (
          <div className="w-48 space-y-1 rounded-2xl border border-white/15 bg-slate-950/95 p-2.5 shadow-2xl backdrop-blur-xl" role="menu" aria-label="Chọn thời tiết">
            <p className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-200">Hiệu ứng thời tiết</p>
            {WEATHER_OPTIONS.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={weather === value}
                onClick={() => {
                  setWeather(value);
                  setWeatherOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl p-2.5 text-left text-xs font-semibold transition ${
                  weather === value ? "bg-amber-300 text-slate-950" : "bg-white/[0.04] text-white hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-1 rounded-2xl border border-white/15 bg-slate-950/90 p-1.5 shadow-xl backdrop-blur-xl">
          <button
            onClick={() => {
              setMenuOpen((open) => !open);
              setWeatherOpen(false);
            }}
            aria-label={menuOpen ? "Đóng điều hướng" : "Mở điều hướng"}
            aria-expanded={menuOpen}
            title="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white hover:bg-white/10"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          {siteMusicAllowed && (
            <button
              onClick={toggleMusic}
              aria-label={musicEnabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
              title={
                musicEnabled
                  ? `Tắt nhạc nền${siteMusicTitle ? ` (${siteMusicTitle})` : ""}`
                  : `Bật nhạc nền${siteMusicTitle ? ` (${siteMusicTitle})` : ""}`
              }
              className={`relative flex h-9 w-9 items-center justify-center rounded-xl hover:bg-white/10 ${musicEnabled ? "text-amber-200" : "text-slate-500"}`}
            >
              <Music2 className="h-4 w-4" />
              {!musicEnabled && <span className="absolute h-[1.5px] w-5 rotate-45 rounded bg-slate-400" />}
            </button>
          )}
          <button
            onClick={toggleAudio}
            aria-label={audioEnabled ? "Tắt âm thanh hiệu ứng" : "Bật âm thanh hiệu ứng"}
            title={audioEnabled ? "Tắt âm thanh hiệu ứng" : "Bật âm thanh hiệu ứng"}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white hover:bg-white/10"
          >
            {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            onClick={() => {
              setWeatherOpen((open) => !open);
              setMenuOpen(false);
            }}
            aria-label={`Hiệu ứng thời tiết: ${currentWeather.label}`}
            aria-expanded={weatherOpen}
            title={`Thời tiết: ${currentWeather.label}`}
            className={`flex h-9 w-9 items-center justify-center rounded-xl hover:bg-white/10 ${weather === "off" ? "text-slate-500" : "text-sky-200"}`}
          >
            <WeatherIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsNight((night) => !night)}
            aria-label="Đổi ngày đêm"
            title={isNight ? "Chuyển sang ban ngày" : "Chuyển sang ban đêm"}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-amber-200 hover:bg-white/10"
          >
            {isNight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            onClick={() => {
              setMenuOpen(false);
              setWeatherOpen(false);
              setSurveyOpen(true);
            }}
            aria-label="Đánh giá trải nghiệm"
            title="Đánh giá trải nghiệm (15 giây)"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-rose-300 hover:bg-white/10"
          >
            <MessageSquareHeart className="h-4 w-4" />
          </button>
          {!isOverviewMode && (
            <button
              onClick={() => setIsOverviewMode(true)}
              aria-label="Trở về toàn cảnh"
              title="Trở về toàn cảnh"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-amber-200 hover:bg-white/10"
            >
              <Home className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* ==================================================================
          2. LỚP NỀN ĐÓNG NHANH & BẢNG MENU (GỘP TÙY CHỈNH NHANH TRÊN DI ĐỘNG)
          ================================================================== */}
      {(menuOpen || weatherOpen) && (
        <div
          onClick={() => {
            setMenuOpen(false);
            setWeatherOpen(false);
          }}
          aria-hidden="true"
          className="fixed inset-0 z-30 bg-black/45 sm:bg-transparent"
        />
      )}

      {menuOpen && (
        <nav
          className="chat-pop fixed right-3 top-16 z-40 max-h-[calc(100dvh-5rem)] w-[min(20rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-white/15 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl sm:right-[4.25rem] sm:top-5 sm:w-60"
          aria-label="Điều hướng chính"
        >
          {/* Khối tùy chỉnh nhanh chỉ hiện trên di động (giấu bớt nút trên màn hình chính) */}
          <div className="mb-3 border-b border-white/10 pb-3 sm:hidden">
            <p className="px-1 pb-2 text-[10px] font-bold uppercase tracking-widest text-amber-200">
              Tùy chỉnh không gian
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {siteMusicAllowed && (
                <button
                  type="button"
                  onClick={toggleMusic}
                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                    musicEnabled
                      ? "border-amber-300/35 bg-amber-300/15 text-amber-100"
                      : "border-white/10 bg-white/[0.04] text-slate-400"
                  }`}
                >
                  <Music2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Nhạc: {musicEnabled ? "Bật" : "Tắt"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleAudio}
                className={`${siteMusicAllowed ? "" : "col-span-2 "}flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                  audioEnabled
                    ? "border-amber-300/35 bg-amber-300/15 text-amber-100"
                    : "border-white/10 bg-white/[0.04] text-slate-400"
                }`}
              >
                {audioEnabled ? <Volume2 className="h-3.5 w-3.5 shrink-0" /> : <VolumeX className="h-3.5 w-3.5 shrink-0" />}
                <span className="truncate">Âm: {audioEnabled ? "Bật" : "Tắt"}</span>
              </button>

              <button
                type="button"
                onClick={cycleWeather}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                  weather !== "off"
                    ? "border-sky-300/35 bg-sky-300/10 text-sky-100"
                    : "border-white/10 bg-white/[0.04] text-slate-400"
                }`}
              >
                <WeatherIcon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{currentWeather.shortLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsNight((n) => !n)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-left text-[11px] font-semibold text-amber-100 transition hover:bg-white/10"
              >
                {isNight ? <Moon className="h-3.5 w-3.5 shrink-0 text-amber-300" /> : <Sun className="h-3.5 w-3.5 shrink-0 text-amber-300" />}
                <span className="truncate">{isNight ? "Ban đêm" : "Ban ngày"}</span>
              </button>
            </div>
          </div>

          <p className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-200">Khám phá Hồn Việt</p>
          <div className="space-y-1">
            {LINKS.map(([href, label, Icon]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <Icon className="h-4 w-4 shrink-0 text-amber-200" />
                <span className="truncate">{label}</span>
                <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-500" />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSurveyOpen(true);
              }}
              className="flex w-full items-center gap-3 rounded-xl border border-amber-400/40 bg-amber-400/15 p-2.5 text-left text-xs font-bold text-amber-200 transition hover:bg-amber-400/25"
            >
              <MessageSquareHeart className="h-4 w-4 shrink-0 text-amber-300" />
              <span className="truncate">Đánh giá trải nghiệm (15s)</span>
              <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-amber-300/70" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openIntro();
              }}
              className="flex w-full items-center gap-3 rounded-xl bg-white/[0.04] p-2.5 text-left text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <Info className="h-4 w-4 shrink-0 text-amber-200" />
              <span className="truncate">Xem lại lời giới thiệu</span>
              <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-500" />
            </button>
          </div>
        </nav>
      )}

      {/* ==================================================================
          3A. THANH ĐỊA PHƯƠNG VUỐT NGANG SIÊU GỌN TRÊN DI ĐỘNG (< 640px)
          ================================================================== */}
      <div className="fixed inset-x-2.5 bottom-2.5 z-20 rounded-2xl border border-white/15 bg-slate-950/90 p-1.5 shadow-2xl backdrop-blur-xl sm:hidden">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {provinces.map((province) => {
            const isCurrent = !isOverviewMode && activeProvince.id === province.id;
            return (
              <button
                key={province.id}
                ref={(el) => {
                  mobileItemRefs.current[province.id] = el;
                }}
                type="button"
                onClick={() => {
                  selectProvince(province.id, true);
                  setIsOverviewMode(false);
                }}
                aria-current={isCurrent ? "true" : undefined}
                className={`relative h-11 w-[84px] shrink-0 overflow-hidden rounded-xl border text-left transition ${
                  isCurrent ? "border-amber-300 ring-1 ring-amber-300/60" : "border-white/15"
                }`}
              >
                <img
                  src={province.thumbImage || province.heroImage || PROVINCE_LANDMARK_IMAGES[province.id]?.thumb || "/images/landmarks/overview.jpg"}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-transparent" />
                <span className="absolute inset-x-1 bottom-1 truncate text-center text-[10px] font-semibold text-white">
                  {province.id === "thanh-pho-hue" ? "TP. Huế" : province.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================================
          3B. THANH ĐỊA PHƯƠNG ĐẦY ĐỦ TRÊN MÁY TÍNH (>= 640px)
          ================================================================== */}
      <div className="fixed bottom-5 left-1/2 z-20 hidden w-[min(94vw,760px)] -translate-x-1/2 rounded-2xl border border-white/15 bg-slate-950/90 p-3 shadow-2xl backdrop-blur-xl sm:block">
        <div className="mb-1.5 flex items-center justify-between px-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">Chọn địa phương</span>
          <span className="text-[10px] text-slate-400">
            {activeProvince.order} / {provinces.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCarouselStart((start) => (start - 1 + provinces.length) % provinces.length)}
            aria-label="Cuộn địa phương trước"
            className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-amber-200 hover:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto">
            {visible.map((province) => (
              <button
                key={province.id}
                onClick={() => {
                  selectProvince(province.id, true);
                  setIsOverviewMode(false);
                }}
                aria-current={!isOverviewMode && activeProvince.id === province.id ? "true" : undefined}
                className={`group relative h-[4.25rem] min-w-[105px] flex-1 overflow-hidden rounded-xl border text-left ${
                  !isOverviewMode && activeProvince.id === province.id
                    ? "border-amber-200 ring-1 ring-amber-200/50"
                    : "border-white/15 hover:border-white/40"
                }`}
              >
                <img
                  src={province.thumbImage || province.heroImage || PROVINCE_LANDMARK_IMAGES[province.id]?.thumb || "/images/landmarks/overview.jpg"}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent" />
                <span className="absolute inset-x-1.5 bottom-1 line-clamp-1 text-center text-xs font-semibold text-white">
                  {province.name}
                </span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setCarouselStart((start) => (start + 1) % provinces.length)}
            aria-label="Cuộn địa phương tiếp theo"
            className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-amber-200 hover:bg-white/10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <FeedbackSurveyModal
        open={surveyOpen}
        onClose={() => setSurveyOpen(false)}
      />
    </>
  );
}
