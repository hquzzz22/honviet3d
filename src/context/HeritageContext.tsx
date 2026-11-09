"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ActiveTabId,
  ArtifactObject,
  CharacterProfile,
  ProvinceSpace,
  SoundPreset,
} from "@/types/heritage";
import { CHARACTERS } from "@/data/characters";
import { PROVINCES } from "@/data/provinces";
import { soundSynth } from "@/lib/audio-engine";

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
  score: number;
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
}

const HeritageContext = createContext<HeritageContextType | undefined>(
  undefined
);

const SESSION_KEY = "HONVIET3D_SESSION_ID";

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
  const [score, setScore] = useState<number>(0);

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

  const refreshFromMongoDB = async () => {
    try {
      const res = await fetch("/api/heritage", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data.ok && Array.isArray(data.provinces) && data.provinces.length > 0) {
        setProvinces(data.provinces);
        setDbStatus("connected");
        if (data.stats) {
          setDbStats(data.stats);
        }
      } else {
        setDbStatus("error");
      }
    } catch {
      setDbStatus("error");
    }
  };

  // 1. Tải toàn bộ dữ liệu 11 địa phương & tiến trình người học từ MongoDB khi khởi động
  useEffect(() => {
    async function initFromMongo() {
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
          score,
        }),
      }).catch(() => {});
    }, 400);

    return () => clearTimeout(timer);
  }, [
    selectedCharacterId,
    visitedProvinces,
    discoveredArtifacts,
    unlockedBadges,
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
      playSoundWithSubtitle(
        prov.objects[0]?.soundPreset || "gong-xodang",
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
        const nextList = [...prev, artifact.id];
        if (nextList.length >= 15) {
          unlockBadge("badge-master");
        }
        return nextList;
      }
      return prev;
    });

    if (targetProv.id === "quang-ngai") {
      unlockBadge("badge-xodang");
    }
  };

  const closeArtifactModal = () => {
    setModalArtifact(null);
  };

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    soundSynth.enabled = next;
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
        score,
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
