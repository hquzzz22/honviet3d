"use client";

import React from "react";
import { useHeritage } from "@/context/HeritageContext";
import { ActiveTabId } from "@/types/heritage";
import {
  BookOpen,
  Compass,
  Gamepad2,
  Landmark,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";

const NAV_ITEMS: { id: ActiveTabId; label: string; icon: React.ReactNode }[] = [
  { id: "portal", label: "Cổng Di Sản", icon: <Landmark className="w-4 h-4" /> },
  {
    id: "map",
    label: "Bản Đồ 11 Địa Phương",
    icon: <MapPin className="w-4 h-4" />,
  },
  {
    id: "explorer",
    label: "Không Gian Lễ Hội 3D",
    icon: <Gamepad2 className="w-4 h-4" />,
  },
  {
    id: "museum",
    label: "Bảo Tàng & 6 Nhóm Số Hóa",
    icon: <Compass className="w-4 h-4" />,
  },
  {
    id: "quests",
    label: "Thử Thách & Huy Hiệu",
    icon: <Trophy className="w-4 h-4" />,
  },
  {
    id: "library",
    label: "Hồ Sơ & Góc KHKT",
    icon: <BookOpen className="w-4 h-4" />,
  },
];

export function Navbar() {
  const {
    activeTab,
    setActiveTab,
    discoveredArtifacts,
    score,
    audioEnabled,
    toggleAudio,
    lowSpecMode,
    toggleLowSpecMode,
    theme,
    toggleTheme,
  } = useHeritage();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-lacquer-950/85 border-b border-dongson/25">
      {/* Họa tiết thổ cẩm & trống đồng Đông Sơn viền đỉnh trang */}
      <div className="h-1.5 w-full heritage-brocade-strip" />

      <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Emblem */}
        <button
          onClick={() => setActiveTab("portal")}
          className="flex items-center gap-3 text-left group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vermilion to-vermilion-dark border-2 border-dongson flex items-center justify-center shadow-lg shadow-dongson/20">
            <Sparkles className="w-5 h-5 text-dongson-light animate-spin-slow" />
          </div>
          <div>
            <span className="block font-display text-xl font-bold tracking-wide text-dongson-light leading-none">
              HỒN VIỆT 3D
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-stone-400 mt-0.5">
              Hành trình đánh thức di sản
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 max-w-full">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-dongson/20 text-dongson-light border border-dongson/50 font-semibold shadow-sm"
                    : "text-stone-300 hover:text-dongson-light hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Status Pills & Quick Toggles */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-lacquer-800 border border-dongson/25 text-xs text-stone-300">
            <span>
              🏺 <strong className="text-dongson-light">{discoveredArtifacts.length}</strong> hiện vật
            </span>
            <span className="text-stone-600">•</span>
            <span>
              ⭐ <strong className="text-dongson-light">{score}</strong> điểm
            </span>
          </div>

          <button
            onClick={toggleAudio}
            title="Bật/Tắt Âm thanh & Phụ đề tư liệu"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${
              audioEnabled
                ? "bg-dongson/15 border-dongson/50 text-dongson-light"
                : "bg-lacquer-800 border-stone-700 text-stone-400"
            }`}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={toggleLowSpecMode}
            title="Chế độ Đồ họa tiết kiệm cho máy cấu hình thấp (Mục VII.1)"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${
              lowSpecMode
                ? "bg-jade/20 border-jade-light text-jade-light"
                : "bg-lacquer-800 border-stone-700 text-stone-400 hover:text-dongson-light"
            }`}
          >
            <Zap className="w-4 h-4" />
          </button>

          <button
            onClick={toggleTheme}
            title="Đổi giao diện Sơn Mài Tối / Giấy Dó Sáng"
            className="w-9 h-9 rounded-lg bg-lacquer-800 border border-stone-700 text-stone-300 hover:text-dongson-light flex items-center justify-center transition"
          >
            {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
