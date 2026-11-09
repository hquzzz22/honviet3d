"use client";

import { useState } from "react";

import { Panorama360Viewer } from "@/components/tour360/Panorama360Viewer";
import { Tour360HUD } from "@/components/tour360/Tour360HUDStable";
import { AudioSubtitleToast } from "@/components/navbar/AudioSubtitleToast";
import { ArtifactDetailModal } from "@/components/modals/ArtifactDetailModal";

export default function HomePage() {
  const [isOverviewMode, setIsOverviewMode] = useState<boolean>(true);
  const [isNight, setIsNight] = useState<boolean>(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none">
      {/* 1. Khung Không gian Địa danh Tĩnh Toàn màn hình */}
      <Panorama360Viewer
        isOverviewMode={isOverviewMode}
        setIsOverviewMode={setIsOverviewMode}
        isNight={isNight}
      />

      {/* 2. Giao diện HUD Điều hướng Gọn Nhẹ (Nút 3 gạch bên phải dẫn sang các trang riêng) */}
      <Tour360HUD
        isOverviewMode={isOverviewMode}
        setIsOverviewMode={setIsOverviewMode}
        isNight={isNight}
        setIsNight={setIsNight}
      />

      {/* 4. Phụ đề Âm thanh Tư liệu & Cửa sổ Chi tiết Hiện vật */}
      <AudioSubtitleToast />
      <ArtifactDetailModal />
    </div>
  );
}
