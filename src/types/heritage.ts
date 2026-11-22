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

/** Kiểu cử động vật lý khi người dùng chạm vào hiện vật ở Góc trải nghiệm */
export type InteractionMotion = "strike" | "pluck" | "light" | "shake";

/** Kho biểu tượng SVG động dựng sẵn cho Góc trải nghiệm */
export type InteractionGlyph =
  | "gong"
  | "drum"
  | "incense"
  | "clapper"
  | "zither"
  | "bell"
  | "lantern"
  | "bonfire"
  | "flute"
  | "loom"
  | "cards"
  | "winejar";

export interface ArtifactInteraction {
  /** Bật/tắt tương tác của Node này tại Góc Trải Nghiệm & trong cửa sổ chi tiết Node */
  enabled: boolean;
  /** Nhãn ngắn hiển thị dưới biểu tượng (mặc định tự rút gọn từ tên Node) */
  shortLabel?: string;
  /** Dòng hướng dẫn chạm (vd: "Chạm để gõ chiêng", "Chạm để gảy đàn") */
  actionHint?: string;
  /** Hiệu ứng cử động khi chạm */
  motion: InteractionMotion;
  /** Mẫu hình SVG dựng sẵn (dùng khi chưa tải ảnh riêng) */
  glyph: InteractionGlyph;
  /** Ảnh PNG/WebP/SVG riêng tải lên R2 cho biểu tượng tương tác */
  customIconUrl?: string;
  /** Âm thanh riêng (.mp3/.wav/.ogg/.m4a) phát khi chạm (nếu trống sẽ dùng audioUrl hoặc soundPreset của Node) */
  customAudioUrl?: string;
  /** Câu thông điệp / lời tưởng niệm hiện lên khi tương tác */
  interactMessage?: string;
}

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
  /** Ảnh chụp thực tế của hiện vật (URL R2 hoặc /uploads/...) */
  imageUrl?: string;
  /** File âm thanh tư liệu thực tế (.mp3/.wav/.ogg/.m4a) tải lên R2 */
  audioUrl?: string;
  /** Video giới thiệu: hỗ trợ URL YouTube hoặc file R2/MP4 */
  videoUrl?: string;
  videoTitle?: string;
  /** Cấu hình tương tác cho Node tại Góc Trải Nghiệm & cửa sổ chi tiết */
  interaction?: ArtifactInteraction;
  /** Tọa độ ghim tùy chỉnh (x%, y%) do Admin chấm trực tiếp trên ảnh nền địa phương */
  customPin?: { x: number; y: number };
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
  /** Video giới thiệu tổng quát của địa phương / lễ hội (R2 MP4 hoặc YouTube) */
  overviewVideoUrl?: string;
  overviewPosterUrl?: string;
  objects: ArtifactObject[];
}

export type BadgeCategory = "explore" | "art" | "knowledge" | "mastery";

export type BadgeTier = "bronze" | "jade" | "crimson" | "royal";

export type BadgeArtKey =
  | "first-step"
  | "xodang-rice"
  | "lotus-gong"
  | "imperial-gate"
  | "sea-tower"
  | "baichoi-card"
  | "baichoi-crown"
  | "vigiam-boat"
  | "sound-wave"
  | "royal-music"
  | "sequence-scroll"
  | "scholar-star"
  | "craft-loom"
  | "compass-11"
  | "ambassador-crown"
  | "dragon-seal";

export type QuestActionMode =
  | "quiz"
  | "baichoi"
  | "vigiam"
  | "sequence"
  | "soundguess"
  | "explore";

export interface BadgeItem {
  id: string;
  title: string;
  icon: string;
  provinceId: string;
  desc: string;
  category?: BadgeCategory;
  tier?: BadgeTier;
  artKey?: BadgeArtKey;
  howToUnlock?: string;
  actionMode?: QuestActionMode;
  targetCount?: number;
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

export interface SolvedQuestMap {
  quiz: string[];
  baichoi: string[];
  vigiam: string[];
  sequence: string[];
  soundguess: string[];
}

export interface QuestAttemptsMap {
  quiz: Record<string, number>;
  baichoi: Record<string, string>;
  vigiam: Record<string, number>;
  sequence: Record<string, number[]>;
  soundguess: Record<string, string>;
}

export interface LeaderboardEntry {
  publicId: string;
  learnerName: string;
  learnerUnit: string;
  isNamed: boolean;
  score: number;
  badgeCount: number;
  artifactCount: number;
  provinceCount: number;
  updatedAt?: string;
}

export type ActiveTabId =
  | "portal"
  | "map"
  | "explorer"
  | "museum"
  | "quests"
  | "library";
