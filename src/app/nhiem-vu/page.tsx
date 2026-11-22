"use client";

import React from "react";
import { MainHeader } from "@/components/navbar/MainHeader";
import { QuestsHubSection } from "@/components/quests/QuestsHubSection";
import { ArtifactDetailModal } from "@/components/modals/ArtifactDetailModal";
import { AudioSubtitleToast } from "@/components/navbar/AudioSubtitleToast";
import { FeedbackSurveyCard } from "@/components/survey/FeedbackSurveyCard";

export default function NhiemVuPage() {
  return (
    <div className="public-site min-h-screen bg-[#0b1118] text-slate-100 flex flex-col bg-[radial-gradient(circle_at_top_right,rgba(224,178,82,0.08),transparent_32rem)]">
      <MainHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 pb-20 space-y-10">
        <QuestsHubSection />
        <FeedbackSurveyCard />
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80 px-4 py-6 text-center text-[11px] leading-relaxed text-slate-400 sm:text-xs">
        HỒN VIỆT 3D – Thử thách Người Giữ Hồn Di Sản & Hệ thống Huy hiệu (Mục V)
        <span className="mt-1 block text-slate-500">Dự án KHKT của Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân – Trường THPT Kon Tum</span>
      </footer>

      <AudioSubtitleToast />
      <ArtifactDetailModal />
    </div>
  );
}
