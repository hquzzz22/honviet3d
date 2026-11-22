import mongoose, { Schema, Model } from "mongoose";
import {
  ArtifactObject,
  BadgeItem,
  BaiChoiRound,
  CharacterProfile,
  HeritageValueGroup,
  ProvinceSpace,
  QuizQuestion,
  SequenceChallenge,
  ViGiamRound,
} from "@/types/heritage";

const CustomPinSchema = new Schema(
  {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
  },
  { _id: false }
);

const ArtifactInteractionSchema = new Schema(
  {
    enabled: { type: Boolean, required: true },
    shortLabel: { type: String, required: false },
    actionHint: { type: String, required: false },
    motion: { type: String, default: "strike" },
    glyph: { type: String, default: "gong" },
    customIconUrl: { type: String, required: false },
    customAudioUrl: { type: String, required: false },
    interactMessage: { type: String, required: false },
  },
  { _id: false }
);

// 1. Sub-schema cho Hiện vật (ArtifactObject)
const ArtifactSchema = new Schema<ArtifactObject>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    icon: { type: String, required: true },
    pos: {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
    visualType: { type: String, required: true },
    origin: { type: String, required: true },
    historyAndUse: { type: String, required: true },
    culturalMeaning: { type: String, required: true },
    festivalRole: { type: String, required: true },
    soundPreset: { type: String, required: true },
    soundSubtitle: { type: String, required: true },
    sourceNote: { type: String, required: true },
    imageUrl: { type: String, required: false },
    audioUrl: { type: String, required: false },
    videoUrl: { type: String, required: false },
    videoTitle: { type: String, required: false },
    interaction: {
      type: ArtifactInteractionSchema,
      required: false,
      default: undefined,
    },
    customPin: {
      type: CustomPinSchema,
      required: false,
      default: undefined,
    },
  },
  { _id: false }
);

// 2. Schema cho Không gian Địa phương (ProvinceSpace)
const ProvinceSchema = new Schema<ProvinceSpace>(
  {
    id: { type: String, required: true, unique: true, index: true },
    order: { type: Number, required: true },
    isPilot: { type: Boolean, default: false },
    name: { type: String, required: true },
    subRegion: { type: String, required: true },
    filterGroup: { type: String, required: true },
    spaceTitle: { type: String, required: true },
    communityNote: { type: String, required: true },
    mapCoords: {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
    themeColors: {
      skyTop: { type: String, required: true },
      skyBottom: { type: String, required: true },
      ground: { type: String, required: true },
      accent: { type: String, required: true },
    },
    architectureType: { type: String, required: true },
    coreValues: [{ type: String }],
    summary: { type: String, required: true },
    questHint: { type: String, required: true },
    heroImage: { type: String, required: false },
    thumbImage: { type: String, required: false },
    overviewVideoUrl: { type: String, required: false },
    overviewPosterUrl: { type: String, required: false },
    objects: [ArtifactSchema],
  },
  { timestamps: true }
);

// 3. Schema cho Nhân vật Nhập vai (CharacterProfile)
const CharacterSchema = new Schema<CharacterProfile>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    region: { type: String, required: true },
    primaryColor: { type: String, required: true },
    accentColor: { type: String, required: true },
    skinColor: { type: String, required: true },
    bio: { type: String, required: true },
    ethicsNote: { type: String, required: true },
  },
  { timestamps: true }
);

// 4. Schema cho 6 Nhóm Giá trị Số hóa (HeritageValueGroup)
const ValueGroupSchema = new Schema<HeritageValueGroup>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    icon: { type: String, required: true },
    shortDesc: { type: String, required: true },
    fullDesc: { type: String, required: true },
  },
  { timestamps: true }
);

// 5. Schema cho Bộ Nhiệm vụ & Thử thách (Quests Collection)
export interface QuestBundleDoc {
  bundleKey: string;
  badges: BadgeItem[];
  quizBank: QuizQuestion[];
  baiChoiRounds: BaiChoiRound[];
  viGiamRounds: ViGiamRound[];
  sequenceChallenges: SequenceChallenge[];
}

const QuestBundleSchema = new Schema<QuestBundleDoc>(
  {
    bundleKey: { type: String, required: true, unique: true, default: "main" },
    badges: { type: Schema.Types.Mixed, required: true },
    quizBank: { type: Schema.Types.Mixed, required: true },
    baiChoiRounds: { type: Schema.Types.Mixed, required: true },
    viGiamRounds: { type: Schema.Types.Mixed, required: true },
    sequenceChallenges: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

// 6. Schema lưu Tiến trình Người học (UserProgress)
export interface UserProgressDoc {
  sessionId: string;
  learnerName?: string;
  learnerUnit?: string;
  nameKey?: string;
  pinHash?: string;
  selectedCharacterId: string;
  visitedProvinces: string[];
  discoveredArtifacts: string[];
  unlockedBadges: string[];
  solvedQuests?: {
    quiz: string[];
    baichoi: string[];
    vigiam: string[];
    sequence: string[];
    soundguess: string[];
  };
  questAttempts?: Record<string, unknown>;
  rewardedItems?: string[];
  score: number;
  updatedAt?: Date;
}

const UserProgressSchema = new Schema<UserProgressDoc>(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    learnerName: { type: String, default: "" },
    learnerUnit: { type: String, default: "" },
    nameKey: { type: String, default: "", index: true },
    pinHash: { type: String, select: false },
    selectedCharacterId: { type: String, default: "char-xodang" },
    visitedProvinces: [{ type: String }],
    discoveredArtifacts: [{ type: String }],
    unlockedBadges: [{ type: String }],
    solvedQuests: { type: Schema.Types.Mixed, default: undefined },
    questAttempts: { type: Schema.Types.Mixed, default: undefined },
    rewardedItems: [{ type: String }],
    score: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// 7. Schema lưu Khảo sát Đánh giá KHKT (SurveyResponse - Mục VIII.4)
export interface SurveyResponseDoc {
  interestLevel: string;
  retentionLevel: string;
  usabilityLevel: string;
  participantRole: string;
  comment?: string;
  createdAt?: Date;
}

const SurveyResponseSchema = new Schema<SurveyResponseDoc>(
  {
    interestLevel: { type: String, required: true },
    retentionLevel: { type: String, required: true },
    usabilityLevel: { type: String, required: true },
    participantRole: { type: String, required: true },
    comment: { type: String, default: "" },
  },
  { timestamps: true }
);

export const ProvinceModel: Model<ProvinceSpace> =
  mongoose.models.Province ||
  mongoose.model<ProvinceSpace>("Province", ProvinceSchema, "provinces");

export const CharacterModel: Model<CharacterProfile> =
  mongoose.models.Character ||
  mongoose.model<CharacterProfile>("Character", CharacterSchema, "characters");

export const ValueGroupModel: Model<HeritageValueGroup> =
  mongoose.models.ValueGroup ||
  mongoose.model<HeritageValueGroup>(
    "ValueGroup",
    ValueGroupSchema,
    "value_groups"
  );

export const QuestBundleModel: Model<QuestBundleDoc> =
  mongoose.models.QuestBundle ||
  mongoose.model<QuestBundleDoc>("QuestBundle", QuestBundleSchema, "quests");

export const UserProgressModel: Model<UserProgressDoc> =
  mongoose.models.UserProgress ||
  mongoose.model<UserProgressDoc>(
    "UserProgress",
    UserProgressSchema,
    "user_progress"
  );

export const SurveyResponseModel: Model<SurveyResponseDoc> =
  mongoose.models.SurveyResponse ||
  mongoose.model<SurveyResponseDoc>(
    "SurveyResponse",
    SurveyResponseSchema,
    "survey_responses"
  );

// 8. Schema Tài khoản Quản trị viên (AdminUser - collection admin_users)
export interface AdminUserDoc {
  username: string;
  passwordHash: string;
  salt: string;
  fullName: string;
  role: string;
  lastLoginAt?: Date;
}

const AdminUserSchema = new Schema<AdminUserDoc>(
  {
    username: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    salt: { type: String, required: true },
    fullName: { type: String, default: "Quản trị viên Hồn Việt 3D" },
    role: { type: String, default: "super_admin" },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

export const AdminUserModel: Model<AdminUserDoc> =
  mongoose.models.AdminUser ||
  mongoose.model<AdminUserDoc>("AdminUser", AdminUserSchema, "admin_users");

// 9. Schema Cấu hình Hệ thống, OpenAI & Nhạc nền toàn trang (collection system_settings)
export interface SystemSettingDoc {
  key: string;
  openaiApiKey?: string;
  openaiModel?: string;
  openaiBaseUrl?: string;
  bgMusicEnabled?: boolean;
  bgMusicMode?: "default" | "custom";
  bgMusicUrl?: string;
  bgMusicTitle?: string;
  bgMusicVolume?: number;
}

const SystemSettingSchema = new Schema<SystemSettingDoc>(
  {
    key: { type: String, required: true, unique: true, index: true },
    openaiApiKey: { type: String, required: false },
    openaiModel: { type: String, default: "gpt-4o-mini" },
    openaiBaseUrl: { type: String, default: "https://api.openai.com/v1" },
    bgMusicEnabled: { type: Boolean, default: true },
    bgMusicMode: { type: String, default: "default" },
    bgMusicUrl: { type: String, default: "" },
    bgMusicTitle: { type: String, default: "" },
    bgMusicVolume: { type: Number, default: 0.28 },
  },
  { timestamps: true }
);

if (
  mongoose.models.SystemSetting &&
  !mongoose.models.SystemSetting.schema.path("bgMusicEnabled")
) {
  delete mongoose.models.SystemSetting;
}

export const SystemSettingModel: Model<SystemSettingDoc> =
  mongoose.models.SystemSetting ||
  mongoose.model<SystemSettingDoc>(
    "SystemSetting",
    SystemSettingSchema,
    "system_settings"
  );
