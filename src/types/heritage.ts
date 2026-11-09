export type HeritageCategoryId =
  | "music"
  | "festival"
  | "costume"
  | "architecture"
  | "craft"
  | "knowledge";

export type RegionFilterId = "all" | "tay-nguyen" | "bac-trung-bo" | "nam-trung-bo";

export type VisualType =
  | "gong-set"
  | "nha-rong"
  | "nha-dai"
  | "cham-tower"
  | "imperial-palace"
  | "drum-ceremonial"
  | "wine-jar"
  | "rice-sheaf"
  | "baichoi-cards"
  | "zither-instrument"
  | "brocade-costume"
  | "imperial-robe"
  | "stone-stele"
  | "bamboo-basket"
  | "cay-neu"
  | "wood-sculpture"
  | "dance-circle"
  | "kpan-bench"
  | "loom-frame"
  | "dugout-canoe"
  | "water-wharf"
  | "flute-bamboo"
  | "palanquin"
  | "historical-relic"
  | "conical-hat"
  | "village-communal-house"
  | "scroll-book";

export type SoundPreset =
  | "gong-xodang"
  | "drum-festival"
  | "dan-tranh-hue"
  | "vigiam-song"
  | "pentatonic-flute"
  | "baichoi-chant"
  | "cham-music"
  | "imperial-bell"
  | "loom-weave"
  | "craft-bamboo"
  | "nature-harvest"
  | "water-stream"
  | "fire-crackle"
  | "festive-cheer";

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  region: string;
  primaryColor: string;
  accentColor: string;
  skinColor: string;
  bio: string;
  ethicsNote: string;
}

export interface HeritageValueGroup {
  id: HeritageCategoryId;
  name: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
}

export interface ArtifactObject {
  id: string;
  name: string;
  category: HeritageCategoryId;
  icon: string;
  pos: { x: number; y: number };
  visualType: VisualType;
  origin: string;
  historyAndUse: string;
  culturalMeaning: string;
  festivalRole: string;
  soundPreset: SoundPreset;
  soundSubtitle: string;
  sourceNote: string;
  /** Ảnh chụp thực tế của hiện vật (URL hoặc /uploads/...) */
  imageUrl?: string;
  /** Video giới thiệu: hỗ trợ URL YouTube hoặc file local /videos/*.mp4 */
  videoUrl?: string;
  videoTitle?: string;
}

export interface ProvinceSpace {
  id: string;
  order: number;
  isPilot?: boolean;
  name: string;
  subRegion: string;
  filterGroup: Exclude<RegionFilterId, "all">;
  spaceTitle: string;
  communityNote: string;
  mapCoords: { x: number; y: number };
  themeColors: {
    skyTop: string;
    skyBottom: string;
    ground: string;
    accent: string;
  };
  architectureType: string;
  coreValues: string[];
  summary: string;
  questHint: string;
  /** Ảnh đại diện / toàn cảnh thực tế của địa phương */
  heroImage?: string;
  thumbImage?: string;
  objects: ArtifactObject[];
}

export interface BadgeItem {
  id: string;
  title: string;
  icon: string;
  provinceId: string;
  desc: string;
}

export interface QuizQuestion {
  id: string;
  province: string;
  badgeTarget?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BaiChoiCardItem {
  name: string;
  pho: string;
  icon: string;
  desc: string;
}

export interface BaiChoiRound {
  id: string;
  chant: string;
  hint: string;
  correctCard: string;
  cards: BaiChoiCardItem[];
}

export interface ViGiamRound {
  id: string;
  context: string;
  artistCall: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SequenceChallenge {
  id: string;
  title: string;
  steps: string[];
}

export type ActiveTabId =
  | "portal"
  | "map"
  | "explorer"
  | "museum"
  | "quests"
  | "library";
