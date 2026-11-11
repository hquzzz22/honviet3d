"use client";

import React, { useEffect } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { OVERVIEW_HERO_IMAGE } from "@/lib/landmark-images";
import { ArrowRight, Music2, VolumeX } from "lucide-react";

/** Họa tiết mặt trống đồng Đông Sơn (SVG nhẹ, không cần tải ảnh). */
function DongSonDrum({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 14 }, (_, i) => (i * 360) / 14);
  const birds = Array.from({ length: 10 }, (_, i) => (i * 360) / 10);
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <circle cx="200" cy="200" r="196" stroke="#e0b252" strokeWidth="2" />
      <circle cx="200" cy="200" r="184" stroke="#e0b252" strokeWidth="1" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="160" stroke="#e0b252" strokeWidth="1.5" />
      {/* Vành chim Lạc bay */}
      {birds.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 52 q10 -6 22 -2 q-8 2 -12 8 q10 0 18 6 q-14 -2 -22 2 q-4 -8 -6 -14z"
            fill="#e0b252"
            fillOpacity="0.55"
          />
        </g>
      ))}
      <circle cx="200" cy="200" r="128" stroke="#e0b252" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="200" cy="200" r="110" stroke="#e0b252" strokeWidth="1.5" />
      {/* Vòng hoa văn chữ S */}
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 15} 200 200)`}>
          <path d="M200 96 c4 -4 8 0 4 4 c-4 4 0 8 4 4" stroke="#e0b252" strokeWidth="1.2" />
        </g>
      ))}
      <circle cx="200" cy="200" r="78" stroke="#e0b252" strokeWidth="1.2" />
      {/* Ngôi sao trung tâm 14 cánh */}
      {rays.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path d="M200 132 L208 188 L192 188 Z" fill="#e0b252" fillOpacity="0.7" />
        </g>
      ))}
      <circle cx="200" cy="200" r="16" fill="#e0b252" fillOpacity="0.8" />
    </svg>
  );
}

export function IntroSplash() {
  const { introOpen, closeIntro, lowSpecMode } = useHeritage();

  // Khóa cuộn trang nền khi đang mở màn giới thiệu
  useEffect(() => {
    if (!introOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") closeIntro(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [introOpen, closeIntro]);

  if (!introOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      className="intro-splash fixed inset-0 z-[80] overflow-y-auto bg-[#0c0a09] text-white"
    >
      {/* Nền: ảnh toàn cảnh miền Trung – Tây Nguyên làm mờ */}
      <div className="pointer-events-none fixed inset-0">
        <img
          src={OVERVIEW_HERO_IMAGE}
          alt=""
          className="h-full w-full scale-105 object-cover opacity-45 blur-[3px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,10,9,0.55)_0%,rgba(12,10,9,0.92)_70%)]" />
        <div className="absolute inset-x-0 top-0 h-2 heritage-brocade-strip opacity-90" />
        <div className="absolute inset-x-0 bottom-0 h-2 heritage-brocade-strip opacity-90" />
        <DongSonDrum
          className={`absolute left-1/2 top-1/2 h-[min(140vw,900px)] w-[min(140vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.13] ${
            lowSpecMode ? "" : "animate-spin-slow"
          }`}
        />
      </div>

      {/* Nội dung */}
      <div className="relative flex min-h-full items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-3xl text-center">
          <div className="intro-line mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-black/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-amber-200 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            Dự án Khoa học Kỹ thuật
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          </div>

          <h1
            id="intro-title"
            className="intro-line font-display text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl"
            style={{ animationDelay: "0.15s" }}
          >
            <span className="bg-gradient-to-b from-[#fff3d1] via-[#f6d586] to-[#c8922f] bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(224,178,82,0.35)]">
              Hồn Việt
            </span>
            <span className="mt-2 block text-base font-bold tracking-[0.12em] text-amber-50/90 sm:text-2xl">
              Hành trình khám phá Miền Trung và Tây Nguyên
            </span>
          </h1>

          <div
            className="intro-line mx-auto my-6 flex items-center justify-center gap-3"
            style={{ animationDelay: "0.35s" }}
          >
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-amber-300/70 sm:w-24" />
            <span className="h-2 w-2 rotate-45 border border-amber-300" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-amber-300/70 sm:w-24" />
          </div>

          <div
            className="intro-line mx-auto max-w-2xl space-y-4 rounded-3xl border border-amber-200/15 bg-black/35 p-5 text-left text-sm leading-relaxed text-stone-200 shadow-[0_20px_70px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-7 sm:text-[15px] sm:leading-7"
            style={{ animationDelay: "0.55s" }}
          >
            <p>
              <strong className="text-amber-200">Hồn Việt 3D</strong> là nền tảng trải nghiệm và
              tương tác số do <strong className="text-white">Huỳnh Ngọc Duy</strong> và{" "}
              <strong className="text-white">Phạm Nguyễn Bảo Hân</strong>, học sinh{" "}
              <strong className="text-amber-200">Trường THPT Kon Tum</strong>, xây dựng với mong
              muốn đưa những giá trị văn hóa truyền thống đến gần hơn với thế hệ trẻ.
            </p>
            <p>
              Thông qua công nghệ 3D và các hình thức khám phá trực quan, dự án mở ra hành trình tìm
              hiểu những lễ hội, phong tục và nét đẹp văn hóa đặc sắc của miền Trung và Tây Nguyên.
              Qua đó, góp phần lan tỏa tình yêu di sản, nâng cao ý thức bảo tồn và phát huy bản sắc
              văn hóa dân tộc trong thời đại số.
            </p>
          </div>

          <p
            className="intro-line mt-6 font-display text-lg font-semibold italic text-amber-200 sm:text-2xl"
            style={{ animationDelay: "0.8s" }}
          >
            “Hồn Việt 3D – Chạm vào di sản, kết nối những giá trị trường tồn!”
          </p>

          <div
            className="intro-line mt-8 flex flex-col items-center gap-3"
            style={{ animationDelay: "1s" }}
          >
            <button
              type="button"
              autoFocus
              onClick={() => closeIntro(true)}
              className="group inline-flex items-center gap-3 rounded-2xl border border-amber-100/50 bg-gradient-to-r from-[#f6d586] via-[#e0b252] to-[#c8922f] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-[#1a120a] shadow-[0_10px_40px_rgba(224,178,82,0.35)] transition hover:brightness-110 sm:text-base"
            >
              <Music2 className="h-5 w-5" />
              Bước vào hành trình
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => closeIntro(false)}
              className="inline-flex items-center gap-1.5 text-xs text-stone-400 underline-offset-4 transition hover:text-amber-200 hover:underline"
            >
              <VolumeX className="h-3.5 w-3.5" /> Vào không có nhạc nền
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

