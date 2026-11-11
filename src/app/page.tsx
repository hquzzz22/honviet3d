"use client";

import { useState } from "react";

import { Panorama360Viewer } from "@/components/tour360/Panorama360Viewer";
import { Tour360HUD } from "@/components/tour360/Tour360HUDStable";
import { AudioSubtitleToast } from "@/components/navbar/AudioSubtitleToast";
import { ArtifactDetailModal } from "@/components/modals/ArtifactDetailModal";
import { IntroSplash } from "@/components/intro/IntroSplash";
import type { WeatherMode } from "@/components/scene/SceneAmbience";
import { useHeritage } from "@/context/HeritageContext";

export default function HomePage() {
  const { isOverviewMode, setIsOverviewMode } = useHeritage();
  const [isNight, setIsNight] = useState<boolean>(false);
  const [weather, setWeather] = useState<WeatherMode>("auto");

  return (
    <div className="relative h-dvh-safe w-full overflow-hidden select-none">
      {/* 1. Khung Không gian Địa danh Tĩnh Toàn màn hình (kèm hiệu ứng mưa/nắng/người đi qua & góc trải nghiệm) */}
      <Panorama360Viewer
        isOverviewMode={isOverviewMode}
        setIsOverviewMode={setIsOverviewMode}
        isNight={isNight}
        weather={weather}
      />

      {/* 2. Giao diện HUD Điều hướng Gọn Nhẹ (Nút 3 gạch bên phải dẫn sang các trang riêng) */}
      <Tour360HUD
        isOverviewMode={isOverviewMode}
        setIsOverviewMode={setIsOverviewMode}
        isNight={isNight}
        setIsNight={setIsNight}
        weather={weather}
        setWeather={setWeather}
      />

      {/* 3. Phụ đề Âm thanh Tư liệu & Cửa sổ Chi tiết Hiện vật */}
      <AudioSubtitleToast />
      <ArtifactDetailModal />

      {/* 4. Màn hình giới thiệu dự án khi vừa vào web */}
      <IntroSplash />
    </div>
  );
}
