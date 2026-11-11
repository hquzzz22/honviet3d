"use client";

import React from "react";
import { MainHeader } from "@/components/navbar/MainHeader";
import { InteractiveMapSection } from "@/components/map/InteractiveMapSection";
import { ArtifactDetailModal } from "@/components/modals/ArtifactDetailModal";
import { AudioSubtitleToast } from "@/components/navbar/AudioSubtitleToast";

export default function BanDoPage() {
  return (
    <div className="public-site min-h-screen bg-[#0b1118] text-slate-100 flex flex-col bg-[radial-gradient(circle_at_top_right,rgba(224,178,82,0.08),transparent_32rem)]">
      <MainHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <InteractiveMapSection />
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80 px-4 py-6 text-center text-[11px] leading-relaxed text-slate-400 sm:text-xs">
        HỒN VIỆT 3D – Bản Đồ Hành Trình Di Sản 11 Địa Phương Miền Trung & Tây Nguyên (Mục II & III)
        <span className="mt-1 block text-slate-500">Dự án KHKT của Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân – Trường THPT Kon Tum</span>
      </footer>

      <AudioSubtitleToast />
      <ArtifactDetailModal />
    </div>
  );
}

