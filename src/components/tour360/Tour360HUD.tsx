"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { CHARACTERS } from "@/data/characters";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Home,
  Landmark,
  Layers,
  Map,
  Menu,
  Moon,
  RotateCcw,
  Share2,
  Sun,
  Trophy,
  UserCheck,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import {
  OVERVIEW_HERO_IMAGE,
  PROVINCE_LANDMARK_IMAGES,
  getArtifactPhoto,
} from "@/lib/landmark-images";

interface Tour360HUDProps {
  isOverviewMode: boolean;
  setIsOverviewMode: (val: boolean) => void;
  cameraPov: "first-person" | "third-person";
  setCameraPov: React.Dispatch<
    React.SetStateAction<"first-person" | "third-person">
  >;
  isNight: boolean;
  setIsNight: React.Dispatch<React.SetStateAction<boolean>>;
}

export function Tour360HUD({
  isOverviewMode,
  setIsOverviewMode,
  cameraPov,
  setCameraPov,
  isNight,
  setIsNight,
}: Tour360HUDProps) {
  const router = useRouter();
  const {
    provinces,
    dbStatus,
    dbStats,
    activeProvince,
    selectProvince,
    selectedCharacter,
    setSelectedCharacterId,
    audioEnabled,
    toggleAudio,
    openArtifactModal,
    discoveredArtifacts,
    score,
    playSoundWithSubtitle,
  } = useHeritage();

  const [carouselStart, setCarouselStart] = useState<number>(0);
  const [carouselMode, setCarouselMode] = useState<"provinces" | "artifacts">(
    "provinces"
  );
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [charPickerOpen, setCharPickerOpen] = useState<boolean>(false);

  const visibleCount = 5;
  const totalProvinces = provinces.length;

  const visibleProvinces = Array.from({ length: visibleCount }, (_, i) => {
    return provinces[(carouselStart + i) % totalProvinces];
  });

  const handlePrevCarousel = () => {
    setCarouselStart((prev) => (prev - 1 + totalProvinces) % totalProvinces);
  };

  const handleNextCarousel = () => {
    setCarouselStart((prev) => (prev + 1) % totalProvinces);
  };

  const handleToggleFullscreen = () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <>
      {/* ====================================================================
          1. TOP CENTER TITLE (GỌN GÀNG, THOÁNG ĐÃNG TRÊN TRANG CHỦ)
          ==================================================================== */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none select-none px-4 w-full max-w-3xl">
        <div className="inline-flex max-w-full flex-col items-center gap-1.5 rounded-2xl border border-white/15 bg-slate-950/45 px-5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-md sm:px-7 sm:py-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-amber-200/90 sm:text-[10px]">
            Hành trình đánh thức di sản
          </span>
          <h1 className="font-display text-lg font-bold leading-tight tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-2xl">
            {isOverviewMode
              ? "Miền Trung & Tây Nguyên · 11 địa phương"
              : `${activeProvince.name} – ${activeProvince.spaceTitle}`}
          </h1>
          <span className="h-px w-12 bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
        </div>
      </div>

      {/* ====================================================================
          2. TOP-RIGHT HAMBURGER MENU (3 GẠCH) & THANH CÔNG CỤ DỌC GÓC PHẢI
          ==================================================================== */}
      <div className="fixed top-3 right-3 z-30 flex items-start gap-2.5 select-none">
        {/* HỘP MENU CÁC TRANG RIÊNG (Mở sang bên trái của cột nút để không bao giờ đè lên nút góc dưới phải) */}
        {menuOpen && (
          <div className="w-80 bg-slate-900/95 border border-white/20 rounded-2xl p-3.5 shadow-2xl space-y-2 text-left">
            <div className="px-2 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Danh mục Trang (Mục II.1)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    dbStatus === "connected" ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                MongoDB
              </span>
            </div>

            <Link
              href="/gioi-thieu"
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-amber-400/40 text-left transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Landmark className="w-4 h-4" />
                </div>
                <div className="min-w-0 text-left">
                  <div className="text-white font-bold text-xs group-hover:text-amber-300 truncate">
                    Cổng Không Gian Di Sản
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    Giới thiệu dự án & Bảng 11 Tỉnh
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0" />
            </Link>

            <Link
              href="/bao-tang"
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-emerald-400/40 text-left transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/15 text-emerald-400 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-xs group-hover:text-emerald-300 truncate">
                      Bảo Tàng Hiện Vật Số
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-1.5 py-0.5 rounded-md">
                      {discoveredArtifacts.length}/{dbStats.artifactCount}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    Kho 6 Nhóm Giá trị Số hóa (Mục VI)
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 shrink-0" />
            </Link>

            <Link
              href="/nhiem-vu"
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-amber-400/40 text-left transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-xs group-hover:text-amber-300 truncate">
                      Nhiệm Vụ & Trò Chơi
                    </span>
                    <span className="text-[10px] bg-amber-400/20 text-amber-300 font-bold px-1.5 py-0.5 rounded-md">
                      {score} điểm
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    Trắc nghiệm, Bài Chòi, Ví Giặm & Huy hiệu
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0" />
            </Link>

            <Link
              href="/ho-so-khkt"
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-purple-400/40 text-left transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-purple-400/15 text-purple-400 flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0 text-left">
                  <div className="text-white font-bold text-xs group-hover:text-purple-300 truncate">
                    Thư Viện Tư Liệu & KHKT
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    Lộ trình, Công nghệ, Đạo đức & Khảo sát
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 shrink-0" />
            </Link>

            {/* Đổi nhanh nhân vật ngay trong menu */}
            <div className="pt-2 border-t border-slate-800">
              <div className="px-1 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Nhân vật nhập vai
                </span>
                <span className="text-[10px] font-semibold text-amber-300">
                  {selectedCharacter.name.split("(")[0]}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CHARACTERS.map((c) => {
                  const active = c.id === selectedCharacter.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCharacterId(c.id)}
                      className={`px-2.5 py-1.5 rounded-lg border text-left text-[11px] font-semibold truncate transition-colors ${
                        active
                          ? "bg-amber-400/20 border-amber-400 text-amber-300"
                          : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {c.name.split("(")[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CỘT NÚT CÔNG CỤ DỌC GÓC TRÊN PHẢI */}
        <div className="bg-slate-900/95 border border-white/20 rounded-2xl p-1.5 flex flex-col items-center gap-1.5 shadow-xl">
          {/* Nút 3 gạch (Hamburger Menu) mở danh sách các trang riêng */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            title="Mở Menu các trang chức năng"
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              menuOpen
                ? "bg-amber-400 text-slate-950"
                : "bg-white/10 hover:bg-amber-400 text-white hover:text-slate-950"
            }`}
          >
            {menuOpen ? (
              <X className="w-5 h-5 stroke-[2.2]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[2.2]" />
            )}
          </button>

          {/* Cờ đỏ sao vàng -> Sang trang Giới thiệu & Bảng 11 Tỉnh */}
          <button
            onClick={() => router.push("/gioi-thieu")}
            title="Trang Cổng Không Gian Di Sản & Bảng tổng hợp 11 Địa phương"
            className="w-9 h-7 rounded-md bg-red-600 border border-white/80 flex items-center justify-center shadow hover:brightness-110 transition"
          >
            <span className="text-yellow-300 text-sm leading-none">★</span>
          </button>

          <button
            onClick={handleToggleFullscreen}
            title="Toàn màn hình"
            className="w-9 h-9 rounded-xl text-white hover:bg-white/15 flex items-center justify-center transition-colors"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            onClick={toggleAudio}
            title={audioEnabled ? "Tắt âm thanh" : "Bật âm thanh không gian"}
            className="w-9 h-9 rounded-xl text-white hover:bg-white/15 flex items-center justify-center transition-colors"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 text-amber-300" />
            ) : (
              <VolumeX className="w-4 h-4 text-white/60" />
            )}
          </button>

          <button
            onClick={() => setIsNight((prev) => !prev)}
            title="Chuyển đổi Ban ngày / Ban đêm"
            className="w-9 h-9 rounded-xl text-white hover:bg-white/15 flex items-center justify-center transition-colors"
          >
            {isNight ? (
              <Moon className="w-4 h-4 text-amber-300" />
            ) : (
              <Sun className="w-4 h-4 text-yellow-300" />
            )}
          </button>
        </div>
      </div>

      {/* ====================================================================
          3. BOTTOM-CENTER CONTROLS + 5-CARD CAROUSEL
          ==================================================================== */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 max-w-[95vw] select-none">
        <div className="flex items-center gap-2.5">
          {/* Toggle First-Person <-> Third-Person Character Walk */}
          <button
            onClick={() => {
              setIsOverviewMode(false);
              setCameraPov((prev) =>
                prev === "first-person" ? "third-person" : "first-person"
              );
              playSoundWithSubtitle(
                "craft-bamboo",
                cameraPov === "first-person"
                  ? "Đã bật Góc nhìn thứ 3: Dùng phím WASD hoặc chạm để di chuyển nhân vật!"
                  : "Đã bật Góc nhìn thứ 1: Quan sát toàn cảnh!"
              );
            }}
            title={
              cameraPov === "first-person"
                ? "Bật Góc nhìn thứ 3 (Điều khiển nhân vật WASD)"
                : "Bật Góc nhìn thứ 1"
            }
            className={`w-10 h-10 rounded-full border shadow-lg flex items-center justify-center transition-colors ${
              cameraPov === "third-person"
                ? "bg-amber-400 border-white text-slate-950"
                : "bg-slate-900/95 border-white/25 text-amber-400 hover:bg-slate-800"
            }`}
          >
            <RotateCcw className="w-4 h-4 stroke-[2.2]" />
          </button>

          {/* Center Home Button: Overview 11 Provinces */}
          <button
            onClick={() => {
              setIsOverviewMode(true);
            }}
            title="Về Toàn cảnh 11 Địa phương"
            className={`w-11 h-11 rounded-full border shadow-xl flex items-center justify-center transition-colors ${
              isOverviewMode
                ? "bg-amber-400 border-white text-slate-950"
                : "bg-slate-900/95 border-white/25 text-amber-400 hover:bg-slate-800"
            }`}
          >
            <Home className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Switch carousel between 11 Provinces vs Current Province Artifacts */}
          <button
            onClick={() =>
              setCarouselMode((prev) =>
                prev === "provinces" ? "artifacts" : "provinces"
              )
            }
            className="hidden md:inline-flex items-center gap-1.5 bg-slate-900/95 hover:bg-slate-800 text-white font-semibold text-xs px-3.5 py-2 rounded-full shadow-lg border border-white/20 transition-colors"
          >
            {carouselMode === "provinces" ? (
              <>
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  Xem {activeProvince.objects.length} hiện vật{" "}
                  {activeProvince.name}
                </span>
              </>
            ) : (
              <>
                <Map className="w-3.5 h-3.5 text-amber-400" />
                <span>Xem 11 Tỉnh / Thành</span>
              </>
            )}
          </button>
        </div>

        {/* Bottom Row: 5-Card Scenic Thumbnail Carousel */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevCarousel}
            className="w-8 h-8 rounded-full bg-slate-900/95 hover:bg-slate-800 text-amber-400 border border-white/20 shadow flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {carouselMode === "provinces"
              ? visibleProvinces.map((prov) => {
                  const isSelected =
                    !isOverviewMode && prov.id === activeProvince.id;
                  const thumbUrl =
                    PROVINCE_LANDMARK_IMAGES[prov.id]?.thumb ||
                    OVERVIEW_HERO_IMAGE;
                  return (
                    <button
                      key={prov.id}
                      onClick={() => {
                        selectProvince(prov.id, true);
                        setIsOverviewMode(false);
                      }}
                      className={`relative w-32 sm:w-36 h-20 rounded-xl overflow-hidden border shadow-lg shrink-0 ${
                        isSelected
                          ? "border-amber-400 ring-2 ring-amber-400/50"
                          : "border-white/25 hover:border-amber-400"
                      }`}
                    >
                      <img
                        src={thumbUrl}
                        alt={prov.name}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                      {prov.isPilot && (
                        <span className="absolute top-1 left-1 bg-amber-400 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-full z-10">
                          Mẫu KHKT
                        </span>
                      )}
                      <div className="relative z-10 h-full flex flex-col items-center justify-end pb-2 px-2 text-center">
                        <span className="text-white font-bold text-xs sm:text-sm leading-tight">
                          {prov.name}
                        </span>
                        <span className="text-[10px] text-amber-300 font-medium truncate max-w-full mt-0.5">
                          {prov.spaceTitle.replace("Không gian ", "")}
                        </span>
                      </div>
                    </button>
                  );
                })
              : activeProvince.objects.map((obj) => {
                  const isDone = discoveredArtifacts.includes(obj.id);
                  const photoUrl = getArtifactPhoto(
                    obj.id,
                    obj.visualType,
                    activeProvince.id
                  );
                  return (
                    <button
                      key={obj.id}
                      onClick={() => openArtifactModal(obj, activeProvince)}
                      className={`relative w-32 sm:w-36 h-20 rounded-xl overflow-hidden border shadow-lg shrink-0 ${
                        isDone
                          ? "border-emerald-400"
                          : "border-white/25 hover:border-amber-400"
                      }`}
                    >
                      <img
                        src={photoUrl}
                        alt={obj.name}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                      <div className="relative z-10 h-full flex flex-col items-center justify-between p-2 text-center">
                        <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center self-end">
                          <ModernCategoryIcon
                            visualType={obj.visualType}
                            category={obj.category}
                            className="w-3.5 h-3.5 stroke-[2]"
                          />
                        </div>
                        <span className="text-white font-semibold text-xs line-clamp-1">
                          {obj.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
          </div>

          <button
            onClick={handleNextCarousel}
            className="w-8 h-8 rounded-full bg-slate-900/95 hover:bg-slate-800 text-amber-400 border border-white/20 shadow flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* ====================================================================
          4. BOTTOM-RIGHT CHARACTER SWITCHER & QUICK QUEST PAGE LINK
          ==================================================================== */}
      <div className="fixed bottom-4 right-4 z-20 flex flex-col items-end gap-2 select-none">
        {charPickerOpen && (
          <div className="w-64 bg-slate-900/95 border border-white/20 rounded-2xl p-3 shadow-2xl space-y-2 text-left mb-1">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Chọn Nhân Vật Nhập Vai
              </span>
              <button
                onClick={() => setCharPickerOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1">
              {CHARACTERS.map((c) => {
                const active = c.id === selectedCharacter.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCharacterId(c.id);
                      setCharPickerOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl border text-left transition-colors ${
                      active
                        ? "bg-amber-400/20 border-amber-400 text-white"
                        : "bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <div className="text-xs font-bold text-amber-300">
                      {c.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {c.region}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          onClick={() => setCharPickerOpen((prev) => !prev)}
          title="Nhấn để đổi Nhân vật nhập vai"
          className="flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-xl bg-slate-900/95 hover:bg-slate-800 border border-white/20 hover:border-amber-400 shadow-xl transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center">
            <UserCheck className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div className="text-left hidden sm:block">
            <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-bold">
              Nhân vật nhập vai
            </span>
            <span className="block text-xs font-semibold text-white">
              {selectedCharacter.name.split("(")[0]}
            </span>
          </div>
        </button>

        <Link
          href="/nhiem-vu"
          title="Mở trang Thử thách Người Giữ Hồn Di Sản & Nhận Huy hiệu"
          className="w-10 h-10 rounded-full bg-slate-900/95 hover:bg-amber-400 text-amber-400 hover:text-slate-950 border border-white/20 shadow-lg flex items-center justify-center transition-colors"
        >
          <Trophy className="w-4 h-4" />
        </Link>
      </div>
    </>
  );
}
