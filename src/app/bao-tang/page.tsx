"use client";

import React from "react";
import { MainHeader } from "@/components/navbar/MainHeader";
import { ArtifactMuseumSection } from "@/components/museum/ArtifactMuseumSection";
import { ArtifactDetailModal } from "@/components/modals/ArtifactDetailModal";
import { AudioSubtitleToast } from "@/components/navbar/AudioSubtitleToast";

export default function BaoTangPage() {
  return (
    <div className="public-site min-h-screen bg-[#0b1118] text-slate-100 flex flex-col bg-[radial-gradient(circle_at_top_right,rgba(224,178,82,0.08),transparent_32rem)]">
      <MainHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <ArtifactMuseumSection />
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80 px-4 py-6 text-center text-[11px] leading-relaxed text-slate-400 sm:text-xs">
        HỒN VIỆT 3D – Bảo tàng Hiện vật Tương tác & 6 Nhóm Giá trị Di sản Số hóa (Mục VI)
        <span className="mt-1 block text-slate-500">Dự án KHKT của Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân – Trường THPT Kon Tum</span>
      </footer>

      <AudioSubtitleToast />
      <ArtifactDetailModal />
    </div>
  );
}
