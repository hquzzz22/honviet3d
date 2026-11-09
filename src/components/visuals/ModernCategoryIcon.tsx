"use client";

import React from "react";
import {
  BookOpen,
  Compass,
  Crown,
  Droplets,
  Flame,
  Hammer,
  Home,
  Landmark,
  Layers,
  MapPin,
  Music,
  ScrollText,
  Ship,
  Shirt,
  Sparkles,
  Sprout,
  Utensils,
} from "lucide-react";
import { HeritageCategoryId, VisualType } from "@/types/heritage";

interface ModernCategoryIconProps {
  visualType?: VisualType;
  category?: HeritageCategoryId;
  className?: string;
}

/**
 * Thay thế hoàn toàn các emoji mặc định (🏠, 🪑, 🔔, 🧵, 💧...)
 * bằng hệ thống Vector Icon phẳng, tối giản, hiện đại (Lucide Icons).
 */
export function ModernCategoryIcon({
  visualType,
  category,
  className = "w-4 h-4 stroke-[1.8]",
}: ModernCategoryIconProps) {
  if (visualType) {
    switch (visualType) {
      case "nha-rong":
      case "nha-dai":
      case "village-communal-house":
        return <Home className={className} />;
      case "imperial-palace":
      case "cham-tower":
      case "historical-relic":
        return <Landmark className={className} />;
      case "cay-neu":
      case "dance-circle":
      case "palanquin":
        return <Flame className={className} />;
      case "gong-set":
      case "drum-ceremonial":
      case "zither-instrument":
      case "flute-bamboo":
        return <Music className={className} />;
      case "brocade-costume":
      case "imperial-robe":
      case "conical-hat":
        return <Shirt className={className} />;
      case "wine-jar":
        return <Utensils className={className} />;
      case "rice-sheaf":
        return <Sprout className={className} />;
      case "bamboo-basket":
      case "wood-sculpture":
        return <Hammer className={className} />;
      case "kpan-bench":
      case "loom-frame":
        return <Layers className={className} />;
      case "stone-stele":
      case "scroll-book":
        return <ScrollText className={className} />;
      case "baichoi-cards":
        return <Crown className={className} />;
      case "dugout-canoe":
        return <Ship className={className} />;
      case "water-wharf":
        return <Droplets className={className} />;
      default:
        break;
    }
  }

  if (category) {
    switch (category) {
      case "architecture":
        return <Landmark className={className} />;
      case "music":
        return <Music className={className} />;
      case "costume":
        return <Shirt className={className} />;
      case "festival":
        return <Flame className={className} />;
      case "craft":
        return <Hammer className={className} />;
      case "knowledge":
        return <BookOpen className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  }

  return <MapPin className={className} />;
}

export function ProvinceRegionIcon({
  subRegion,
  className = "w-4 h-4 stroke-[1.8]",
}: {
  subRegion: string;
  className?: string;
}) {
  if (subRegion.toLowerCase().includes("tây nguyên")) {
    return <Compass className={className} />;
  }
  if (subRegion.toLowerCase().includes("bắc trung bộ")) {
    return <Landmark className={className} />;
  }
  return <Sparkles className={className} />;
}
