"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { RegionFilterId } from "@/types/heritage";
import { getProvinceImage } from "@/lib/landmark-images";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Landmark,
  Layers,
  MapPin,
  Mountain,
  Sparkles,
  Waves,
} from "lucide-react";

export function InteractiveMapSection() {
  const router = useRouter();
  const {
    provinces,
    activeProvince,
    selectProvince,
    discoveredArtifacts,
  } = useHeritage();

  const [regionFilter, setRegionFilter] = useState<RegionFilterId>("all");
  const [showMobileMap, setShowMobileMap] = useState<boolean>(false);

  const filteredProvinces = provinces.filter((p) =>
    regionFilter === "all" ? true : p.filterGroup === regionFilter
  );

  const handleGoToProvinceHome = (provinceId: string) => {
    // true = mở thẳng không gian của tỉnh ở trang chủ (không dừng ở toàn cảnh)
    selectProvince(provinceId, true);
    router.push("/");
  };

  return (
    <div className="space-y-5 sm:space-y-8 select-none">
      {/* 1. Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
          <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
          <span>Hành Trình Di Sản • 11 Địa Phương</span>
        </div>
        <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Khám Phá 11 Vùng Đất Di Sản
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Chiêm ngưỡng danh lam thắng cảnh thực tế, không gian lễ hội đặc trưng và hệ thống hiện vật văn hóa tiêu biểu của từng địa phương.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* ====================================================================
            2. CỘT TRÁI: BẢN ĐỒ VIỆT NAM TƯƠNG TÁC (MẶC ĐỊNH THU GỌN TRÊN DI ĐỘNG)
            ==================================================================== */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-slate-900/90 border border-white/10 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setShowMobileMap((prev) => !prev)}
            aria-expanded={showMobileMap}
            className="flex w-full items-center justify-between lg:pointer-events-none"
          >
            <h2 className="font-display text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Bản Đồ Tương Tác</span>
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                11 Điểm Cầu
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 lg:hidden">
                {showMobileMap ? (
                  <>
                    <span>Ẩn</span>
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Xem</span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </span>
            </div>
          </button>

          <div
            className={`${
              showMobileMap ? "mt-3.5 block border-t border-white/10 pt-3.5" : "hidden"
            } lg:mt-3.5 lg:block lg:border-t lg:border-white/10 lg:pt-3.5`}
          >
            <div className="relative w-full h-[420px] sm:h-[520px] rounded-2xl bg-gradient-to-b from-[#090d13] via-[#0d141f] to-[#090d13] border border-white/10 flex items-center justify-center overflow-hidden shadow-inner">
            {/* Background Grid Coordinates */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(#e0b252 1px, transparent 1px), radial-gradient(#e0b252 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                backgroundPosition: "0 0, 12px 12px",
              }}
            />

            <svg
              viewBox="0 0 360 520"
              className="w-full h-full relative z-10"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Vùng biển Đông phủ màu dịu */}
              <defs>
                <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#0b1726" stopOpacity="0.05" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Dải đất liền miền Trung & Tây Nguyên */}
              <path
                d="M115,35 Q165,55 155,115 L165,165 L180,225 L225,275 L255,345 L268,405 L215,465 L175,445 L195,380 L185,310 L145,235 L125,165 L105,95 Z"
                fill="rgba(224, 178, 82, 0.08)"
                stroke="rgba(224, 178, 82, 0.55)"
                strokeWidth="2"
                strokeLinejoin="round"
                filter="url(#glow)"
              />

              {/* Quần đảo Hoàng Sa (Việt Nam) */}
              <g transform="translate(290, 240)">
                <circle cx="0" cy="0" r="4.5" fill="#e0b252" className="animate-pulse" />
                <circle cx="9" cy="5" r="3" fill="#e0b252" />
                <circle cx="-6" cy="7" r="3" fill="#e0b252" />
                <text
                  x="0"
                  y="20"
                  textAnchor="middle"
                  fill="#f6d586"
                  fontSize="10"
                  fontWeight="700"
                >
                  QĐ. Hoàng Sa
                </text>
                <text
                  x="0"
                  y="30"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="8"
                  fontWeight="600"
                >
                  (Việt Nam)
                </text>
              </g>

              {/* Quần đảo Trường Sa (Việt Nam) */}
              <g transform="translate(300, 430)">
                <circle cx="0" cy="0" r="4.5" fill="#e0b252" className="animate-pulse" />
                <circle cx="9" cy="-4" r="3" fill="#e0b252" />
                <circle cx="-7" cy="6" r="3" fill="#e0b252" />
                <text
                  x="0"
                  y="20"
                  textAnchor="middle"
                  fill="#f6d586"
                  fontSize="10"
                  fontWeight="700"
                >
                  QĐ. Trường Sa
                </text>
                <text
                  x="0"
                  y="30"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="8"
                  fontWeight="600"
                >
                  (Việt Nam)
                </text>
              </g>

              {/* Đường nối hành trình nét đứt mềm mại */}
              <polyline
                points={provinces
                  .map((p) => `${p.mapCoords.x},${p.mapCoords.y}`)
                  .join(" ")}
                fill="none"
                stroke="rgba(224, 178, 82, 0.35)"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />

              {/* 11 Điểm ghim tương tác */}
              {provinces.map((p) => {
                const isSelected = p.id === activeProvince.id;
                const pinColor = p.isPilot
                  ? "#ef4444"
                  : isSelected
                  ? "#fbbf24"
                  : "#e0b252";

                return (
                  <g
                    key={p.id}
                    transform={`translate(${p.mapCoords.x}, ${p.mapCoords.y})`}
                    onClick={() => handleGoToProvinceHome(p.id)}
                    className="cursor-pointer group"
                  >
                    {/* Pulsing halo */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isSelected || p.isPilot ? 15 : 10}
                      fill={pinColor}
                      opacity={isSelected ? "0.4" : "0.2"}
                      className="animate-ping"
                    />

                    {/* Pin center */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isSelected ? 7 : 5}
                      fill={pinColor}
                      stroke="#0f172a"
                      strokeWidth="2"
                      className="transition-transform group-hover:scale-125"
                    />

                    {/* Label */}
                    <text
                      x="11"
                      y="4"
                      fill={isSelected ? "#fbbf24" : "#ffffff"}
                      fontSize={isSelected ? "11.5" : "10"}
                      fontWeight={isSelected || p.isPilot ? "700" : "500"}
                      className="transition-colors group-hover:fill-amber-300 pointer-events-none drop-shadow"
                    >
                      {p.order}. {p.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Hint ở chân bản đồ */}
            <div className="absolute bottom-2.5 inset-x-3 text-center pointer-events-none">
              <span className="text-[10px] text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur">
                💡 Nhấn vào điểm ghim để mở không gian địa phương
              </span>
            </div>
            </div>
          </div>
        </aside>

        {/* ====================================================================
            3. CỘT PHẢI: BỘ LỌC HIỆN ĐẠI & DANH SÁCH THẺ TỈNH BẰNG ẢNH THỰC TẾ
            ==================================================================== */}
        <div className="lg:col-span-8 space-y-4 sm:space-y-5 min-w-0">
          {/* Modern Filter Pills (1 hàng vuốt ngang gọn trên di động) */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {[
              {
                id: "all",
                label: "Tất cả 11 Địa phương",
                shortLabel: "Tất cả (11)",
                icon: Layers,
              },
              {
                id: "tay-nguyen",
                label: "Tây Nguyên & Miền núi (4)",
                shortLabel: "Tây Nguyên (4)",
                icon: Mountain,
              },
              {
                id: "bac-trung-bo",
                label: "Bắc Trung Bộ & Cố Đô (5)",
                shortLabel: "Bắc Trung Bộ (5)",
                icon: Landmark,
              },
              {
                id: "nam-trung-bo",
                label: "Duyên hải Nam Trung Bộ (2)",
                shortLabel: "Nam Trung Bộ (2)",
                icon: Waves,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setRegionFilter(tab.id as RegionFilterId)}
                  className={`shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 rounded-xl text-xs font-semibold border transition-all ${
                    active
                      ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-500/10 font-bold"
                      : "bg-slate-900/80 border-white/10 text-slate-300 hover:border-amber-300/40 hover:bg-slate-800"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-slate-950" : "text-amber-400"}`} />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Grid of Province Cards With Real Landscape Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProvinces.map((p) => {
              const discoveredCount = p.objects.filter((o) =>
                discoveredArtifacts.includes(o.id)
              ).length;
              const isSelected = p.id === activeProvince.id;
              const provinceImage = getProvinceImage(p.id, p.heroImage);
              const progressPercent = Math.round(
                (discoveredCount / Math.max(1, p.objects.length)) * 100
              );

              return (
                <article
                  id={`province-card-${p.id}`}
                  key={p.id}
                  onClick={() => handleGoToProvinceHome(p.id)}
                  className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col bg-slate-900/90 shadow-xl ${
                    isSelected
                      ? "border-amber-400 ring-2 ring-amber-400/30 -translate-y-1"
                      : "border-white/10 hover:border-amber-400/50 hover:-translate-y-1"
                  }`}
                >
                  {/* REAL LANDMARK HERO PHOTO (Từng tỉnh có hình ảnh thực tế sắc nét) */}
                  <div className="h-40 sm:h-48 relative overflow-hidden bg-slate-950">
                    <img
                      src={provinceImage}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                      {p.isPilot ? (
                        <span className="inline-flex items-center gap-1 bg-red-600/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-red-400/40 shadow">
                          <Sparkles className="w-3 h-3" />
                          <span>Mẫu KHKT Trọng Tâm</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-black/60 text-amber-300 border border-white/15 backdrop-blur-md">
                          #{p.order < 10 ? `0${p.order}` : p.order}
                        </span>
                      )}

                      <span className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-black/60 text-slate-200 border border-white/15 backdrop-blur-md">
                        {p.objects.length} di sản số hóa
                      </span>
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-2.5 inset-x-3.5 z-10 flex items-end justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block mb-0.5">
                          {p.subRegion.split("(")[0].trim()}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                          {p.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Card Content & Cultural Meaning */}
                  <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="text-xs font-semibold text-amber-200/90 line-clamp-1">
                        {p.spaceTitle}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {p.summary}
                      </p>

                      {/* Mini Tags: Hiện vật tiêu biểu của tỉnh (ẩn trên màn hình nhỏ cho gọn) */}
                      <div className="hidden sm:flex flex-wrap gap-1.5 pt-2">
                        {p.objects.slice(0, 3).map((obj) => (
                          <span
                            key={obj.id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] text-slate-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            <span className="truncate max-w-[130px]">{obj.name}</span>
                          </span>
                        ))}
                        {p.objects.length > 3 && (
                          <span className="text-[10px] text-slate-500 self-center">
                            +{p.objects.length - 3} nữa
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Progress Bar & Action Buttons */}
                    <div className="space-y-3 pt-3 border-t border-white/10">
                      {/* Mini Progress */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">Tiến độ khám phá:</span>
                          <strong className="text-amber-300 font-semibold">
                            {discoveredCount}/{p.objects.length} ({progressPercent}%)
                          </strong>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* Single Primary Action Button: Khám phá toàn cảnh tỉnh */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGoToProvinceHome(p.id);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md transition"
                      >
                        <Compass className="w-4 h-4" />
                        <span>Khám Phá Toàn Cảnh {p.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-auto" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
