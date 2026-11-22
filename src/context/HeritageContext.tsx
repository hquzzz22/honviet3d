"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import {
  ActiveTabId,
  ArtifactObject,
  CharacterProfile,
  ProvinceSpace,
  QuestAttemptsMap,
  QuizQuestion,
  SolvedQuestMap,
  SoundPreset,
} from "@/types/heritage";
import { CHARACTERS } from "@/data/characters";
import { PROVINCES } from "@/data/provinces";
import { QUIZ_QUESTIONS } from "@/data/quests";
import { soundSynth } from "@/lib/audio-engine";
import { ambientMusic } from "@/lib/ambient-music";

interface SubtitleNotification {
  text: string;
  source: string;
  visible: boolean;
}

export interface MongoDBStats {
  provinceCount: number;
  artifactCount: number;
  surveyCount: number;
  progressCount: number;
}

interface HeritageContextType {
  provinces: ProvinceSpace[];
  quizBank: QuizQuestion[];
  dbStatus: "connecting" | "connected" | "error";
  dbStats: MongoDBStats;
  refreshFromMongoDB: () => Promise<void>;
  addArtifactToMongoDB: (
    provinceId: string,
    artifact: ArtifactObject
  ) => Promise<boolean>;
  activeTab: ActiveTabId;
  setActiveTab: (tab: ActiveTabId) => void;
  activeProvince: ProvinceSpace;
  selectProvince: (provinceId: string, jumpToExplorer?: boolean) => void;
  selectedCharacter: CharacterProfile;
  setSelectedCharacterId: (charId: string) => void;
  discoveredArtifacts: string[];
  visitedProvinces: string[];
  unlockedBadges: string[];
  solvedQuests: SolvedQuestMap;
  questAttempts: QuestAttemptsMap;
  score: number;
  learnerName: string;
  learnerUnit: string;
  learnerPublicId: string;
  markQuestItemSolved: (
    bucket: keyof SolvedQuestMap,
    itemId: string
  ) => { isFirstTime: boolean; nextCount: number };
  recordQuestAttempt: <K extends keyof QuestAttemptsMap>(
    bucket: K,
    itemId: string,
    choice: QuestAttemptsMap[K][string],
    isCorrect: boolean,
    pointsOnFirstReward: number
  ) => { isFirstReward: boolean; correctCountInBucket: number };
  resetQuestBucket: (bucket: keyof QuestAttemptsMap) => void;
  saveLearnerProfile: (input: {
    learnerName: string;
    learnerUnit: string;
    pin: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  loginLearnerProfile: (input: {
    learnerName: string;
    pin: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logoutLearnerProfile: () => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
  lowSpecMode: boolean;
  toggleLowSpecMode: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  subtitle: SubtitleNotification;
  playSoundWithSubtitle: (
    preset: SoundPreset | string,
    subtitleText: string,
    sourceLabel?: string
  ) => void;
  modalArtifact: { artifact: ArtifactObject; province: ProvinceSpace } | null;
  openArtifactModal: (
    artifact: ArtifactObject,
    province?: ProvinceSpace
  ) => void;
  closeArtifactModal: () => void;
  addScore: (pts: number) => void;
  unlockBadge: (badgeId: string) => void;
  /** Trang chủ đang ở chế độ Toàn cảnh 11 địa phương (true) hay đang xem 1 tỉnh (false) */
  isOverviewMode: boolean;
  setIsOverviewMode: (value: boolean) => void;
  /** Nhạc nền du dương (đồng bộ theo cấu hình toàn trang từ Admin) */
  siteMusicAllowed: boolean;
  siteMusicTitle: string;
  musicEnabled: boolean;
  musicPlaying: boolean;
  toggleMusic: () => void;
  startMusic: () => void;
  /** Màn hình giới thiệu dự án */
  introOpen: boolean;
  openIntro: () => void;
  closeIntro: (withMusic: boolean) => void;
}

const HeritageContext = createContext<HeritageContextType | undefined>(
  undefined
);

const SESSION_KEY = "HONVIET3D_SESSION_ID";
const MUSIC_PREF_KEY = "HONVIET3D_MUSIC";
const INTRO_SEEN_KEY = "HONVIET3D_INTRO_SEEN";
const SOLVED_STORAGE_KEY = "HONVIET3D_QUEST_SOLVED_V1";
const ATTEMPTS_STORAGE_KEY = "HONVIET3D_QUEST_ATTEMPTS_V1";
const REWARDED_STORAGE_KEY = "HONVIET3D_QUEST_REWARDED_V1";

const EMPTY_SOLVED_QUESTS: SolvedQuestMap = {
  quiz: [],
  baichoi: [],
  vigiam: [],
  sequence: [],
  soundguess: [],
};

const EMPTY_QUEST_ATTEMPTS: QuestAttemptsMap = {
  quiz: {},
  baichoi: {},
  vigiam: {},
  sequence: {},
  soundguess: {},
};

function normalizeAttemptsMap(raw: unknown): QuestAttemptsMap {
  if (!raw || typeof raw !== "object") {
    return {
      quiz: {},
      baichoi: {},
      vigiam: {},
      sequence: {},
      soundguess: {},
    };
  }
  const obj = raw as Record<string, unknown>;
  const pickNum = (src: unknown): Record<string, number> => {
    if (!src || typeof src !== "object") return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(src as Record<string, unknown>)) {
      if (typeof v === "number" && Number.isInteger(v)) out[k] = v;
    }
    return out;
  };
  const pickStr = (src: unknown): Record<string, string> => {
    if (!src || typeof src !== "object") return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(src as Record<string, unknown>)) {
      if (typeof v === "string") out[k] = v;
    }
    return out;
  };
  const pickSeq = (src: unknown): Record<string, number[]> => {
    if (!src || typeof src !== "object") return {};
    const out: Record<string, number[]> = {};
    for (const [k, v] of Object.entries(src as Record<string, unknown>)) {
      if (Array.isArray(v) && v.every((n) => typeof n === "number")) {
        out[k] = v as number[];
      }
    }
    return out;
  };
  return {
    quiz: pickNum(obj.quiz),
    baichoi: pickStr(obj.baichoi),
    vigiam: pickNum(obj.vigiam),
    sequence: pickSeq(obj.sequence),
    soundguess: pickStr(obj.soundguess),
  };
}

function mergeAttemptsMaps(
  a: QuestAttemptsMap,
  b: QuestAttemptsMap
): QuestAttemptsMap {
  return {
    quiz: { ...b.quiz, ...a.quiz },
    baichoi: { ...b.baichoi, ...a.baichoi },
    vigiam: { ...b.vigiam, ...a.vigiam },
    sequence: { ...b.sequence, ...a.sequence },
    soundguess: { ...b.soundguess, ...a.soundguess },
  };
}

function buildRewardKeysFromSolved(s: SolvedQuestMap): string[] {
  const keys: string[] = [];
  (Object.keys(s) as (keyof SolvedQuestMap)[]).forEach((bucket) => {
    for (const id of s[bucket] || []) {
      keys.push(`${bucket}:${id}`);
    }
  });
  return keys;
}

function normalizeSolvedMap(raw: unknown): SolvedQuestMap {
  if (!raw || typeof raw !== "object") return { ...EMPTY_SOLVED_QUESTS };
  const obj = raw as Record<string, unknown>;
  const pick = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  return {
    quiz: pick(obj.quiz),
    baichoi: pick(obj.baichoi),
    vigiam: pick(obj.vigiam),
    sequence: pick(obj.sequence),
    soundguess: pick(obj.soundguess),
  };
}

function mergeSolvedMaps(a: SolvedQuestMap, b: SolvedQuestMap): SolvedQuestMap {
  const u = (x: string[], y: string[]) => Array.from(new Set([...x, ...y]));
  return {
    quiz: u(a.quiz, b.quiz),
    baichoi: u(a.baichoi, b.baichoi),
    vigiam: u(a.vigiam, b.vigiam),
    sequence: u(a.sequence, b.sequence),
    soundguess: u(a.soundguess, b.soundguess),
  };
}

function createRandomSessionId(): string {
  const randomId =
    typeof window !== "undefined" &&
    typeof window.crypto?.randomUUID === "function"
      ? window.crypto.randomUUID()
      : Math.random().toString(36).slice(2, 14);
  return `student-${randomId}`;
}

let fallbackSessionId: string | null = null;

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "default-student-session";

  try {
    const storedId = window.localStorage.getItem(SESSION_KEY);
    if (storedId) return storedId;
  } catch {
    // Storage can be disabled by browser privacy settings.
  }

  if (!fallbackSessionId) {
    const randomId =
      typeof window.crypto?.randomUUID === "function"
        ? window.crypto.randomUUID()
        : Math.random().toString(36).slice(2, 14);
    fallbackSessionId = `student-${randomId}`;
    try {
      window.localStorage.setItem(SESSION_KEY, fallbackSessionId);
    } catch {
      // Keep the session in memory for this page if storage is unavailable.
    }
  }

  return fallbackSessionId;
}

export function HeritageProvider({ children }: { children: React.ReactNode }) {
  const [provinces, setProvinces] = useState<ProvinceSpace[]>(PROVINCES);
  const [quizBank, setQuizBank] = useState<QuizQuestion[]>(QUIZ_QUESTIONS);
  const [dbStatus, setDbStatus] = useState<
    "connecting" | "connected" | "error"
  >("connecting");
  const [dbStats, setDbStats] = useState<MongoDBStats>({
    provinceCount: PROVINCES.length,
    artifactCount: PROVINCES.reduce((s, p) => s + p.objects.length, 0),
    surveyCount: 0,
    progressCount: 1,
  });

  const [activeTab, setActiveTab] = useState<ActiveTabId>("portal");
  const [activeProvinceId, setActiveProvinceId] =
    useState<string>("quang-ngai");
  const [selectedCharacterId, setSelectedCharacterIdState] =
    useState<string>("char-taynguyen");

  const [discoveredArtifacts, setDiscoveredArtifacts] = useState<string[]>([]);
  const [visitedProvinces, setVisitedProvinces] = useState<string[]>([
    "quang-ngai",
  ]);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [solvedQuests, setSolvedQuests] =
    useState<SolvedQuestMap>(EMPTY_SOLVED_QUESTS);
  const solvedQuestsRef = useRef<SolvedQuestMap>(EMPTY_SOLVED_QUESTS);
  const [questAttempts, setQuestAttempts] =
    useState<QuestAttemptsMap>(EMPTY_QUEST_ATTEMPTS);
  const questAttemptsRef = useRef<QuestAttemptsMap>(EMPTY_QUEST_ATTEMPTS);
  const [rewardedItems, setRewardedItems] = useState<string[]>([]);
  const rewardedItemsRef = useRef<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [learnerName, setLearnerName] = useState<string>("");
  const [learnerUnit, setLearnerUnit] = useState<string>("");
  const [learnerPublicId, setLearnerPublicId] = useState<string>("");

  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [lowSpecMode, setLowSpecMode] = useState<boolean>(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const [subtitle, setSubtitle] = useState<SubtitleNotification>({
    text: "",
    source: "Hồn Việt 3D",
    visible: false,
  });

  const [modalArtifact, setModalArtifact] = useState<{
    artifact: ArtifactObject;
    province: ProvinceSpace;
  } | null>(null);

  const subtitleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialLoadDone = useRef<boolean>(false);

  const [isOverviewMode, setIsOverviewMode] = useState<boolean>(true);
  const [siteMusicAllowed, setSiteMusicAllowed] = useState<boolean>(true);
  const [siteMusicTitle, setSiteMusicTitle] = useState<string>("");
  const [userMusicPref, setUserMusicPref] = useState<boolean>(true);
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [introOpen, setIntroOpen] = useState<boolean>(false);
  const siteMusicAllowedRef = useRef<boolean>(true);
  const musicEnabledRef = useRef<boolean>(true);
  const sessionMusicStarted = useRef<boolean>(false);
  const wasAdminRouteRef = useRef<boolean>(false);

  const musicEnabled = siteMusicAllowed && userMusicPref;

  const startMusic = () => {
    if (
      !siteMusicAllowedRef.current ||
      !musicEnabledRef.current ||
      ambientMusic.playing
    ) {
      return;
    }
    void ambientMusic.start().then((ok) => {
      if (ok) setMusicPlaying(true);
    });
  };

  const toggleMusic = () => {
    if (!siteMusicAllowedRef.current) return;
    const next = !musicEnabledRef.current;
    musicEnabledRef.current = next;
    setUserMusicPref(next);
    try {
      window.localStorage.setItem(MUSIC_PREF_KEY, next ? "on" : "off");
    } catch {
      /* bỏ qua */
    }
    if (next) {
      void ambientMusic.start().then((ok) => {
        setMusicPlaying(ok);
      });
    } else {
      ambientMusic.stop();
      setMusicPlaying(false);
    }
  };

  const openIntro = () => setIntroOpen(true);

  const closeIntro = (withMusic: boolean) => {
    setIntroOpen(false);
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* bỏ qua */
    }
    if (!siteMusicAllowedRef.current) {
      ambientMusic.stop();
      setMusicPlaying(false);
      return;
    }
    if (withMusic) {
      if (!musicEnabledRef.current) {
        musicEnabledRef.current = true;
        setUserMusicPref(true);
        try {
          window.localStorage.setItem(MUSIC_PREF_KEY, "on");
        } catch {
          /* bỏ qua */
        }
      }
      void ambientMusic.start().then((ok) => {
        setMusicPlaying(ok);
      });
    } else {
      musicEnabledRef.current = false;
      setUserMusicPref(false);
      ambientMusic.stop();
      setMusicPlaying(false);
      try {
        window.localStorage.setItem(MUSIC_PREF_KEY, "off");
      } catch {
        /* bỏ qua */
      }
    }
  };

  // 0. Đọc lựa chọn nhạc nền & trạng thái màn giới thiệu của phiên hiện tại
  useEffect(() => {
    let musicPref = "on";
    let introSeen = false;
    try {
      musicPref = window.localStorage.getItem(MUSIC_PREF_KEY) || "on";
      introSeen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      /* bỏ qua */
    }
    const enabled = musicPref !== "off";
    musicEnabledRef.current = enabled;
    setUserMusicPref(enabled);

    const isAdmin = window.location.pathname.startsWith("/admin");
    wasAdminRouteRef.current = isAdmin;
    const isHome = window.location.pathname === "/";
    if (!introSeen && isHome) setIntroOpen(true);

    // Nếu không hiện màn giới thiệu (đã xem trong phiên, hoặc vào thẳng trang con),
    // nhạc nền sẽ bật ở lần chạm đầu tiên của người dùng
    if ((introSeen || !isHome) && enabled && !isAdmin) {
      const onFirstGesture = () => {
        if (
          siteMusicAllowedRef.current &&
          musicEnabledRef.current &&
          !ambientMusic.playing
        ) {
          void ambientMusic.start().then((ok) => {
            if (ok) setMusicPlaying(true);
          });
        }
      };
      window.addEventListener("pointerdown", onFirstGesture, { once: true });
      return () => window.removeEventListener("pointerdown", onFirstGesture);
    }
  }, []);

  const refreshFromMongoDB = async () => {
    try {
      const res = await fetch("/api/heritage", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data.ok && Array.isArray(data.provinces) && data.provinces.length > 0) {
        setProvinces(data.provinces);
        if (Array.isArray(data.quests?.quizBank) && data.quests.quizBank.length > 0) {
          setQuizBank(data.quests.quizBank);
        }
        setDbStatus("connected");
        if (data.stats) {
          setDbStats(data.stats);
        }
        if (data.musicSettings) {
          const allowed = data.musicSettings.enabled !== false;
          siteMusicAllowedRef.current = allowed;
          setSiteMusicAllowed(allowed);
          setSiteMusicTitle(data.musicSettings.title || "");
          ambientMusic.configure({
            enabled: allowed,
            url: data.musicSettings.url || "",
            volume: data.musicSettings.volume,
          });
          if (!allowed) {
            setMusicPlaying(false);
          } else if (
            typeof window !== "undefined" &&
            !window.location.pathname.startsWith("/admin") &&
            musicEnabledRef.current &&
            sessionMusicStarted.current &&
            !ambientMusic.playing
          ) {
            void ambientMusic.start().then((ok) => {
              setMusicPlaying(ok);
            });
          }
        }
      } else {
        setDbStatus("error");
      }
    } catch {
      setDbStatus("error");
    }
  };

  // Không phát nhạc nền trong trang Quản trị; tự đồng bộ lại khi quay về trang công khai
  const pathname = usePathname();
  useEffect(() => {
    const isAdmin = Boolean(pathname?.startsWith("/admin"));
    const justLeftAdmin = wasAdminRouteRef.current && !isAdmin;
    wasAdminRouteRef.current = isAdmin;

    if (isAdmin) {
      if (ambientMusic.playing) {
        ambientMusic.stop();
        setMusicPlaying(false);
      }
      return;
    }

    if (justLeftAdmin) {
      void refreshFromMongoDB();
    }

    if (
      siteMusicAllowedRef.current &&
      musicEnabledRef.current &&
      !ambientMusic.playing &&
      sessionMusicStarted.current
    ) {
      void ambientMusic.start().then((ok) => {
        setMusicPlaying(ok);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (musicPlaying) sessionMusicStarted.current = true;
  }, [musicPlaying]);

  // 1. Tải toàn bộ dữ liệu 11 địa phương & tiến trình người học từ MongoDB khi khởi động
  useEffect(() => {
    async function initFromMongo() {
      let localSolved = EMPTY_SOLVED_QUESTS;
      let localAttempts = EMPTY_QUEST_ATTEMPTS;
      let localRewarded: string[] = [];
      try {
        const rawSolved = window.localStorage.getItem(SOLVED_STORAGE_KEY);
        if (rawSolved) {
          localSolved = normalizeSolvedMap(JSON.parse(rawSolved));
          solvedQuestsRef.current = localSolved;
          setSolvedQuests(localSolved);
        }
        const rawAttempts = window.localStorage.getItem(ATTEMPTS_STORAGE_KEY);
        if (rawAttempts) {
          localAttempts = normalizeAttemptsMap(JSON.parse(rawAttempts));
          questAttemptsRef.current = localAttempts;
          setQuestAttempts(localAttempts);
        }
        const rawRewarded = window.localStorage.getItem(REWARDED_STORAGE_KEY);
        if (rawRewarded) {
          const parsedR = JSON.parse(rawRewarded);
          if (Array.isArray(parsedR)) {
            localRewarded = parsedR.filter(
              (x): x is string => typeof x === "string"
            );
          }
        }
      } catch {
        /* bỏ qua */
      }

      await refreshFromMongoDB();
      try {
        const sid = getOrCreateSessionId();
        const progRes = await fetch(
          `/api/progress?sessionId=${encodeURIComponent(sid)}`,
          { cache: "no-store" }
        );
        const progData = await progRes.json();
        if (progData.ok && progData.progress) {
          const p = progData.progress;
          if (p.selectedCharacterId)
            setSelectedCharacterIdState(p.selectedCharacterId);
          if (Array.isArray(p.discoveredArtifacts))
            setDiscoveredArtifacts(p.discoveredArtifacts);
          if (Array.isArray(p.visitedProvinces) && p.visitedProvinces.length > 0)
            setVisitedProvinces(p.visitedProvinces);
          if (Array.isArray(p.unlockedBadges))
            setUnlockedBadges(p.unlockedBadges);
          if (typeof p.score === "number") setScore(p.score);
          if (typeof p.learnerName === "string") setLearnerName(p.learnerName);
          if (typeof p.learnerUnit === "string") setLearnerUnit(p.learnerUnit);
          if (typeof p.publicId === "string") setLearnerPublicId(p.publicId);

          const mergedSolved = mergeSolvedMaps(
            localSolved,
            normalizeSolvedMap(p.solvedQuests)
          );
          solvedQuestsRef.current = mergedSolved;
          setSolvedQuests(mergedSolved);

          const mergedAttempts = mergeAttemptsMaps(
            localAttempts,
            normalizeAttemptsMap(p.questAttempts)
          );
          questAttemptsRef.current = mergedAttempts;
          setQuestAttempts(mergedAttempts);

          const dbRewarded = Array.isArray(p.rewardedItems)
            ? p.rewardedItems.filter((x: unknown): x is string => typeof x === "string")
            : [];
          const mergedRewarded = Array.from(
            new Set([
              ...localRewarded,
              ...dbRewarded,
              ...buildRewardKeysFromSolved(mergedSolved),
            ])
          );
          rewardedItemsRef.current = mergedRewarded;
          setRewardedItems(mergedRewarded);

          try {
            window.localStorage.setItem(
              SOLVED_STORAGE_KEY,
              JSON.stringify(mergedSolved)
            );
            window.localStorage.setItem(
              ATTEMPTS_STORAGE_KEY,
              JSON.stringify(mergedAttempts)
            );
            window.localStorage.setItem(
              REWARDED_STORAGE_KEY,
              JSON.stringify(mergedRewarded)
            );
          } catch {
            /* bỏ qua */
          }
        } else {
          const seededRewarded = Array.from(
            new Set([
              ...localRewarded,
              ...buildRewardKeysFromSolved(localSolved),
            ])
          );
          rewardedItemsRef.current = seededRewarded;
          setRewardedItems(seededRewarded);
        }
      } catch {
        // Fallback nếu chưa có bản ghi tiến trình
      } finally {
        isInitialLoadDone.current = true;
      }
    }
    initFromMongo();
  }, []);

  // 2. Đồng bộ tự động tiến trình học tập lên MongoDB (collection user_progress)
  useEffect(() => {
    if (!isInitialLoadDone.current) return;
    const timer = setTimeout(() => {
      const sid = getOrCreateSessionId();
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sid,
          selectedCharacterId,
          visitedProvinces,
          discoveredArtifacts,
          unlockedBadges,
          solvedQuests,
          questAttempts,
          rewardedItems,
          score,
        }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok && typeof data.progress?.publicId === "string") {
            setLearnerPublicId(data.progress.publicId);
          }
        })
        .catch(() => {});
    }, 400);

    return () => clearTimeout(timer);
  }, [
    selectedCharacterId,
    visitedProvinces,
    discoveredArtifacts,
    unlockedBadges,
    solvedQuests,
    questAttempts,
    rewardedItems,
    score,
  ]);

  const addArtifactToMongoDB = async (
    provinceId: string,
    artifact: ArtifactObject
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/heritage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provinceId, artifact }),
      });
      const data = await res.json();
      if (data.ok) {
        await refreshFromMongoDB();
        playSoundWithSubtitle(
          "imperial-bell",
          `Đã lưu hiện vật "${artifact.name}" vào cơ sở dữ liệu MongoDB!`,
          "MongoDB Database"
        );
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const activeProvince =
    provinces.find((p) => p.id === activeProvinceId) || provinces[0];
  const selectedCharacter =
    CHARACTERS.find((c) => c.id === selectedCharacterId) || CHARACTERS[0];

  const playSoundWithSubtitle = (
    preset: SoundPreset | string,
    subtitleText: string,
    sourceLabel = "Tư liệu Âm thanh Di sản"
  ) => {
    if (subtitleText) {
      setSubtitle({
        text: subtitleText,
        source: sourceLabel,
        visible: true,
      });
      if (subtitleTimerRef.current) clearTimeout(subtitleTimerRef.current);
      subtitleTimerRef.current = setTimeout(() => {
        setSubtitle((prev) => ({ ...prev, visible: false }));
      }, 5200);
    }
    if (audioEnabled) ambientMusic.duck(4500);
    soundSynth.play(preset);
  };

  const setSelectedCharacterId = (charId: string) => {
    setSelectedCharacterIdState(charId);
    const found = CHARACTERS.find((c) => c.id === charId);
    if (found) {
      playSoundWithSubtitle(
        "imperial-bell",
        `Đã chọn nhân vật đồng hành: ${found.name}`,
        "Hệ thống Nhập vai"
      );
    }
  };

  const selectProvince = (provinceId: string, jumpToExplorer = false) => {
    setActiveProvinceId(provinceId);
    setVisitedProvinces((prev) =>
      prev.includes(provinceId) ? prev : [...prev, provinceId]
    );
    const prov =
      provinces.find((p) => p.id === provinceId) || provinces[0];
    if (jumpToExplorer) {
      setActiveTab("explorer");
      setIsOverviewMode(false);
      playSoundWithSubtitle(
        prov.objects[0]?.audioUrl || prov.objects[0]?.soundPreset || "gong-xodang",
        `Đang bước vào ${prov.spaceTitle} (${prov.name})`,
        prov.name
      );
    }
  };

  const unlockBadge = (badgeId: string) => {
    setUnlockedBadges((prev) =>
      prev.includes(badgeId) ? prev : [...prev, badgeId]
    );
  };

  // Tự động kiểm tra và mở khóa các huy hiệu Khám phá & Cột mốc khi đủ điều kiện
  useEffect(() => {
    const discSet = new Set(discoveredArtifacts);
    const countInProvs = (ids: string[]) => {
      let c = 0;
      for (const p of provinces) {
        if (!ids.includes(p.id)) continue;
        for (const o of p.objects || []) {
          if (discSet.has(o.id)) c++;
        }
      }
      return c;
    };

    let craftCostume = 0;
    for (const p of provinces) {
      for (const o of p.objects || []) {
        if (
          discSet.has(o.id) &&
          (o.category === "craft" || o.category === "costume")
        ) {
          craftCostume++;
        }
      }
    }

    const earned: string[] = [];
    if (discoveredArtifacts.length >= 1) earned.push("badge-first-step");
    if (countInProvs(["quang-ngai"]) >= 3) earned.push("badge-xodang");
    if (countInProvs(["gia-lai", "dak-lak", "lam-dong"]) >= 4)
      earned.push("badge-congchieng");
    if (
      countInProvs(["thanh-hoa", "nghe-an", "ha-tinh", "thanh-pho-hue"]) >= 4
    )
      earned.push("badge-bactrungbo");
    if (countInProvs(["quang-tri", "da-nang", "khanh-hoa"]) >= 4)
      earned.push("badge-duyenhai");
    if (countInProvs(["thanh-pho-hue", "thanh-hoa"]) >= 3)
      earned.push("badge-nhanhac");
    if (craftCostume >= 5) earned.push("badge-craft-keeper");
    if (visitedProvinces.length >= 11) earned.push("badge-traveler-11");
    if (discoveredArtifacts.length >= 15) earned.push("badge-master");
    if (solvedQuests.baichoi.length >= 1) earned.push("badge-baichoi");
    if (solvedQuests.baichoi.length >= 3) earned.push("badge-baichoi-master");
    if (solvedQuests.vigiam.length >= 2) earned.push("badge-vigiam");
    if (solvedQuests.soundguess.length >= 3) earned.push("badge-sound-ear");
    if (solvedQuests.sequence.length >= 2) earned.push("badge-sequence");
    if (solvedQuests.quiz.length >= 6) earned.push("badge-quiz-scholar");

    setUnlockedBadges((prev) => {
      const next = [...prev];
      for (const id of earned) {
        if (!next.includes(id)) next.push(id);
      }
      if (
        discoveredArtifacts.length >= 35 &&
        next.length >= 10 &&
        !next.includes("badge-guardian-legend")
      ) {
        next.push("badge-guardian-legend");
      }
      return next.length === prev.length ? prev : next;
    });
  }, [discoveredArtifacts, visitedProvinces, provinces, solvedQuests]);

  const markQuestItemSolved = (
    bucket: keyof SolvedQuestMap,
    itemId: string
  ): { isFirstTime: boolean; nextCount: number } => {
    const cur = solvedQuestsRef.current[bucket] || [];
    if (cur.includes(itemId)) {
      return { isFirstTime: false, nextCount: cur.length };
    }
    const nextList = [...cur, itemId];
    const nextMap: SolvedQuestMap = {
      ...solvedQuestsRef.current,
      [bucket]: nextList,
    };
    solvedQuestsRef.current = nextMap;
    setSolvedQuests(nextMap);
    try {
      window.localStorage.setItem(SOLVED_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      /* bỏ qua */
    }
    return { isFirstTime: true, nextCount: nextList.length };
  };

  const recordQuestAttempt = <K extends keyof QuestAttemptsMap>(
    bucket: K,
    itemId: string,
    choice: QuestAttemptsMap[K][string],
    isCorrect: boolean,
    pointsOnFirstReward: number
  ): { isFirstReward: boolean; correctCountInBucket: number } => {
    const existingBucket = questAttemptsRef.current[bucket] as Record<
      string,
      unknown
    >;
    if (
      itemId in existingBucket ||
      solvedQuestsRef.current[bucket].includes(itemId)
    ) {
      return {
        isFirstReward: false,
        correctCountInBucket: solvedQuestsRef.current[bucket].length,
      };
    }

    const nextBucketMap = {
      ...existingBucket,
      [itemId]: choice,
    } as QuestAttemptsMap[K];
    const nextAttempts: QuestAttemptsMap = {
      ...questAttemptsRef.current,
      [bucket]: nextBucketMap,
    };
    questAttemptsRef.current = nextAttempts;
    setQuestAttempts(nextAttempts);
    try {
      window.localStorage.setItem(
        ATTEMPTS_STORAGE_KEY,
        JSON.stringify(nextAttempts)
      );
    } catch {
      /* bỏ qua */
    }

    let correctCountInBucket = solvedQuestsRef.current[bucket].length;
    let isFirstReward = false;

    if (isCorrect) {
      const curSolved = solvedQuestsRef.current[bucket] || [];
      if (!curSolved.includes(itemId)) {
        const nextSolvedList = [...curSolved, itemId];
        correctCountInBucket = nextSolvedList.length;
        const nextSolvedMap: SolvedQuestMap = {
          ...solvedQuestsRef.current,
          [bucket]: nextSolvedList,
        };
        solvedQuestsRef.current = nextSolvedMap;
        setSolvedQuests(nextSolvedMap);
        try {
          window.localStorage.setItem(
            SOLVED_STORAGE_KEY,
            JSON.stringify(nextSolvedMap)
          );
        } catch {
          /* bỏ qua */
        }
      }

      const rewardKey = `${bucket}:${itemId}`;
      if (!rewardedItemsRef.current.includes(rewardKey)) {
        isFirstReward = true;
        const nextRewarded = [...rewardedItemsRef.current, rewardKey];
        rewardedItemsRef.current = nextRewarded;
        setRewardedItems(nextRewarded);
        try {
          window.localStorage.setItem(
            REWARDED_STORAGE_KEY,
            JSON.stringify(nextRewarded)
          );
        } catch {
          /* bỏ qua */
        }
        if (pointsOnFirstReward > 0) {
          setScore((s) => s + pointsOnFirstReward);
        }
      }
    }

    return { isFirstReward, correctCountInBucket };
  };

  const resetQuestBucket = (bucket: keyof QuestAttemptsMap) => {
    const nextAttempts: QuestAttemptsMap = {
      ...questAttemptsRef.current,
      [bucket]: {},
    };
    const nextSolved: SolvedQuestMap = {
      ...solvedQuestsRef.current,
      [bucket]: [],
    };
    questAttemptsRef.current = nextAttempts;
    solvedQuestsRef.current = nextSolved;
    setQuestAttempts(nextAttempts);
    setSolvedQuests(nextSolved);
    try {
      window.localStorage.setItem(
        ATTEMPTS_STORAGE_KEY,
        JSON.stringify(nextAttempts)
      );
      window.localStorage.setItem(
        SOLVED_STORAGE_KEY,
        JSON.stringify(nextSolved)
      );
    } catch {
      /* bỏ qua */
    }
  };

  const applyProgressPayload = (p: Record<string, unknown>) => {
    if (typeof p.sessionId === "string" && p.sessionId.length >= 6) {
      fallbackSessionId = p.sessionId;
      try {
        window.localStorage.setItem(SESSION_KEY, p.sessionId);
      } catch {
        /* bỏ qua */
      }
    }
    if (typeof p.learnerName === "string") setLearnerName(p.learnerName);
    if (typeof p.learnerUnit === "string") setLearnerUnit(p.learnerUnit);
    if (typeof p.publicId === "string") setLearnerPublicId(p.publicId);
    if (typeof p.selectedCharacterId === "string" && p.selectedCharacterId) {
      setSelectedCharacterIdState(p.selectedCharacterId);
    }
    if (Array.isArray(p.visitedProvinces) && p.visitedProvinces.length > 0) {
      setVisitedProvinces(p.visitedProvinces as string[]);
    }
    if (Array.isArray(p.discoveredArtifacts)) {
      setDiscoveredArtifacts(p.discoveredArtifacts as string[]);
    }
    if (Array.isArray(p.unlockedBadges)) {
      setUnlockedBadges(p.unlockedBadges as string[]);
    }
    if (typeof p.score === "number") {
      setScore(p.score);
    }
    const nextSolved = p.solvedQuests
      ? normalizeSolvedMap(p.solvedQuests)
      : solvedQuestsRef.current;
    if (p.solvedQuests) {
      solvedQuestsRef.current = nextSolved;
      setSolvedQuests(nextSolved);
      try {
        window.localStorage.setItem(
          SOLVED_STORAGE_KEY,
          JSON.stringify(nextSolved)
        );
      } catch {
        /* bỏ qua */
      }
    }
    if (p.questAttempts) {
      const normalizedAtt = normalizeAttemptsMap(p.questAttempts);
      questAttemptsRef.current = normalizedAtt;
      setQuestAttempts(normalizedAtt);
      try {
        window.localStorage.setItem(
          ATTEMPTS_STORAGE_KEY,
          JSON.stringify(normalizedAtt)
        );
      } catch {
        /* bỏ qua */
      }
    }
    const dbRew = Array.isArray(p.rewardedItems)
      ? (p.rewardedItems as unknown[]).filter(
          (x): x is string => typeof x === "string"
        )
      : [];
    const nextRew = Array.from(
      new Set([
        ...rewardedItemsRef.current,
        ...dbRew,
        ...buildRewardKeysFromSolved(nextSolved),
      ])
    );
    rewardedItemsRef.current = nextRew;
    setRewardedItems(nextRew);
    try {
      window.localStorage.setItem(
        REWARDED_STORAGE_KEY,
        JSON.stringify(nextRew)
      );
    } catch {
      /* bỏ qua */
    }
  };

  const saveLearnerProfile = async (input: {
    learnerName: string;
    learnerUnit: string;
    pin: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    try {
      const sid = getOrCreateSessionId();
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_profile",
          sessionId: sid,
          learnerName: input.learnerName,
          learnerUnit: input.learnerUnit,
          pin: input.pin,
          selectedCharacterId,
          visitedProvinces,
          discoveredArtifacts,
          unlockedBadges,
          solvedQuests: solvedQuestsRef.current,
          questAttempts: questAttemptsRef.current,
          rewardedItems: rewardedItemsRef.current,
          score,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        return { ok: false, error: data.error || "Không thể lưu hồ sơ." };
      }
      if (data.progress) {
        applyProgressPayload(data.progress);
      }
      playSoundWithSubtitle(
        "imperial-bell",
        `Đã lưu hồ sơ "${input.learnerName}" lên đám mây Hồn Việt 3D!`,
        "Hồ sơ Người Giữ Hồn Di Sản"
      );
      return { ok: true };
    } catch {
      return { ok: false, error: "Lỗi kết nối máy chủ khi lưu hồ sơ." };
    }
  };

  const loginLearnerProfile = async (input: {
    learnerName: string;
    pin: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    try {
      const sid = getOrCreateSessionId();
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "login_profile",
          learnerName: input.learnerName,
          pin: input.pin,
          guestSessionId: sid,
          isCurrentAnonymous: !learnerName,
          visitedProvinces,
          discoveredArtifacts,
          unlockedBadges,
          solvedQuests: solvedQuestsRef.current,
          questAttempts: questAttemptsRef.current,
          rewardedItems: rewardedItemsRef.current,
          score,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        return {
          ok: false,
          error: data.error || "Không tìm thấy hồ sơ hoặc sai mã PIN.",
        };
      }
      if (data.progress) {
        applyProgressPayload(data.progress);
      }
      playSoundWithSubtitle(
        "imperial-bell",
        `Chào mừng trở lại, ${data.progress?.learnerName || input.learnerName}! Đã khôi phục tiến độ.`,
        "Hồ sơ Người Giữ Hồn Di Sản"
      );
      return { ok: true };
    } catch {
      return { ok: false, error: "Lỗi kết nối máy chủ khi mở hồ sơ." };
    }
  };

  const logoutLearnerProfile = () => {
    const freshSid = createRandomSessionId();
    fallbackSessionId = freshSid;
    try {
      window.localStorage.setItem(SESSION_KEY, freshSid);
      window.localStorage.removeItem(SOLVED_STORAGE_KEY);
      window.localStorage.removeItem(ATTEMPTS_STORAGE_KEY);
      window.localStorage.removeItem(REWARDED_STORAGE_KEY);
    } catch {
      /* bỏ qua */
    }
    solvedQuestsRef.current = { ...EMPTY_SOLVED_QUESTS };
    setSolvedQuests({ ...EMPTY_SOLVED_QUESTS });
    questAttemptsRef.current = {
      quiz: {},
      baichoi: {},
      vigiam: {},
      sequence: {},
      soundguess: {},
    };
    setQuestAttempts({
      quiz: {},
      baichoi: {},
      vigiam: {},
      sequence: {},
      soundguess: {},
    });
    rewardedItemsRef.current = [];
    setRewardedItems([]);
    setLearnerName("");
    setLearnerUnit("");
    setLearnerPublicId("");
    setDiscoveredArtifacts([]);
    setVisitedProvinces(["quang-ngai"]);
    setUnlockedBadges([]);
    setScore(0);
    playSoundWithSubtitle(
      "imperial-bell",
      "Đã chuyển sang phiên người chơi mới.",
      "Hồ sơ Người Giữ Hồn Di Sản"
    );
  };

  const addScore = (pts: number) => {
    setScore((prev) => prev + pts);
  };

  const openArtifactModal = (
    artifact: ArtifactObject,
    province?: ProvinceSpace
  ) => {
    const targetProv =
      province ||
      provinces.find((p) => p.objects.some((o) => o.id === artifact.id)) ||
      activeProvince;

    setModalArtifact({ artifact, province: targetProv });

    setDiscoveredArtifacts((prev) => {
      if (!prev.includes(artifact.id)) {
        setScore((s) => s + 10);
        return [...prev, artifact.id];
      }
      return prev;
    });
  };

  const closeArtifactModal = () => {
    setModalArtifact(null);
  };

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    soundSynth.enabled = next;
    if (!next) soundSynth.stopExternalAudio();
    playSoundWithSubtitle(
      "imperial-bell",
      next
        ? "Đã bật âm thanh không gian và thuyết minh di sản."
        : "Đã tắt âm thanh (Chế độ chỉ hiển thị phụ đề)."
    );
  };

  const toggleLowSpecMode = () => {
    const next = !lowSpecMode;
    setLowSpecMode(next);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <HeritageContext.Provider
      value={{
        provinces,
        quizBank,
        dbStatus,
        dbStats,
        refreshFromMongoDB,
        addArtifactToMongoDB,
        activeTab,
        setActiveTab,
        activeProvince,
        selectProvince,
        selectedCharacter,
        setSelectedCharacterId,
        discoveredArtifacts,
        visitedProvinces,
        unlockedBadges,
        solvedQuests,
        questAttempts,
        score,
        learnerName,
        learnerUnit,
        learnerPublicId,
        markQuestItemSolved,
        recordQuestAttempt,
        resetQuestBucket,
        saveLearnerProfile,
        loginLearnerProfile,
        logoutLearnerProfile,
        audioEnabled,
        toggleAudio,
        lowSpecMode,
        toggleLowSpecMode,
        theme,
        toggleTheme,
        subtitle,
        playSoundWithSubtitle,
        modalArtifact,
        openArtifactModal,
        closeArtifactModal,
        addScore,
        unlockBadge,
        isOverviewMode,
        setIsOverviewMode,
        siteMusicAllowed,
        siteMusicTitle,
        musicEnabled,
        musicPlaying,
        toggleMusic,
        startMusic,
        introOpen,
        openIntro,
        closeIntro,
      }}
    >
      <div
        className={`${theme === "light" ? "theme-light" : "theme-dark"} ${
          lowSpecMode ? "low-spec-mode" : ""
        } min-h-screen`}
      >
        {children}
      </div>
    </HeritageContext.Provider>
  );
}

export function useHeritage() {
  const ctx = useContext(HeritageContext);
  if (!ctx) {
    throw new Error("useHeritage must be used within a HeritageProvider");
  }
  return ctx;
}
