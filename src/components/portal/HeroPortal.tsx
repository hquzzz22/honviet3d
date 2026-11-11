"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { ArrowRight, Compass, Gamepad2, Globe, Sparkles } from "lucide-react";
import { PROVINCE_LANDMARK_IMAGES } from "@/lib/landmark-images";

export function HeroPortal() {
  const router = useRouter();
  const { provinces, selectProvince } = useHeritage();

  return (
    <div className="space-y-12 md:space-y-16">
      {/* HERO BANNER */}
      <div className="relative rounded-3xl overflow-hidden border border-dongson/40 bg-gradient-to-br from-lacquer-900 via-lacquer-800 to-lacquer-900 p-6 md:p-12 shadow-2xl">
        {/* Background Đông Sơn Drum SVG (Static, lightweight) */}
        <svg
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-10 pointer-events-none"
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

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-vermilion/20 text-red-300 border border-vermilion/40">
                <Sparkles className="w-3.5 h-3.5" /> Dự án Khoa học Kỹ thuật (KHKT)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-jade/20 text-jade-light border border-jade/40">
                <Globe className="w-3.5 h-3.5" /> Bảo tồn Di sản Vật thể & Phi vật thể
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-stone-100">
              HỒN VIỆT 3D
              <span className="block bg-gradient-to-r from-dongson-light via-dongson to-vermilion-light bg-clip-text text-transparent mt-1">
                Hành Trình Đánh Thức Di Sản
              </span>
            </h1>

            <blockquote className="font-display italic text-xl md:text-2xl text-dongson-light border-l-4 border-dongson pl-4 py-1">
              “Mỗi câu chuyện là một cánh cửa khám phá, mỗi hiện vật lưu giữ một ký ức, mỗi âm thanh ngân lên nhịp đập của văn hóa Việt Nam.”
            </blockquote>

            <p className="text-stone-300 text-sm md:text-base leading-relaxed max-w-2xl">
              Không gian di sản số giúp bạn khám phá{" "}
              <strong className="text-dongson-light">11 địa phương</strong> qua hình ảnh, câu chuyện và tư liệu văn hóa. Tìm hiểu hơn{" "}
              <strong className="text-dongson-light">72 hiện vật tương tác</strong>, lắng nghe âm thanh có phụ đề và tham gia các hoạt động khám phá di sản.
            </p>

            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-dongson/25 bg-white/[0.04] px-4 py-2.5 text-xs text-stone-300 sm:text-sm">
              <span className="font-bold uppercase tracking-wider text-dongson">Nhóm thực hiện:</span>
              <span className="font-semibold text-stone-100">Huỳnh Ngọc Duy</span>
              <span className="text-stone-500">&</span>
              <span className="font-semibold text-stone-100">Phạm Nguyễn Bảo Hân</span>
              <span className="text-stone-500">–</span>
              <span>Trường THPT Kon Tum</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  selectProvince("quang-ngai", true);
                  router.push("/");
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-dongson to-dongson-dark text-lacquer-950 border border-dongson-light shadow-lg shadow-dongson/25 hover:brightness-110 transition"
              >
                <Compass className="w-4 h-4" />
                <span>🌾 Trải Nghiệm Không Gian Mẫu: Quảng Ngãi (Xơ Đăng)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => router.push("/ban-do")}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-white/5 hover:bg-dongson/15 text-stone-100 border border-dongson/40 transition"
              >
                <Compass className="w-4 h-4 text-dongson-light" />
                <span>Bản Đồ 11 Vùng Đất Di Sản</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-dongson/20">
              <div className="bg-white/5 border border-dongson/15 rounded-xl p-3">
                <div className="font-display text-2xl font-bold text-dongson-light">11</div>
                <div className="text-xs text-stone-400">Không gian Địa phương</div>
              </div>
              <div className="bg-white/5 border border-dongson/15 rounded-xl p-3">
                <div className="font-display text-2xl font-bold text-dongson-light">72+</div>
                <div className="text-xs text-stone-400">Hiện vật & Điểm tương tác</div>
              </div>
              <div className="bg-white/5 border border-dongson/15 rounded-xl p-3">
                <div className="font-display text-2xl font-bold text-dongson-light">06</div>
                <div className="text-xs text-stone-400">Nhóm Giá trị Số hóa</div>
              </div>
              <div className="bg-white/5 border border-dongson/15 rounded-xl p-3">
                <div className="font-display text-2xl font-bold text-dongson-light">05</div>
                <div className="text-xs text-stone-400">Chế độ Thử thách</div>
              </div>
            </div>
          </div>

          {/* Featured heritage image */}
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 shadow-2xl shadow-black/30">
            <div className="relative h-56 sm:h-72 lg:h-[27rem]">
              <img
                src={PROVINCE_LANDMARK_IMAGES["quang-ngai"].hero}
                alt="Không gian văn hóa Xơ Đăng tại Quảng Ngãi"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="mb-2 inline-flex rounded-full border border-amber-200/25 bg-slate-950/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200 backdrop-blur-sm">
                  Không gian tiêu biểu
                </span>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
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
                className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-200"
              >
                Khám phá không gian <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BẢNG TỔNG HỢP GIÁ TRỊ DI SẢN 11 ĐỊA PHƯƠNG (MỤC IV) */}
      <div className="space-y-4">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-dongson bg-dongson/10 border border-dongson/30 px-3.5 py-1 rounded-full">
            📋 Bảng tổng hợp đề tài (Mục IV)
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-100">
            Hệ Thống 11 Không Gian Văn Hóa Tiêu Biểu
          </h2>
          <p className="text-sm text-stone-400">
            Cấu trúc dữ liệu tách biệt theo module trong{" "}
            <code className="text-dongson-light">src/data/provinces.ts</code> giúp nhóm nghiên cứu dễ dàng mở rộng thêm địa phương mới.
          </p>
        </div>

        <div className="rounded-2xl border border-dongson/30 bg-lacquer-900/90 overflow-x-auto shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dongson/15 text-dongson-light text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4">Địa phương</th>
                <th className="py-3.5 px-4">Hình ảnh Địa danh</th>
                <th className="py-3.5 px-4">Không gian / Lễ hội đề xuất</th>
                <th className="py-3.5 px-4">Giá trị di sản trọng tâm</th>
                <th className="py-3.5 px-4 text-right">Trải nghiệm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800 text-sm">
              {provinces.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="py-3.5 px-4 font-bold text-dongson-light whitespace-nowrap">
                    {p.order}. {p.name}{" "}
                    {p.isPilot && (
                      <span className="ml-1.5 text-[10px] bg-vermilion text-white px-2 py-0.5 rounded-full">
                        Mẫu KHKT
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-4">
                    <img
                      src={
                        PROVINCE_LANDMARK_IMAGES[p.id]?.thumb ||
                        "/images/landmarks/overview.jpg"
                      }
                      alt={p.name}
                      className="w-24 h-14 object-cover rounded-lg border border-dongson/40 shadow"
                    />
                  </td>
                  <td className="py-3.5 px-4 text-stone-200 font-medium">
                    {p.spaceTitle}
                  </td>
                  <td className="py-3.5 px-4 text-stone-400 text-xs">
                    {p.coreValues.join(", ")}.
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => {
                        selectProvince(p.id, true);
                        router.push("/");
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-dongson/15 hover:bg-dongson text-dongson-light hover:text-lacquer-950 border border-dongson/40 transition"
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
