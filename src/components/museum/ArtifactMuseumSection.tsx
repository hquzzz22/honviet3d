"use client";

import React, { useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { SIX_VALUE_GROUPS } from "@/data/characters";
import { HeritageCategoryId } from "@/types/heritage";
import { getArtifactPhoto } from "@/lib/landmark-images";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import {
  Compass,
  Filter,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";

export function ArtifactMuseumSection() {
  const { provinces, discoveredArtifacts, openArtifactModal } = useHeritage();
  const [categoryFilter, setCategoryFilter] = useState<
    HeritageCategoryId | "all"
  >("all");
  const [provinceFilter, setProvinceFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const allArtifacts = provinces.flatMap((prov) =>
    prov.objects.map((obj) => ({ obj, prov }))
  );

  const filtered = allArtifacts.filter(({ obj, prov }) => {
    const matchCategory =
      categoryFilter === "all" || obj.category === categoryFilter;
    const matchProvince =
      provinceFilter === "all" || prov.id === provinceFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      obj.name.toLowerCase().includes(q) ||
      prov.name.toLowerCase().includes(q) ||
      obj.culturalMeaning.toLowerCase().includes(q);
    return matchCategory && matchProvince && matchQuery;
  });

  return (
    <div className="space-y-5 sm:space-y-8 select-none">
      {/* 1. Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
          <span>Kho Di Sản Số Hóa • 6 Nhóm Giá Trị</span>
        </div>
        <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Bảo Tàng Hiện Vật Số
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Tra cứu toàn bộ {allArtifacts.length} hiện vật, kiến trúc, trang phục và tri thức dân gian của 11 địa phương được lưu trữ và số hóa bài bản.
        </p>
      </div>

      {/* 2A. Bộ lọc 6 nhóm giá trị dạng dải nút vuốt ngang 1 hàng trên di động (< 640px) */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:hidden">
        <button
          type="button"
          onClick={() => setCategoryFilter("all")}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            categoryFilter === "all"
              ? "border-amber-300 bg-amber-400 font-bold text-slate-950"
              : "border-white/10 bg-slate-900/85 text-slate-300"
          }`}
        >
          <Layers className="h-3.5 w-3.5 shrink-0" />
          <span>Tất cả ({allArtifacts.length})</span>
        </button>
        {SIX_VALUE_GROUPS.map((group) => {
          const active = categoryFilter === group.id;
          const groupCount = allArtifacts.filter(({ obj }) => obj.category === group.id).length;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setCategoryFilter(group.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                active
                  ? "border-amber-300 bg-amber-400 font-bold text-slate-950"
                  : "border-white/10 bg-slate-900/85 text-slate-300"
              }`}
            >
              <ModernCategoryIcon category={group.id} className="h-3.5 w-3.5 shrink-0" />
              <span>
                {group.name} ({groupCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* 2B. Six Value Groups Filter Grid trên máy tính bảng & máy tính (>= 640px) */}
      <div className="hidden sm:grid sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        <button
          onClick={() => setCategoryFilter("all")}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            categoryFilter === "all"
              ? "bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/15"
              : "bg-slate-900/80 border-white/10 hover:border-amber-400/40 text-slate-300"
          }`}
        >
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
              categoryFilter === "all"
                ? "bg-slate-950 text-amber-400"
                : "bg-white/[0.06] text-amber-300 border border-white/10"
            }`}
          >
            <Layers className="w-4 h-4" />
          </div>
          <div
            className={`font-display text-sm font-bold truncate ${
              categoryFilter === "all" ? "text-slate-950" : "text-white"
            }`}
          >
            Tất cả ({allArtifacts.length})
          </div>
          <p
            className={`text-[10px] mt-0.5 truncate ${
              categoryFilter === "all" ? "text-slate-800" : "text-slate-400"
            }`}
          >
            6 Nhóm di sản
          </p>
        </button>

        {SIX_VALUE_GROUPS.map((group) => {
          const active = categoryFilter === group.id;
          const groupCount = allArtifacts.filter(
            ({ obj }) => obj.category === group.id
          ).length;

          return (
            <button
              key={group.id}
              onClick={() => setCategoryFilter(group.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                active
                  ? "bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/15"
                  : "bg-slate-900/80 border-white/10 hover:border-amber-400/40 text-slate-300"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
                  active
                    ? "bg-slate-950 text-amber-400"
                    : "bg-white/[0.06] text-amber-300 border border-white/10"
                }`}
              >
                <ModernCategoryIcon category={group.id} className="w-4 h-4" />
              </div>
              <div
                className={`font-display text-sm font-bold truncate ${
                  active ? "text-slate-950" : "text-white"
                }`}
              >
                {group.name}
              </div>
              <p
                className={`text-[10px] mt-0.5 truncate ${
                  active ? "text-slate-800" : "text-slate-400"
                }`}
              >
                {groupCount} hiện vật
              </p>
            </button>
          );
        })}
      </div>

      {/* 3. Combined Search & Province Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 max-w-4xl mx-auto items-center">
        {/* Lọc theo Tỉnh thành */}
        <div className="relative w-full sm:w-64">
          <MapPin className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={provinceFilter}
            onChange={(e) => setProvinceFilter(e.target.value)}
            className="w-full bg-slate-900/90 border border-white/15 rounded-xl pl-10 pr-8 py-2.5 sm:py-3 text-base sm:text-xs font-semibold text-white focus:outline-none focus:border-amber-400 appearance-none shadow-sm cursor-pointer"
          >
            <option value="all">Tất cả 11 Địa phương</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.order}. {p.name} ({p.objects.length})
              </option>
            ))}
          </select>
          <Filter className="w-3.5 h-3.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Ô tìm kiếm theo tên hoặc nội dung */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-amber-400 absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm hiện vật (VD: Cồng chiêng, Nhà rông, Bài Chòi...)"
            className="w-full bg-slate-900/90 border border-white/15 rounded-xl pl-10 sm:pl-11 pr-12 py-2.5 sm:py-3 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Xóa
            </button>
          )}
        </div>
      </div>

      {/* Kết quả tìm kiếm đếm */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Hiển thị <strong className="text-amber-300">{filtered.length}</strong> hiện vật
          {categoryFilter !== "all" || provinceFilter !== "all" || searchQuery
            ? " (đã áp dụng bộ lọc)"
            : ""}
        </span>
        {(categoryFilter !== "all" || provinceFilter !== "all" || searchQuery) && (
          <button
            onClick={() => {
              setCategoryFilter("all");
              setProvinceFilter("all");
              setSearchQuery("");
            }}
            className="text-amber-400 hover:underline"
          >
            Đặt lại bộ lọc
          </button>
        )}
      </div>

      {/* 4. Artifacts Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center space-y-3 bg-slate-900/40 rounded-3xl border border-white/10">
          <Compass className="w-10 h-10 text-amber-400/50 mx-auto" />
          <p className="text-slate-300 font-semibold text-sm">
            Không tìm thấy hiện vật nào phù hợp với bộ lọc hiện tại.
          </p>
          <button
            onClick={() => {
              setCategoryFilter("all");
              setProvinceFilter("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition"
          >
            Xem toàn bộ hiện vật
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(({ obj, prov }) => {
            const isUnlocked = discoveredArtifacts.includes(obj.id);
            const photoUrl = getArtifactPhoto(
              obj.id,
              obj.visualType,
              prov.id,
              obj.imageUrl
            );

            return (
              <div
                key={obj.id}
                onClick={() => openArtifactModal(obj, prov)}
                className="group rounded-xl sm:rounded-2xl bg-slate-900/90 border border-white/10 hover:border-amber-400/60 transition-all duration-300 cursor-pointer flex flex-col overflow-hidden shadow-xl hover:-translate-y-1"
              >
                {/* Image Banner */}
                <div className="h-28 sm:h-48 bg-slate-950 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={photoUrl}
                    alt={obj.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-2 inset-x-2 sm:top-3 sm:inset-x-3 flex items-center justify-between gap-1 pointer-events-none">
                    <span className="truncate text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 rounded-full bg-black/65 text-amber-300 border border-white/15 backdrop-blur-md">
                      {prov.id === "thanh-pho-hue" ? "TP. Huế" : prov.name}
                    </span>

                    {obj.imageUrl ? (
                      <span className="hidden sm:inline-block text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/90 text-white shadow">
                        ✓ Ảnh thực tế
                      </span>
                    ) : (
                      <span
                        className={`text-[9px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full backdrop-blur-md ${
                          isUnlocked
                            ? "bg-emerald-500/80 text-white"
                            : "hidden sm:inline-block bg-black/60 text-slate-300 border border-white/15"
                        }`}
                      >
                        {isUnlocked ? "✓" : "Xem chi tiết"}
                      </span>
                    )}
                  </div>

                  {/* Icon Loại hình ở góc dưới ảnh */}
                  <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-3 w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg z-10">
                    <ModernCategoryIcon
                      visualType={obj.visualType}
                      category={obj.category}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
                  <div>
                    <h3 className="font-display text-xs sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 sm:line-clamp-1 leading-snug">
                      {obj.name}
                    </h3>
                    <p className="hidden sm:line-clamp-2 text-xs text-slate-400 mt-1 leading-relaxed">
                      {obj.culturalMeaning}
                    </p>
                  </div>

                  <div className="pt-2 sm:pt-3 border-t border-white/10 flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-400">
                      <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>Có âm thanh</span>
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-amber-400 sm:hidden" />
                    <span className="font-bold text-amber-300 group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                      Xem →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
