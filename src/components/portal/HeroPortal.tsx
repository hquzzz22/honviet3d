"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { ArrowRight, ChevronDown, ChevronUp, Compass, Globe, Sparkles } from "lucide-react";
import { PROVINCE_LANDMARK_IMAGES } from "@/lib/landmark-images";

export function HeroPortal() {
  const router = useRouter();
  const { provinces, selectProvince } = useHeritage();
  const [showAllMobile, setShowAllMobile] = useState(false);

  const mobileProvinces = showAllMobile ? provinces : provinces.slice(0, 4);

  return (
    <div className="space-y-8 sm:space-y-12 md:space-y-16">
      {/* HERO BANNER */}
      <div className="relative overflow-hidden rounded-2xl border border-dongson/40 bg-gradient-to-br from-lacquer-900 via-lacquer-800 to-lacquer-900 p-4 shadow-2xl sm:rounded-3xl sm:p-8 md:p-12">
        {/* Background Đông Sơn Drum SVG (Static, lightweight) */}
        <svg
          className="pointer-events-none absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 opacity-10 sm:h-[560px] sm:w-[560px]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="#e0b252"
        >
          <circle cx="100" cy="100" r="95" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="78" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="58" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="35" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="100" cy="100" r="14" fill="#e0b252" fillOpacity="0.3" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-7">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-vermilion/40 bg-vermilion/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-red-300 sm:px-3.5 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" /> Dự án Khoa học Kỹ thuật
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-jade/40 bg-jade/20 px-3.5 py-1 text-xs font-semibold text-jade-light sm:inline-flex">
                <Globe className="h-3.5 w-3.5" /> Bảo tồn Di sản Vật thể & Phi vật thể
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-stone-100 sm:text-5xl lg:text-6xl">
              HỒN VIỆT 3D
              <span className="mt-1 block bg-gradient-to-r from-dongson-light via-dongson to-vermilion-light bg-clip-text py-1 leading-[1.3] text-transparent">
                Hành Trình Đánh Thức Di Sản
              </span>
            </h1>

            <blockquote className="border-l-4 border-dongson py-1 pl-3.5 font-display text-base italic text-dongson-light sm:pl-4 sm:text-xl md:text-2xl">
              “Mỗi câu chuyện là một cánh cửa khám phá, mỗi hiện vật lưu giữ một ký ức, mỗi âm thanh ngân lên nhịp đập của văn hóa Việt Nam.”
            </blockquote>

            <p className="max-w-2xl text-xs leading-relaxed text-stone-300 sm:text-sm md:text-base">
              Không gian di sản số giúp bạn khám phá{" "}
              <strong className="text-dongson-light">11 địa phương</strong> qua hình ảnh, câu chuyện và tư liệu văn hóa. Tìm hiểu hơn{" "}
              <strong className="text-dongson-light">72 hiện vật tương tác</strong>, lắng nghe âm thanh có phụ đề và tham gia các hoạt động khám phá di sản.
            </p>

            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-dongson/25 bg-white/[0.04] px-3 py-2 text-xs text-stone-300 sm:px-4 sm:py-2.5 sm:text-sm">
              <span className="font-bold uppercase tracking-wider text-dongson">Nhóm thực hiện:</span>
              <span className="font-semibold text-stone-100">Huỳnh Ngọc Duy</span>
              <span className="text-stone-500">&</span>
              <span className="font-semibold text-stone-100">Phạm Nguyễn Bảo Hân</span>
              <span className="text-stone-500">–</span>
              <span>Trường THPT Kon Tum</span>
            </div>

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-2">
              <button
                onClick={() => {
                  selectProvince("quang-ngai", true);
                  router.push("/");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-dongson-light bg-gradient-to-r from-dongson to-dongson-dark px-4 py-3 text-xs font-bold text-lacquer-950 shadow-lg shadow-dongson/25 transition hover:brightness-110 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <Compass className="h-4 w-4 shrink-0" />
                <span className="sm:hidden">Trải nghiệm mẫu: Quảng Ngãi</span>
                <span className="hidden sm:inline">🌾 Trải Nghiệm Không Gian Mẫu: Quảng Ngãi (Xơ Đăng)</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                onClick={() => router.push("/ban-do")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-dongson/40 bg-white/5 px-4 py-3 text-xs font-semibold text-stone-100 transition hover:bg-dongson/15 sm:px-5 sm:py-3.5 sm:text-sm"
              >
                <Compass className="h-4 w-4 shrink-0 text-dongson-light" />
                <span>Bản Đồ 11 Vùng Đất Di Sản</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t border-dongson/20 pt-4 sm:grid-cols-4 sm:gap-3 sm:pt-5">
              <div className="rounded-xl border border-dongson/15 bg-white/5 p-2.5 sm:p-3">
                <div className="font-display text-xl font-bold text-dongson-light sm:text-2xl">11</div>
                <div className="text-[11px] text-stone-400 sm:text-xs">Không gian Địa phương</div>
              </div>
              <div className="rounded-xl border border-dongson/15 bg-white/5 p-2.5 sm:p-3">
                <div className="font-display text-xl font-bold text-dongson-light sm:text-2xl">72+</div>
                <div className="text-[11px] text-stone-400 sm:text-xs">Hiện vật & Điểm tương tác</div>
              </div>
              <div className="rounded-xl border border-dongson/15 bg-white/5 p-2.5 sm:p-3">
                <div className="font-display text-xl font-bold text-dongson-light sm:text-2xl">06</div>
                <div className="text-[11px] text-stone-400 sm:text-xs">Nhóm Giá trị Số hóa</div>
              </div>
              <div className="rounded-xl border border-dongson/15 bg-white/5 p-2.5 sm:p-3">
                <div className="font-display text-xl font-bold text-dongson-light sm:text-2xl">05</div>
                <div className="text-[11px] text-stone-400 sm:text-xs">Chế độ Thử thách</div>
              </div>
            </div>
          </div>

          {/* Featured heritage image */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 shadow-2xl shadow-black/30 lg:col-span-5">
            <div className="relative h-48 sm:h-72 lg:h-[27rem]">
              <img
                src={PROVINCE_LANDMARK_IMAGES["quang-ngai"].hero}
                alt="Không gian văn hóa Xơ Đăng tại Quảng Ngãi"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span className="mb-1.5 inline-flex rounded-full border border-amber-200/25 bg-slate-950/60 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-amber-200 backdrop-blur-sm sm:mb-2 sm:px-3 sm:py-1 sm:text-[10px]">
                  Không gian tiêu biểu
                </span>
                <h2 className="font-display text-xl font-bold text-white sm:text-3xl">
                  Lễ mừng lúa mới Xơ Đăng
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                  Khám phá nhà rông, cồng chiêng và những câu chuyện văn hóa của cộng đồng.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <span className="text-xs text-slate-300">Quảng Ngãi · Tây Nguyên</span>
              <button
                onClick={() => {
                  selectProvince("quang-ngai", true);
                  router.push("/");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-200 sm:px-4"
              >
                Khám phá <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BẢNG TỔNG HỢP GIÁ TRỊ DI SẢN 11 ĐỊA PHƯƠNG (MỤC IV) */}
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl space-y-2 text-center">
          <span className="inline-block rounded-full border border-dongson/30 bg-dongson/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-dongson sm:px-3.5 sm:text-xs">
            📋 Tổng hợp 11 không gian di sản
          </span>
          <h2 className="font-display text-2xl font-bold text-stone-100 sm:text-3xl md:text-4xl">
            Hệ Thống 11 Không Gian Văn Hóa Tiêu Biểu
          </h2>
          <p className="hidden text-sm text-stone-400 sm:block">
            Cấu trúc dữ liệu tách biệt theo module trong{" "}
            <code className="text-dongson-light">src/data/provinces.ts</code> giúp nhóm nghiên cứu dễ dàng mở rộng thêm địa phương mới.
          </p>
        </div>

        {/* Giao diện thẻ gọn trên di động (< md), mặc định hiện 4 tỉnh và mở rộng khi cần */}
        <div className="space-y-2.5 md:hidden">
          {mobileProvinces.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                selectProvince(p.id, true);
                router.push("/");
              }}
              className="flex w-full items-center gap-3 rounded-2xl border border-dongson/25 bg-lacquer-900/90 p-2.5 text-left shadow-lg transition hover:border-dongson/60"
            >
              <img
                src={PROVINCE_LANDMARK_IMAGES[p.id]?.thumb || "/images/landmarks/overview.jpg"}
                alt={p.name}
                loading="lazy"
                className="h-16 w-20 shrink-0 rounded-xl border border-dongson/30 object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-xs font-bold text-dongson-light">
                    {p.order}. {p.name}
                  </span>
                  {p.isPilot && (
                    <span className="shrink-0 rounded-full bg-vermilion px-1.5 py-0.5 text-[9px] font-bold text-white">
                      Mẫu
                    </span>
                  )}
                </div>
                <p className="mt-0.5 line-clamp-1 text-xs font-medium text-stone-200">
                  {p.spaceTitle}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-stone-400">
                  {p.coreValues.join(", ")}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-dongson-light" />
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dongson/35 bg-white/[0.04] py-2.5 text-xs font-bold text-dongson-light transition hover:bg-dongson/15"
          >
            {showAllMobile ? (
              <>
                <span>Thu gọn danh sách</span>
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                <span>Xem đầy đủ {provinces.length} không gian văn hóa</span>
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

        {/* Bảng đầy đủ trên màn hình từ máy tính bảng trở lên (>= md) */}
        <div className="hidden overflow-x-auto rounded-2xl border border-dongson/30 bg-lacquer-900/90 shadow-xl md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-dongson/15 text-xs uppercase tracking-wider text-dongson-light">
                <th className="px-4 py-3.5">Địa phương</th>
                <th className="px-4 py-3.5">Hình ảnh Địa danh</th>
                <th className="px-4 py-3.5">Không gian / Lễ hội đề xuất</th>
                <th className="px-4 py-3.5">Giá trị di sản trọng tâm</th>
                <th className="px-4 py-3.5 text-right">Trải nghiệm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800 text-sm">
              {provinces.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-white/5">
                  <td className="whitespace-nowrap px-4 py-3.5 font-bold text-dongson-light">
                    {p.order}. {p.name}{" "}
                    {p.isPilot && (
                      <span className="ml-1.5 rounded-full bg-vermilion px-2 py-0.5 text-[10px] text-white">
                        Mẫu KHKT
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5">
                    <img
                      src={PROVINCE_LANDMARK_IMAGES[p.id]?.thumb || "/images/landmarks/overview.jpg"}
                      alt={p.name}
                      className="h-14 w-24 rounded-lg border border-dongson/40 object-cover shadow"
                    />
                  </td>
                  <td className="px-4 py-3.5 font-medium text-stone-200">{p.spaceTitle}</td>
                  <td className="px-4 py-3.5 text-xs text-stone-400">{p.coreValues.join(", ")}.</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <button
                      onClick={() => {
                        selectProvince(p.id, true);
                        router.push("/");
                      }}
                      className="rounded-lg border border-dongson/40 bg-dongson/15 px-3 py-1.5 text-xs font-semibold text-dongson-light transition hover:bg-dongson hover:text-lacquer-950"
                    >
                      Khám phá →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
