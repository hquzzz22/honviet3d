"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import {
  ArrowLeft,
  ChevronRight,
  Compass,
  Gamepad2,
  Landmark,
  Layers,
  MapPin,
  Menu,
  Music2,
  ShieldCheck,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const NAV_PAGES = [
  {
    href: "/",
    label: "Toàn Cảnh Di Sản – 11 Địa Phương",
    subLabel: "Không gian danh lam thắng cảnh & hiện vật tương tác (Mục II)",
    icon: Compass,
  },
  {
    href: "/ban-do",
    label: "Bản Đồ Hành Trình Di Sản",
    subLabel: "Khám phá 11 điểm cầu & lọc 3 vùng văn hóa (Mục II)",
    icon: MapPin,
  },
  {
    href: "/bao-tang",
    label: "Bảo Tàng Hiện Vật Số Hóa",
    subLabel: "Kho 72+ Hiện vật & 6 Nhóm Giá trị Số hóa (Mục VI)",
    icon: Layers,
  },
  {
    href: "/nhiem-vu",
    label: "Góc Nhiệm Vụ & Trò Chơi",
    subLabel: "Trắc nghiệm, Bài Chòi, Ví Giặm & Huy hiệu (Mục V)",
    icon: Trophy,
  },
  {
    href: "/gioi-thieu",
    label: "Giới Thiệu Dự Án Hồn Việt",
    subLabel: "Thông điệp dự án & bảng tổng hợp 11 không gian văn hóa",
    icon: Landmark,
  },
  {
    href: "/admin",
    label: "Trang Quản Trị Viên (Admin)",
    subLabel: "Cập nhật ảnh thật, video và dữ liệu di sản vào MongoDB",
    icon: ShieldCheck,
  },
];

export function MainHeader() {
  const pathname = usePathname();
  const {
    discoveredArtifacts,
    dbStats,
    score,
    audioEnabled,
    toggleAudio,
    musicEnabled,
    toggleMusic,
  } = useHeritage();

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-slate-950/85 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.16)] backdrop-blur-xl sm:px-6 lg:px-8 select-none">
      {/* Left: Back to Home + Brand */}
      <div className="flex items-center gap-3 sm:gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-2.5 py-2 text-[11px] font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-300 sm:gap-2 sm:px-3.5 sm:text-xs whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.4]" />
          <span className="hidden sm:inline">Quay về Trang chủ 3D</span>
          <span className="sm:hidden">Trang chủ</span>
        </Link>

        <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center font-display font-bold text-sm">
            HV
          </div>
          <div>
            <div className="font-display font-bold text-sm text-white leading-none">
              HỒN VIỆT 3D
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Hành trình đánh thức di sản
            </div>
          </div>
        </div>
      </div>

      {/* Right: Student Stats + Audio + 3-Line Menu Button */}
      <div className="relative flex items-center gap-2.5">
        <div className="hidden md:flex items-center gap-2.5 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-1.5 text-xs whitespace-nowrap">
          <span className="text-slate-400">Tiến độ:</span>
          <strong className="text-emerald-400">{discoveredArtifacts.length}/{dbStats.artifactCount}</strong>
          <span className="text-slate-700">•</span>
          <strong className="text-amber-400">{score} điểm</strong>
        </div>

        <button
          onClick={toggleMusic}
          title={musicEnabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
          aria-label={musicEnabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
          className="relative w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center transition-colors"
        >
          <Music2 className={`w-4 h-4 ${musicEnabled ? "text-amber-400" : "text-slate-500"}`} />
          {!musicEnabled && <span className="absolute h-[1.5px] w-5 rotate-45 rounded bg-slate-400" />}
        </button>

        <button
          onClick={toggleAudio}
          title={audioEnabled ? "Tắt âm thanh hiệu ứng" : "Bật âm thanh hiệu ứng"}
          className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-200 transition-colors"
        >
          {audioEnabled ? (
            <Volume2 className="w-4 h-4 text-amber-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Nút 3 gạch bên góc phải */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          title="Mở Menu các trang"
          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
            menuOpen
              ? "bg-amber-400 border-amber-400 text-slate-950"
              : "bg-slate-900 hover:bg-amber-400 border-slate-700 hover:border-amber-400 text-white hover:text-slate-950"
          }`}
        >
          {menuOpen ? (
            <X className="w-5 h-5 stroke-[2.2]" />
          ) : (
            <Menu className="w-5 h-5 stroke-[2.2]" />
          )}
        </button>

        {/* Menu xổ xuống khi bấm nút 3 gạch */}
        {menuOpen && (
          <div className="absolute right-0 top-12 w-80 bg-slate-900 border border-white/20 rounded-2xl p-3 shadow-2xl space-y-1.5 text-left z-50">
            <div className="px-2 pb-1.5 border-b border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Chuyển nhanh giữa các trang
              </span>
            </div>

            {NAV_PAGES.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-colors ${
                    isActive
                      ? "bg-amber-400/15 border-amber-400 text-white"
                      : "bg-slate-800/40 hover:bg-slate-800 border-transparent text-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-amber-400 text-slate-950"
                          : "bg-slate-800 text-amber-400"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="text-xs font-bold text-white truncate">
                        {item.label}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {item.subLabel}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
