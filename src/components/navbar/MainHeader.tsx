"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import {
  ArrowLeft,
  ChevronRight,
  Compass,
  Landmark,
  Layers,
  MapPin,
  Menu,
  MessageSquareHeart,
  Music2,
  Trophy,
  UserCheck,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { FeedbackSurveyModal } from "@/components/survey/FeedbackSurveyCard";
import { LearnerProfileModal } from "@/components/quests/LearnerProfileModal";

const NAV_PAGES = [
  {
    href: "/",
    label: "Toàn Cảnh Di Sản – 11 Địa Phương",
    subLabel: "Không gian danh lam thắng cảnh & hiện vật tương tác",
    icon: Compass,
  },
  {
    href: "/ban-do",
    label: "Bản Đồ Hành Trình Di Sản",
    subLabel: "Khám phá 11 điểm cầu & lọc 3 vùng văn hóa",
    icon: MapPin,
  },
  {
    href: "/bao-tang",
    label: "Bảo Tàng Hiện Vật Số Hóa",
    subLabel: "Kho 72+ Hiện vật & 6 Nhóm Giá trị Số hóa",
    icon: Layers,
  },
  {
    href: "/nhiem-vu",
    label: "Góc Nhiệm Vụ & Trò Chơi",
    subLabel: "Trắc nghiệm, Bài Chòi, Ví Giặm & Huy hiệu",
    icon: Trophy,
  },
  {
    href: "/gioi-thieu",
    label: "Giới Thiệu Dự Án Hồn Việt",
    subLabel: "Thông điệp dự án & bảng tổng hợp 11 không gian",
    icon: Landmark,
  },
];

export function MainHeader() {
  const pathname = usePathname();
  const {
    discoveredArtifacts,
    dbStats,
    score,
    learnerName,
    audioEnabled,
    toggleAudio,
    siteMusicAllowed,
    siteMusicTitle,
    musicEnabled,
    toggleMusic,
  } = useHeritage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
    <header className="sticky top-0 z-40 flex h-14 select-none items-center justify-between border-b border-white/10 bg-slate-950/90 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.16)] backdrop-blur-xl sm:h-16 sm:px-6 lg:px-8">
      {/* Left: Back to Home + Brand */}
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-400 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-300 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs"
        >
          <ArrowLeft className="h-4 w-4 stroke-[2.4]" />
          <span className="hidden sm:inline">Quay về Trang chủ 3D</span>
          <span className="sm:hidden">Trang chủ</span>
        </Link>

        <span className="truncate font-display text-xs font-bold tracking-wide text-amber-200 sm:hidden">
          HỒN VIỆT 3D
        </span>

        <div className="hidden items-center gap-2.5 border-l border-slate-800 pl-3 sm:flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/15 font-display text-sm font-bold text-amber-300">
            HV
          </div>
          <div>
            <div className="font-display text-sm font-bold leading-none text-white">
              HỒN VIỆT 3D
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              Hành trình đánh thức di sản
            </div>
          </div>
        </div>
      </div>

      {/* Right: Student Stats + Audio + 3-Line Menu Button */}
      <div className="relative flex shrink-0 items-center gap-2">
        <div className="hidden items-center gap-2.5 whitespace-nowrap rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs md:flex">
          <span className="text-slate-400">Tiến độ:</span>
          <strong className="text-emerald-400">
            {discoveredArtifacts.length}/{dbStats.artifactCount}
          </strong>
          <span className="text-slate-700">•</span>
          <strong className="text-amber-400">{score} điểm</strong>
        </div>

        <button
          type="button"
          onClick={() => setProfileOpen(true)}
          title={
            learnerName
              ? `Hồ sơ đang lưu: ${learnerName} (Bấm để quản lý / đổi người)`
              : "Ghi danh Họ tên & tạo mã PIN 4 số để lưu tiến độ học tập"
          }
          className={`hidden h-9 max-w-[11rem] items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors sm:inline-flex ${
            learnerName
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
              : "border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-400/50 hover:text-amber-200"
          }`}
        >
          {learnerName ? (
            <>
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
              <span className="truncate">{learnerName}</span>
            </>
          ) : (
            <>
              <UserPlus className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>Hồ sơ</span>
            </>
          )}
        </button>

        {siteMusicAllowed && (
          <button
            onClick={toggleMusic}
            title={
              musicEnabled
                ? `Tắt nhạc nền${siteMusicTitle ? ` (${siteMusicTitle})` : ""}`
                : `Bật nhạc nền${siteMusicTitle ? ` (${siteMusicTitle})` : ""}`
            }
            aria-label={musicEnabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
            className="relative hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 transition-colors hover:bg-slate-800 sm:flex"
          >
            <Music2 className={`h-4 w-4 ${musicEnabled ? "text-amber-400" : "text-slate-500"}`} />
            {!musicEnabled && <span className="absolute h-[1.5px] w-5 rotate-45 rounded bg-slate-400" />}
          </button>
        )}

        <button
          onClick={toggleAudio}
          title={audioEnabled ? "Tắt âm thanh hiệu ứng" : "Bật âm thanh hiệu ứng"}
          aria-label={audioEnabled ? "Tắt âm thanh hiệu ứng" : "Bật âm thanh hiệu ứng"}
          className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-200 transition-colors hover:bg-slate-800 sm:flex"
        >
          {audioEnabled ? (
            <Volume2 className="h-4 w-4 text-amber-400" />
          ) : (
            <VolumeX className="h-4 w-4 text-slate-500" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setSurveyOpen(true)}
          title="Đánh giá trải nghiệm Hồn Việt 3D"
          className="hidden h-9 items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-400 hover:text-slate-950 sm:inline-flex"
        >
          <MessageSquareHeart className="h-4 w-4" />
          <span>Đánh giá</span>
        </button>

        {/* Nút 3 gạch bên góc phải */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          title="Mở Menu các trang"
          aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={menuOpen}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${menuOpen
            ? "border-amber-400 bg-amber-400 text-slate-950"
            : "border-slate-700 bg-slate-900 text-white hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
            }`}
        >
          {menuOpen ? (
            <X className="h-5 w-5 stroke-[2.2]" />
          ) : (
            <Menu className="h-5 w-5 stroke-[2.2]" />
          )}
        </button>

        {/* Lớp nền đóng nhanh menu */}
        {menuOpen && (
          <div
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/40 sm:bg-transparent"
          />
        )}

        {/* Menu xổ xuống khi bấm nút 3 gạch */}
        {menuOpen && (
          <div className="chat-pop absolute right-0 top-11 z-50 w-[min(20rem,calc(100vw-1.5rem))] space-y-1.5 rounded-2xl border border-white/20 bg-slate-900 p-3 text-left shadow-2xl sm:top-12">
            {/* Thống kê & Bật/tắt âm thanh gọn trong menu trên di động */}
            <div className="mb-2 space-y-2 border-b border-slate-800 pb-2.5 md:hidden">
              <div className="flex items-center justify-between rounded-xl bg-slate-950/70 px-3 py-2 text-xs">
                <span className="text-slate-400">
                  Đã mở:{" "}
                  <strong className="text-emerald-400">
                    {discoveredArtifacts.length}/{dbStats.artifactCount}
                  </strong>
                </span>
                <strong className="text-amber-400">{score} điểm</strong>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setProfileOpen(true);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-200"
              >
                <span className="truncate">
                  {learnerName
                    ? `👤 Hồ sơ: ${learnerName}`
                    : "👤 Ghi danh / Mở lại hồ sơ (PIN)"}
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              </button>
              <div className="grid grid-cols-2 gap-1.5 sm:hidden">
                {siteMusicAllowed && (
                  <button
                    type="button"
                    onClick={toggleMusic}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold ${musicEnabled
                      ? "border-amber-400/35 bg-amber-400/15 text-amber-200"
                      : "border-slate-800 bg-slate-950/60 text-slate-400"
                      }`}
                  >
                    <Music2 className="h-3.5 w-3.5" />
                    Nhạc: {musicEnabled ? "Bật" : "Tắt"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleAudio}
                  className={`${siteMusicAllowed ? "" : "col-span-2 "}flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold ${audioEnabled
                    ? "border-amber-400/35 bg-amber-400/15 text-amber-200"
                    : "border-slate-800 bg-slate-950/60 text-slate-400"
                    }`}
                >
                  {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  Âm: {audioEnabled ? "Bật" : "Tắt"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-slate-800 px-2 pb-1.5">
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
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition-colors sm:py-2.5 ${isActive
                    ? "border-amber-400 bg-amber-400/15 text-white"
                    : "border-transparent bg-slate-800/40 text-slate-200 hover:bg-slate-800"
                    }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${isActive
                        ? "bg-amber-400 text-slate-950"
                        : "bg-slate-800 text-amber-400"
                        }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="truncate text-xs font-bold text-white">
                        {item.label}
                      </div>
                      <div className="hidden truncate text-[10px] text-slate-400 sm:block">
                        {item.subLabel}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSurveyOpen(true);
              }}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-2 text-left transition-colors hover:bg-amber-400/25 sm:py-2.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-slate-950">
                  <MessageSquareHeart className="h-4 w-4" />
                </div>
                <div className="min-w-0 text-left">
                  <div className="truncate text-xs font-bold text-amber-100">
                    Đánh Giá Trải Nghiệm (15s)
                  </div>
                  <div className="hidden truncate text-[10px] text-amber-200/75 sm:block">
                    Gửi phản hồi thực nghiệm phục vụ đề tài KHKT
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-amber-300" />
            </button>
          </div>
        )}
      </div>
    </header>
    <FeedbackSurveyModal
      open={surveyOpen}
      onClose={() => setSurveyOpen(false)}
    />
    <LearnerProfileModal
      open={profileOpen}
      onClose={() => setProfileOpen(false)}
    />
    </>
  );
}
