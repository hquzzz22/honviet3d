"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import {
  BADGES,
  BAI_CHOI_ROUNDS,
  SEQUENCE_CHALLENGES,
  VI_GIAM_ROUNDS,
} from "@/data/quests";
import {
  BadgeCategory,
  BadgeItem,
  BadgeTier,
  LeaderboardEntry,
} from "@/types/heritage";
import { HeritageBadgeEmblem } from "@/components/quests/HeritageBadgeEmblem";
import { LearnerProfileModal } from "@/components/quests/LearnerProfileModal";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Crown,
  HelpCircle,
  Lock,
  LogIn,
  LogOut,
  Medal,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  UserCheck,
  UserPlus,
  Volume2,
} from "lucide-react";

type QuestMode = "quiz" | "baichoi" | "vigiam" | "sequence" | "soundguess";

const SOUND_SAMPLES = [
  {
    id: "snd-cong-chieng",
    preset: "gong-xodang" as const,
    subtitle:
      "[Đang phát mẫu thử]: Âm sắc hợp kim đồng ngân vang đa tầng của núi rừng Tây Nguyên...",
    correct: "Hòa tấu Cồng chiêng Tây Nguyên (Quảng Ngãi, Đắk Lắk, Lâm Đồng)",
    explanation:
      "Cồng chiêng Tây Nguyên phối hợp chiêng có núm và chiêng bằng theo biên chế buôn làng, ngân vang trầm hùng giữa không gian núi rừng.",
    options: [
      "Hòa tấu Cồng chiêng Tây Nguyên (Quảng Ngãi, Đắk Lắk, Lâm Đồng)",
      "Tiếng phách tre Hát Bài Chòi Đà Nẵng",
      "Khúc đàn tranh Nhã nhạc Cung đình Huế",
    ],
  },
  {
    id: "snd-dan-tranh",
    preset: "dan-tranh-hue" as const,
    subtitle:
      "[Đang phát mẫu thử]: Âm sắc dây gảy ngũ cung thanh tao nơi Duyệt Thị Đường...",
    correct: "Đàn Tranh & Nhã nhạc Cung đình Huế",
    explanation:
      "Tiếng đàn tranh 16 dây trong Nhã nhạc Cung đình Huế mang âm hưởng ngũ cung trang nhã, uyển chuyển và sang trọng.",
    options: [
      "Trống hội Cầu ngư Quảng Trị",
      "Đàn Tranh & Nhã nhạc Cung đình Huế",
      "Tiếng khung dệt thổ cẩm Ê Đê",
    ],
  },
  {
    id: "snd-cham-saranai",
    preset: "cham-music" as const,
    subtitle:
      "[Đang phát mẫu thử]: Tiếng kèn hơi lấy hơi liên tục réo rắt dưới chân Tháp Chăm...",
    correct:
      "Kèn Saranai & Trống Ghi-năng trong Lễ hội Tháp Bà Ponagar (Khánh Hòa)",
    explanation:
      "Kèn Saranai thổi hơi tuần hoàn kết hợp trống đôi Ghi-năng và trống Baranưng tạo nên tiết tấu đặc trưng của lễ hội Tháp Bà Ponagar.",
    options: [
      "Hát Ví Đò Đưa trên sông Lam (Nghệ An)",
      "Trống trận Lam Kinh (Thanh Hóa)",
      "Kèn Saranai & Trống Ghi-năng trong Lễ hội Tháp Bà Ponagar (Khánh Hòa)",
    ],
  },
  {
    id: "snd-vi-giam",
    preset: "vigiam-song" as const,
    subtitle:
      "[Đang phát mẫu thử]: Giai điệu dân ca sâu lắng, ngân dài như nhịp chèo trên dòng sông Lam...",
    correct: "Dân ca Ví, Giặm Nghệ Tĩnh (Nghệ An – Hà Tĩnh)",
    explanation:
      "Dân ca Ví, Giặm Nghệ Tĩnh mộc mạc, sâu lắng, gắn liền với nhịp võng, khung cửi phường vải và bến đò sông Lam – núi Hồng.",
    options: [
      "Dân ca Ví, Giặm Nghệ Tĩnh (Nghệ An – Hà Tĩnh)",
      "Nhạc lễ Lục Cúng Hoa Đăng Đại Nội Huế",
      "Hòa tấu K'lông pút cao nguyên Lâm Đồng",
    ],
  },
  {
    id: "snd-bai-choi",
    preset: "baichoi-chant" as const,
    subtitle:
      "[Đang phát mẫu thử]: Nhịp phách tre, song loan rộn ràng mở màn câu thai sân hội...",
    correct: "Tiếng song loan & Hô hát Bài Chòi dân gian Trung Bộ (Đà Nẵng)",
    explanation:
      "Tiếng song loan, trống chiến và phách tre rộn rã dẫn nhịp cho Anh Hiệu, Chị Hiệu hô câu thai dí dỏm tại sân hội Bài Chòi.",
    options: [
      "Chuông chùa Linh Phong (Chùa Ông Núi – Gia Lai)",
      "Tiếng song loan & Hô hát Bài Chòi dân gian Trung Bộ (Đà Nẵng)",
      "Tiếng giã gạo mới buôn làng Xơ Đăng",
    ],
  },
];

const TIER_META: Record<
  BadgeTier,
  { label: string; pillClass: string; cardBorder: string; cardBg: string }
> = {
  bronze: {
    label: "Đồng Đông Sơn",
    pillClass: "bg-amber-500/15 text-amber-300 border-amber-400/35",
    cardBorder: "border-amber-400/60 shadow-[0_10px_28px_rgba(245,158,11,0.14)]",
    cardBg: "from-amber-500/15 via-lacquer-900 to-lacquer-900",
  },
  jade: {
    label: "Ngọc Bích",
    pillClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/35",
    cardBorder:
      "border-emerald-400/60 shadow-[0_10px_28px_rgba(16,185,129,0.14)]",
    cardBg: "from-emerald-500/15 via-lacquer-900 to-lacquer-900",
  },
  crimson: {
    label: "Chu Sa",
    pillClass: "bg-rose-500/15 text-rose-300 border-rose-400/35",
    cardBorder: "border-rose-400/60 shadow-[0_10px_28px_rgba(244,63,94,0.14)]",
    cardBg: "from-rose-500/15 via-lacquer-900 to-lacquer-900",
  },
  royal: {
    label: "Hoàng Kim Tinh Hoa",
    pillClass: "bg-yellow-400/20 text-yellow-200 border-yellow-300/50",
    cardBorder:
      "border-yellow-300/75 shadow-[0_12px_32px_rgba(250,204,21,0.20)]",
    cardBg: "from-yellow-400/20 via-[#1b1429] to-lacquer-900",
  },
};

function stripLeadingStepNumber(text: string): string {
  return text.replace(/^\s*\d+[\.\)]\s*/, "").trim();
}

function buildShuffledIndices(length: number, seed: string): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  if (length <= 1) return arr;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  for (let i = length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Đảm bảo thứ tự ban đầu không trùng sẵn 0,1,2,3...
  if (arr.every((v, idx) => v === idx)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export function QuestsHubSection() {
  const router = useRouter();
  const {
    provinces,
    quizBank,
    score,
    discoveredArtifacts,
    visitedProvinces,
    unlockedBadges,
    unlockBadge,
    solvedQuests: solved,
    questAttempts,
    recordQuestAttempt,
    resetQuestBucket,
    learnerName,
    learnerUnit,
    learnerPublicId,
    logoutLearnerProfile,
    selectProvince,
    playSoundWithSubtitle,
  } = useHeritage();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [profileModal, setProfileModal] = useState<{
    open: boolean;
    tab: "save" | "login";
  }>({ open: false, tab: "save" });
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loadingBoard, setLoadingBoard] = useState<boolean>(false);

  const [mode, setMode] = useState<QuestMode>("quiz");

  const [quizIdx, setQuizIdx] = useState(0);
  const [baiChoiIdx, setBaiChoiIdx] = useState(0);
  const [viGiamIdx, setViGiamIdx] = useState(0);

  const [seqIdx, setSeqIdx] = useState(0);
  const [seqOrder, setSeqOrder] = useState<number[]>(() =>
    buildShuffledIndices(
      SEQUENCE_CHALLENGES[0]?.steps.length || 4,
      SEQUENCE_CHALLENGES[0]?.id || "seq-0"
    )
  );
  const [seqShowHint, setSeqShowHint] = useState<boolean>(false);

  const [soundGuessIdx, setSoundGuessIdx] = useState(0);

  const [badgeCategoryFilter, setBadgeCategoryFilter] = useState<
    "all" | BadgeCategory
  >("all");
  const [badgeStatusFilter, setBadgeStatusFilter] = useState<
    "all" | "unlocked" | "locked"
  >("all");

  const fetchLeaderboard = async () => {
    setLoadingBoard(true);
    try {
      const res = await fetch("/api/progress?leaderboard=1", {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok && data.ok && Array.isArray(data.leaderboard)) {
        setLeaderboard(data.leaderboard);
      }
    } catch {
      /* bỏ qua */
    } finally {
      setLoadingBoard(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchLeaderboard();
    }, 550);
    return () => clearTimeout(timer);
  }, [score, unlockedBadges.length, learnerName]);

  const activeQuizList = quizBank.length > 0 ? quizBank : [];
  const currentQuiz = activeQuizList[quizIdx % Math.max(1, activeQuizList.length)];
  const currentBaiChoi = BAI_CHOI_ROUNDS[baiChoiIdx % BAI_CHOI_ROUNDS.length];
  const currentViGiam = VI_GIAM_ROUNDS[viGiamIdx % VI_GIAM_ROUNDS.length];
  const currentSeq =
    SEQUENCE_CHALLENGES[seqIdx % SEQUENCE_CHALLENGES.length];
  const currentSoundSample =
    SOUND_SAMPLES[soundGuessIdx % SOUND_SAMPLES.length];

  // Tra cứu đáp án đã khóa (từ questAttempts hoặc fallback các câu đã giải đúng trước đó)
  const getQuizChoice = (q: (typeof activeQuizList)[number]): number | null => {
    if (!q) return null;
    if (q.id in questAttempts.quiz) return questAttempts.quiz[q.id];
    if (solved.quiz.includes(q.id)) return q.correctIndex;
    return null;
  };

  const getBaiChoiChoice = (
    r: (typeof BAI_CHOI_ROUNDS)[number]
  ): string | null => {
    if (r.id in questAttempts.baichoi) return questAttempts.baichoi[r.id];
    if (solved.baichoi.includes(r.id)) return r.correctCard;
    return null;
  };

  const getViGiamChoice = (
    r: (typeof VI_GIAM_ROUNDS)[number]
  ): number | null => {
    if (r.id in questAttempts.vigiam) return questAttempts.vigiam[r.id];
    if (solved.vigiam.includes(r.id)) return r.correctIndex;
    return null;
  };

  const getSeqChoice = (
    s: (typeof SEQUENCE_CHALLENGES)[number]
  ): number[] | null => {
    if (s.id in questAttempts.sequence) return questAttempts.sequence[s.id];
    if (solved.sequence.includes(s.id)) return s.steps.map((_, i) => i);
    return null;
  };

  const getSoundChoice = (
    s: (typeof SOUND_SAMPLES)[number]
  ): string | null => {
    if (s.id in questAttempts.soundguess) return questAttempts.soundguess[s.id];
    if (solved.soundguess.includes(s.id)) return s.correct;
    return null;
  };

  const findNextIdx = <T,>(
    currentIdx: number,
    list: T[],
    isLockedFn: (item: T) => boolean
  ): number => {
    const len = list.length;
    if (len <= 1) return 0;
    for (let offset = 1; offset <= len; offset++) {
      const candidate = (currentIdx + offset) % len;
      if (!isLockedFn(list[candidate])) return candidate;
    }
    return (currentIdx + 1) % len;
  };

  // Khởi tạo thứ tự đảo ngẫu nhiên khi chuyển chủ đề Quy trình
  const selectSequenceTopic = (nextIdx: number) => {
    const normalized =
      ((nextIdx % SEQUENCE_CHALLENGES.length) + SEQUENCE_CHALLENGES.length) %
      SEQUENCE_CHALLENGES.length;
    const target = SEQUENCE_CHALLENGES[normalized];
    setSeqIdx(normalized);
    const lockedOrder = getSeqChoice(target);
    setSeqOrder(
      lockedOrder || buildShuffledIndices(target.steps.length, target.id)
    );
    setSeqShowHint(false);
  };

  const moveSeqItem = (pos: number, dir: -1 | 1) => {
    if (getSeqChoice(currentSeq) !== null) return;
    const targetPos = pos + dir;
    if (targetPos < 0 || targetPos >= seqOrder.length) return;
    const copy = [...seqOrder];
    [copy[pos], copy[targetPos]] = [copy[targetPos], copy[pos]];
    setSeqOrder(copy);
  };

  const renderExamOutcomeBanner = (
    bucket: QuestMode,
    modeTitle: string,
    attemptedCount: number,
    correctCount: number,
    totalCount: number,
    goalCount: number,
    onResetView: () => void
  ) => {
    if (totalCount === 0 || attemptedCount < totalCount) return null;
    const passed = correctCount >= goalCount;

    if (passed) {
      return (
        <div className="rounded-xl border border-emerald-400/45 bg-emerald-500/15 p-3.5 text-xs text-emerald-100 leading-relaxed">
          🎉 <strong>Hoàn thành hạng mục {modeTitle}!</strong> Bạn đã làm hết{" "}
          <strong>
            {totalCount}/{totalCount}
          </strong>{" "}
          câu và trả lời đúng{" "}
          <strong>
            {correctCount}/{totalCount}
          </strong>{" "}
          (đạt mục tiêu {goalCount} câu). Toàn bộ kết quả đã được khóa và lưu cố định vào hồ sơ.
        </div>
      );
    }

    return (
      <div className="rounded-xl border border-amber-400/45 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="text-amber-100 leading-relaxed">
          ⚠️ <strong>Chưa đạt chỉ tiêu mục {modeTitle}:</strong> Bạn đã trả lời hết{" "}
          <strong>
            {totalCount}/{totalCount}
          </strong>{" "}
          câu nhưng mới đúng{" "}
          <strong className="text-rose-300">
            {correctCount}/{totalCount}
          </strong>{" "}
          (cần tối thiểu <strong>{goalCount}</strong> câu đúng để vượt qua). Bạn có thể thi lại từ đầu!
        </div>
        <button
          type="button"
          onClick={() => {
            resetQuestBucket(bucket);
            onResetView();
          }}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-2.5 shadow transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Thi lại từ đầu
        </button>
      </div>
    );
  };

  // Thống kê hiện vật theo vùng & nhóm để tính tiến độ từng huy hiệu
  const totalArtifacts = useMemo(
    () => provinces.reduce((sum, p) => sum + (p.objects?.length || 0), 0),
    [provinces]
  );

  const countDiscoveredInProvinces = (provIds: string[]) => {
    const set = new Set(discoveredArtifacts);
    let cnt = 0;
    for (const p of provinces) {
      if (!provIds.includes(p.id)) continue;
      for (const obj of p.objects || []) {
        if (set.has(obj.id)) cnt++;
      }
    }
    return cnt;
  };

  const craftAndCostumeCount = useMemo(() => {
    const set = new Set(discoveredArtifacts);
    let cnt = 0;
    for (const p of provinces) {
      for (const obj of p.objects || []) {
        if (
          set.has(obj.id) &&
          (obj.category === "craft" || obj.category === "costume")
        ) {
          cnt++;
        }
      }
    }
    return cnt;
  }, [provinces, discoveredArtifacts]);

  const getBadgeProgress = (
    b: BadgeItem
  ): { current: number; target: number; unit: string } => {
    const isUnlocked = unlockedBadges.includes(b.id);
    switch (b.id) {
      case "badge-first-step": {
        const cur = Math.min(1, discoveredArtifacts.length);
        return { current: isUnlocked ? 1 : cur, target: 1, unit: "hiện vật" };
      }
      case "badge-xodang": {
        const cur = Math.min(3, countDiscoveredInProvinces(["quang-ngai"]));
        return { current: isUnlocked ? 3 : cur, target: 3, unit: "hiện vật" };
      }
      case "badge-congchieng": {
        const cur = Math.min(
          4,
          countDiscoveredInProvinces(["gia-lai", "dak-lak", "lam-dong"])
        );
        return { current: isUnlocked ? 4 : cur, target: 4, unit: "hiện vật" };
      }
      case "badge-bactrungbo": {
        const cur = Math.min(
          4,
          countDiscoveredInProvinces([
            "thanh-hoa",
            "nghe-an",
            "ha-tinh",
            "thanh-pho-hue",
          ])
        );
        return { current: isUnlocked ? 4 : cur, target: 4, unit: "hiện vật" };
      }
      case "badge-duyenhai": {
        const cur = Math.min(
          4,
          countDiscoveredInProvinces(["quang-tri", "da-nang", "khanh-hoa"])
        );
        return { current: isUnlocked ? 4 : cur, target: 4, unit: "hiện vật" };
      }
      case "badge-baichoi": {
        const cur = Math.min(1, solved.baichoi.length);
        return { current: isUnlocked ? 1 : cur, target: 1, unit: "ván thắng" };
      }
      case "badge-baichoi-master": {
        const cur = Math.min(3, solved.baichoi.length);
        return { current: isUnlocked ? 3 : cur, target: 3, unit: "ván thắng" };
      }
      case "badge-vigiam": {
        const cur = Math.min(2, solved.vigiam.length);
        return { current: isUnlocked ? 2 : cur, target: 2, unit: "canh hát" };
      }
      case "badge-sound-ear": {
        const cur = Math.min(3, solved.soundguess.length);
        return { current: isUnlocked ? 3 : cur, target: 3, unit: "mẫu âm" };
      }
      case "badge-nhanhac": {
        const cur = Math.min(
          3,
          countDiscoveredInProvinces(["thanh-pho-hue", "thanh-hoa"])
        );
        return { current: isUnlocked ? 3 : cur, target: 3, unit: "mốc tư liệu" };
      }
      case "badge-sequence": {
        const cur = Math.min(2, solved.sequence.length);
        return { current: isUnlocked ? 2 : cur, target: 2, unit: "quy trình" };
      }
      case "badge-quiz-scholar": {
        const cur = Math.min(6, solved.quiz.length);
        return { current: isUnlocked ? 6 : cur, target: 6, unit: "câu đúng" };
      }
      case "badge-craft-keeper": {
        const cur = Math.min(5, craftAndCostumeCount);
        return { current: isUnlocked ? 5 : cur, target: 5, unit: "hiện vật" };
      }
      case "badge-traveler-11": {
        const cur = Math.min(11, visitedProvinces.length);
        return { current: isUnlocked ? 11 : cur, target: 11, unit: "tỉnh thành" };
      }
      case "badge-master": {
        const cur = Math.min(15, discoveredArtifacts.length);
        return { current: isUnlocked ? 15 : cur, target: 15, unit: "hiện vật" };
      }
      case "badge-guardian-legend": {
        const cur = Math.min(35, discoveredArtifacts.length);
        return { current: isUnlocked ? 35 : cur, target: 35, unit: "hiện vật" };
      }
      default: {
        const target = b.targetCount || 1;
        return {
          current: isUnlocked ? target : 0,
          target,
          unit: "mốc",
        };
      }
    }
  };

  // Trạng thái hoàn thành từng hạng mục trong 5 thử thách
  const quizGoal = Math.min(6, Math.max(1, activeQuizList.length));
  const questTabs = [
    {
      id: "quiz" as const,
      shortTitle: "1. Trắc nghiệm",
      title: "1. Trắc nghiệm Nhận diện Di sản",
      desc: "Trả lời đúng tối thiểu 6 câu hỏi về 11 vùng văn hóa (+20đ/câu).",
      doneCount: solved.quiz.length,
      totalCount: activeQuizList.length,
      goalCount: quizGoal,
      completed: solved.quiz.length >= quizGoal,
      rewardText: "+20 điểm/câu • Mở Học Giả Trắc Nghiệm",
    },
    {
      id: "baichoi" as const,
      shortTitle: "2. Bài Chòi",
      title: "2. Hội Bài Chòi Đà Nẵng",
      desc: "Nghe câu thai của Anh Hiệu và rút trúng 3 thẻ bài tre (+25đ/ván).",
      doneCount: solved.baichoi.length,
      totalCount: BAI_CHOI_ROUNDS.length,
      goalCount: BAI_CHOI_ROUNDS.length,
      completed: solved.baichoi.length >= BAI_CHOI_ROUNDS.length,
      rewardText: "+25 điểm/ván • Mở Trạng Nguyên Bài Chòi",
    },
    {
      id: "vigiam" as const,
      shortTitle: "3. Ví, Giặm",
      title: "3. Đối đáp Dân ca Ví, Giặm",
      desc: "Chọn câu hát đối đáp đúng vần lưng & ngữ cảnh xứ Nghệ (+25đ/canh).",
      doneCount: solved.vigiam.length,
      totalCount: VI_GIAM_ROUNDS.length,
      goalCount: 2,
      completed: solved.vigiam.length >= 2,
      rewardText: "+25 điểm/canh • Mở Sứ Giả Ví – Giặm",
    },
    {
      id: "sequence" as const,
      shortTitle: "4. Quy trình",
      title: "4. Sắp xếp Quy trình & Lịch sử",
      desc: "Đổi chỗ các bước theo đúng trình tự thời gian & lễ thức (+30đ/chủ đề).",
      doneCount: solved.sequence.length,
      totalCount: SEQUENCE_CHALLENGES.length,
      goalCount: 2,
      completed: solved.sequence.length >= 2,
      rewardText: "+30 điểm/chủ đề • Mở Nghệ Nhân Quy Trình",
    },
    {
      id: "soundguess" as const,
      shortTitle: "5. Đoán âm",
      title: "5. Nghe & Đoán Thanh Âm",
      desc: "Lắng nghe âm sắc nhạc cụ và nhận diện đúng tối thiểu 3 di sản (+20đ/mẫu).",
      doneCount: solved.soundguess.length,
      totalCount: SOUND_SAMPLES.length,
      goalCount: 3,
      completed: solved.soundguess.length >= 3,
      rewardText: "+20 điểm/mẫu • Mở Đôi Tai Thẩm Âm",
    },
  ];

  const completedModesCount = questTabs.filter((t) => t.completed).length;
  const validUnlockedCount = BADGES.filter((b) =>
    unlockedBadges.includes(b.id)
  ).length;

  // Cấp bậc người học theo số huy hiệu đạt được
  const learnerRank = useMemo(() => {
    if (validUnlockedCount >= 13)
      return {
        title: "Tinh Hoa Người Giữ Hồn Việt",
        color: "text-yellow-300 border-yellow-400/50 bg-yellow-400/15",
      };
    if (validUnlockedCount >= 9)
      return {
        title: "Đại Sứ Văn Hóa Hồn Việt 3D",
        color: "text-amber-200 border-amber-300/50 bg-amber-400/15",
      };
    if (validUnlockedCount >= 5)
      return {
        title: "Sứ Giả Kết Nối Vùng Di Sản",
        color: "text-emerald-300 border-emerald-400/40 bg-emerald-500/15",
      };
    if (validUnlockedCount >= 2)
      return {
        title: "Người Bạn Đồng Hành Bản Làng",
        color: "text-sky-300 border-sky-400/40 bg-sky-500/15",
      };
    return {
      title: "Người Khởi Hành Di Sản",
      color: "text-stone-200 border-stone-600 bg-stone-800/80",
    };
  }, [validUnlockedCount]);

  const jumpToBadgeAction = (badge: BadgeItem) => {
    if (
      badge.actionMode &&
      badge.actionMode !== "explore"
    ) {
      setMode(badge.actionMode);
      stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (badge.provinceId && badge.provinceId !== "all") {
      selectProvince(badge.provinceId, true);
      router.push("/");
      return;
    }
    router.push("/bao-tang");
  };

  const filteredBadges = useMemo(() => {
    return BADGES.filter((b) => {
      if (badgeCategoryFilter !== "all" && b.category !== badgeCategoryFilter) {
        return false;
      }
      const isUnlocked = unlockedBadges.includes(b.id);
      if (badgeStatusFilter === "unlocked" && !isUnlocked) return false;
      if (badgeStatusFilter === "locked" && isUnlocked) return false;
      return true;
    });
  }, [badgeCategoryFilter, badgeStatusFilter, unlockedBadges]);

  const categoryTabs: {
    id: "all" | BadgeCategory;
    label: string;
    count: number;
  }[] = [
    { id: "all", label: "Tất cả huy hiệu", count: BADGES.length },
    {
      id: "explore",
      label: "Khám phá Vùng đất",
      count: BADGES.filter((b) => b.category === "explore").length,
    },
    {
      id: "art",
      label: "Nghệ thuật & Diễn xướng",
      count: BADGES.filter((b) => b.category === "art").length,
    },
    {
      id: "knowledge",
      label: "Tri thức & Quy trình",
      count: BADGES.filter((b) => b.category === "knowledge").length,
    },
    {
      id: "mastery",
      label: "Danh hiệu Tinh hoa",
      count: BADGES.filter((b) => b.category === "mastery").length,
    },
  ];

  return (
    <div className="space-y-7 sm:space-y-10">
      {/* ====================================================================
          1. TỔNG QUAN HÀNH TRÌNH & HƯỚNG DẪN RÕ RÀNG CÁCH HOÀN THÀNH NHIỆM VỤ
          ==================================================================== */}
      <div className="rounded-2xl sm:rounded-3xl border border-dongson/35 bg-gradient-to-br from-lacquer-900 via-[#111926] to-lacquer-900 p-4 sm:p-6 lg:p-7 shadow-2xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                <Trophy className="w-3.5 h-3.5" /> Trung tâm Nhiệm vụ & Thành tựu
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border ${learnerRank.color}`}
              >
                <Sparkles className="w-3.5 h-3.5" /> Danh hiệu: {learnerRank.title}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-stone-100">
              Thử Thách Người Giữ Hồn Di Sản
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Trang này giúp bạn{" "}
              <strong className="text-amber-200">
                ôn luyện & kiểm chứng kiến thức thực tế
              </strong>{" "}
              sau khi tham quan 11 không gian di sản 360°, thông qua 5 trò chơi
              tương tác để tích lũy điểm thưởng và mở khóa{" "}
              <strong className="text-amber-200">
                Bộ 16 Huy hiệu Di sản Việt
              </strong>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            className="self-start lg:self-center inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] px-3.5 py-2 text-xs font-semibold text-amber-200 transition"
          >
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>{showGuide ? "Thu gọn hướng dẫn" : "Xem cách hoàn thành"}</span>
            {showGuide ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* THANH ĐỊNH DANH HỒ SƠ HỌC TẬP ĐA THIẾT BỊ (TÊN + MÃ PIN 4 SỐ) */}
        <div
          className={`rounded-2xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            learnerName
              ? "border-emerald-400/35 bg-emerald-500/10"
              : "border-amber-400/35 bg-amber-400/[0.08]"
          }`}
        >
          {learnerName ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5 text-emerald-300" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-emerald-200 truncate">
                      Hồ sơ đang lưu: {learnerName}
                    </span>
                    {learnerUnit && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-900/80 border border-white/10 text-stone-300">
                        {learnerUnit}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-stone-300 mt-0.5">
                    Tiến độ, điểm số và huy hiệu của bạn tự động đồng bộ đám mây — có thể mở lại trên điện thoại hoặc máy tính khác bằng Mã PIN.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setProfileModal({ open: true, tab: "save" })}
                  className="px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-white/15 text-xs font-bold text-amber-200 transition"
                >
                  Sửa hồ sơ / Đổi PIN
                </button>
                <button
                  type="button"
                  onClick={logoutLearnerProfile}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-rose-500/20 border border-white/15 hover:border-rose-400/40 text-xs font-semibold text-stone-300 hover:text-rose-200 transition"
                >
                  <LogOut className="w-3.5 h-3.5" /> Đổi người chơi
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center shrink-0">
                  <UserPlus className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-amber-200">
                    Bạn đang chơi ở chế độ Khách tạm trên trình duyệt này
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-300 mt-0.5 leading-relaxed">
                    Hãy bấm <strong>Lưu Hồ Sơ (Họ tên + Mã PIN 4 số)</strong> để ghi tên lên{" "}
                    <strong>Bảng Vàng Xếp Hạng</strong> và mở lại tiến độ trên mọi thiết bị!
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setProfileModal({ open: true, tab: "save" })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow transition"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Tạo / Lưu Hồ Sơ (PIN)
                </button>
                <button
                  type="button"
                  onClick={() => setProfileModal({ open: true, tab: "login" })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold text-xs transition"
                >
                  <LogIn className="w-3.5 h-3.5" /> Mở lại hồ sơ đã có
                </button>
              </div>
            </>
          )}
        </div>

        {/* 4 Ô CHỈ SỐ TIẾN ĐỘ CÁ NHÂN */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3 sm:p-3.5">
            <div className="text-[11px] text-stone-400">Điểm tích lũy</div>
            <div className="font-display text-xl sm:text-2xl font-bold text-amber-300 mt-0.5">
              {score} <span className="text-xs font-sans text-stone-400">điểm</span>
            </div>
            <div className="text-[10px] text-stone-500 mt-1">
              +10đ/hiện vật • +20–30đ/câu đúng
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3 sm:p-3.5">
            <div className="text-[11px] text-stone-400">Khám phá thực tế</div>
            <div className="font-display text-xl sm:text-2xl font-bold text-emerald-300 mt-0.5">
              {discoveredArtifacts.length}/{totalArtifacts}
            </div>
            <div className="text-[10px] text-stone-500 mt-1">
              Đã ghé {visitedProvinces.length}/{provinces.length} tỉnh thành
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3 sm:p-3.5">
            <div className="text-[11px] text-stone-400">Thử thách vượt qua</div>
            <div className="font-display text-xl sm:text-2xl font-bold text-sky-300 mt-0.5">
              {completedModesCount}/5{" "}
              <span className="text-xs font-sans text-stone-400">hạng mục</span>
            </div>
            <div className="text-[10px] text-stone-500 mt-1">
              Hoàn thành từng mục 1 → 5 bên dưới
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3 sm:p-3.5">
            <div className="text-[11px] text-stone-400">Bộ sưu tập Huy hiệu</div>
            <div className="font-display text-xl sm:text-2xl font-bold text-yellow-200 mt-0.5">
              {validUnlockedCount}/{BADGES.length}{" "}
              <span className="text-xs font-sans text-stone-400">đã mở</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round((validUnlockedCount / BADGES.length) * 100)
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* SƠ ĐỒ 3 BƯỚC DỄ HIỂU: LÀM SAO ĐỂ HOÀN THÀNH NHIỆM VỤ */}
        {showGuide && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-3.5 flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center justify-center shrink-0">
                1
              </div>
              <div className="space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-amber-200">
                  Xem tư liệu 360° & Bảo tàng
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-300 leading-relaxed">
                  Vào từng địa phương bấm xem video/ảnh các node hiện vật để nhận{" "}
                  <strong>+10 điểm/node</strong> và tự động mở nhóm huy hiệu Khám phá vùng đất.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-3.5 flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center shrink-0">
                2
              </div>
              <div className="space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-emerald-200">
                  Vượt qua 5 Thử thách bên dưới
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-300 leading-relaxed">
                  Chọn lần lượt 5 mục từ <strong>Trắc nghiệm, Bài Chòi, Ví Giặm, Sắp xếp quy trình</strong> đến <strong>Đoán âm</strong>. Đạt đủ chỉ tiêu mỗi mục sẽ hiện tích xanh <strong>✓ Hoàn thành</strong>.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-sky-400/25 bg-sky-400/[0.06] p-3.5 flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-400 text-slate-950 font-extrabold text-sm flex items-center justify-center shrink-0">
                3
              </div>
              <div className="space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-sky-200">
                  Mở khóa 16 Huy hiệu & Danh hiệu
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-300 leading-relaxed">
                  Mỗi huy hiệu đều ghi rõ <strong>điều kiện & thanh tiến độ</strong>. Bấm nút ngay trên huy hiệu chưa mở để nhảy thẳng tới nhiệm vụ cần làm!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          2. KHU VỰC 5 THỬ THÁCH TƯƠNG TÁC CÓ THEO DÕI TIẾN ĐỘ TỪNG CÂU
          ==================================================================== */}
      <div ref={stageRef} className="scroll-mt-20 space-y-4">
        {/* Thanh chọn nhanh chế độ chơi 1 hàng ngang trên di động (< lg) */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {questTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`shrink-0 rounded-xl border px-3 py-2 text-xs font-bold transition flex items-center gap-1.5 ${
                mode === item.id
                  ? "border-amber-300 bg-amber-400 text-slate-950 shadow-md"
                  : "border-white/10 bg-lacquer-900 text-stone-200"
              }`}
            >
              <span>{item.shortTitle}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  mode === item.id
                    ? "bg-slate-950/20 text-slate-950"
                    : item.completed
                    ? "bg-emerald-500/25 text-emerald-300"
                    : "bg-white/10 text-stone-300"
                }`}
              >
                {item.completed ? "✓" : `${item.doneCount}/${item.goalCount}`}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Sidebar Menu trên màn hình lớn */}
          <aside className="hidden lg:block lg:col-span-4 bg-lacquer-900 border border-dongson/35 rounded-2xl p-3.5 space-y-2.5">
            <div className="px-1 pb-1 flex items-center justify-between text-xs text-stone-400">
              <span className="font-bold uppercase tracking-wider text-dongson">
                5 Hạng mục Nhiệm vụ
              </span>
              <span>Đã xong {completedModesCount}/5</span>
            </div>

            {questTabs.map((item) => {
              const pct = Math.min(
                100,
                Math.round((item.doneCount / Math.max(1, item.goalCount)) * 100)
              );
              return (
                <button
                  key={item.id}
                  onClick={() => setMode(item.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition space-y-2 ${
                    mode === item.id
                      ? "bg-dongson/20 border-dongson shadow-md"
                      : "bg-lacquer-800 border-stone-800 hover:border-dongson/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-dongson-light leading-snug">
                      {item.title}
                    </h4>
                    <span
                      className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        item.completed
                          ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                          : "bg-slate-900/90 border-stone-700 text-stone-300"
                      }`}
                    >
                      {item.completed
                        ? "✓ Hoàn thành"
                        : `${Math.min(item.doneCount, item.goalCount)}/${item.goalCount}`}
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="w-full h-1.5 bg-slate-950/80 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.completed ? "bg-emerald-400" : "bg-amber-400"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Main Interactive Stage */}
          <div className="lg:col-span-8 bg-lacquer-900 border border-dongson/35 rounded-2xl p-4 sm:p-6 min-h-0 lg:min-h-[490px] flex flex-col justify-between">
            {/* ==================== MODE 1: QUIZ ==================== */}
            {mode === "quiz" &&
              currentQuiz &&
              (() => {
                const lockedAns = getQuizChoice(currentQuiz);
                const quizAttemptedCount = activeQuizList.filter(
                  (q) => getQuizChoice(q) !== null
                ).length;
                const quizRightCount = activeQuizList.filter(
                  (q) => getQuizChoice(q) === q.correctIndex
                ).length;

                return (
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-2.5 sm:px-3 py-1 rounded-full">
                          Câu {(quizIdx % activeQuizList.length) + 1}/
                          {activeQuizList.length} • {currentQuiz.province}
                        </span>
                        {lockedAns !== null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-slate-300">
                            <Lock className="w-3 h-3 text-amber-300" /> Đã khóa kết quả
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-stone-300">
                        Đúng:{" "}
                        <strong className="text-emerald-300">
                          {quizRightCount}/{activeQuizList.length}
                        </strong>{" "}
                        <span className="text-stone-500">
                          (Đã làm {quizAttemptedCount}/{activeQuizList.length} • Cần {quizGoal})
                        </span>
                      </span>
                    </div>

                    {/* Dãy chấm chuyển nhanh câu hỏi (Xanh ✓ = đúng, Đỏ ✗ = sai, Tối = chưa làm) */}
                    <div className="flex flex-wrap gap-1.5">
                      {activeQuizList.map((q, idx) => {
                        const ch = getQuizChoice(q);
                        const isAttempted = ch !== null;
                        const isRight = ch === q.correctIndex;
                        const isCurrent =
                          idx === quizIdx % activeQuizList.length;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setQuizIdx(idx)}
                            className={`h-7 min-w-[30px] px-2 rounded-lg text-[11px] font-bold border transition ${
                              isCurrent
                                ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                                : isAttempted
                                ? isRight
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/45"
                                  : "bg-rose-500/20 text-rose-300 border-rose-400/45"
                                : "bg-slate-950/60 text-stone-400 border-stone-800 hover:border-stone-600"
                            }`}
                            title={`${q.province}${
                              isAttempted
                                ? isRight
                                  ? " (Đã trả lời đúng)"
                                  : " (Đã trả lời sai – Đã khóa)"
                                : " (Chưa trả lời)"
                            }`}
                          >
                            {idx + 1}
                            {isAttempted ? (isRight ? "✓" : "✗") : ""}
                          </button>
                        );
                      })}
                    </div>

                    <h3 className="font-display text-lg sm:text-2xl font-bold text-stone-100 leading-snug">
                      {currentQuiz.question}
                    </h3>

                    <div className="space-y-2.5">
                      {currentQuiz.options.map((opt, idx) => {
                        const isPicked = lockedAns === idx;
                        const isCorrect = idx === currentQuiz.correctIndex;
                        let btnStyle =
                          "bg-lacquer-800 border-stone-800 hover:border-dongson/50";
                        if (lockedAns !== null) {
                          if (isCorrect) {
                            btnStyle =
                              "bg-jade/25 border-jade-light text-white cursor-default";
                          } else if (isPicked) {
                            btnStyle =
                              "bg-vermilion/25 border-vermilion-light text-rose-100 cursor-default";
                          } else {
                            btnStyle =
                              "bg-lacquer-800/60 border-stone-800/80 opacity-65 cursor-default";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={lockedAns !== null}
                            onClick={() => {
                              const right = idx === currentQuiz.correctIndex;
                              const { isFirstReward, correctCountInBucket } =
                                recordQuestAttempt(
                                  "quiz",
                                  currentQuiz.id,
                                  idx,
                                  right,
                                  20
                                );
                              if (right) {
                                if (currentQuiz.badgeTarget) {
                                  unlockBadge(currentQuiz.badgeTarget);
                                }
                                if (correctCountInBucket >= 6) {
                                  unlockBadge("badge-quiz-scholar");
                                }
                                playSoundWithSubtitle(
                                  "imperial-bell",
                                  isFirstReward
                                    ? "Chính xác! Bạn nhận thêm 20 điểm Người Giữ Hồn Di Sản."
                                    : "Chính xác! Câu trả lời đúng đã được khóa vào kết quả."
                                );
                              }
                            }}
                            className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 text-sm transition ${btnStyle}`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-7 h-7 rounded-lg bg-dongson text-lacquer-950 font-extrabold text-xs flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {lockedAns !== null && isPicked && (
                              <span
                                className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isCorrect
                                    ? "bg-emerald-500/30 text-emerald-200"
                                    : "bg-rose-500/30 text-rose-200"
                                }`}
                              >
                                {isCorrect ? "Bạn chọn ✓" : "Bạn chọn ✗"}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {lockedAns !== null && (
                      <div
                        className={`p-4 rounded-xl border text-xs text-stone-200 leading-relaxed ${
                          lockedAns === currentQuiz.correctIndex
                            ? "bg-jade/10 border-jade/40"
                            : "bg-vermilion/10 border-vermilion/35"
                        }`}
                      >
                        <strong
                          className={`block mb-1 ${
                            lockedAns === currentQuiz.correctIndex
                              ? "text-jade-light"
                              : "text-amber-200"
                          }`}
                        >
                          {lockedAns === currentQuiz.correctIndex
                            ? "✓ Bạn đã trả lời ĐÚNG câu này (Đã khóa kết quả):"
                            : `✗ Bạn đã chọn phương án ${String.fromCharCode(
                                65 + lockedAns
                              )} (Chưa đúng – Đáp án chuẩn là ${String.fromCharCode(
                                65 + currentQuiz.correctIndex
                              )}):`}
                        </strong>
                        {currentQuiz.explanation}
                      </div>
                    )}

                    {renderExamOutcomeBanner(
                      "quiz",
                      "Trắc nghiệm",
                      quizAttemptedCount,
                      quizRightCount,
                      activeQuizList.length,
                      quizGoal,
                      () => setQuizIdx(0)
                    )}

                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setQuizIdx((i) =>
                            findNextIdx(
                              i,
                              activeQuizList,
                              (q) => getQuizChoice(q) !== null
                            )
                          )
                        }
                        className="px-4 py-2.5 rounded-xl text-xs font-bold bg-dongson text-lacquer-950 hover:brightness-110 transition"
                      >
                        {quizAttemptedCount < activeQuizList.length
                          ? "Câu chưa làm tiếp theo →"
                          : "Xem câu kế tiếp →"}
                      </button>
                    </div>
                  </div>
                );
              })()}

            {/* ==================== MODE 2: BÀI CHÒI ĐÀ NẴNG ==================== */}
            {mode === "baichoi" &&
              (() => {
                const lockedCard = getBaiChoiChoice(currentBaiChoi);
                const bcAttemptedCount = BAI_CHOI_ROUNDS.filter(
                  (r) => getBaiChoiChoice(r) !== null
                ).length;
                const bcRightCount = BAI_CHOI_ROUNDS.filter(
                  (r) => getBaiChoiChoice(r) === r.correctCard
                ).length;

                return (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                          🎋 Hội Bài Chòi • Ván{" "}
                          {(baiChoiIdx % BAI_CHOI_ROUNDS.length) + 1}/
                          {BAI_CHOI_ROUNDS.length}
                        </span>
                        {lockedCard !== null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-slate-300">
                            <Lock className="w-3 h-3 text-amber-300" /> Đã khóa ván này
                          </span>
                        )}
                        <span className="text-xs text-emerald-300 font-semibold">
                          Thắng: {bcRightCount}/{BAI_CHOI_ROUNDS.length}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          playSoundWithSubtitle(
                            "baichoi-chant",
                            `Anh Hiệu hô: ${currentBaiChoi.chant}`,
                            "Nghệ thuật Bài Chòi Đà Nẵng"
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-dongson/20 border border-dongson text-dongson-light hover:bg-dongson/30 transition"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Nghe tiếng phách & câu thai
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {BAI_CHOI_ROUNDS.map((r, idx) => {
                        const ch = getBaiChoiChoice(r);
                        const isAttempted = ch !== null;
                        const isRight = ch === r.correctCard;
                        const active =
                          idx === baiChoiIdx % BAI_CHOI_ROUNDS.length;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setBaiChoiIdx(idx)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                              active
                                ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                                : isAttempted
                                ? isRight
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/45"
                                  : "bg-rose-500/20 text-rose-300 border-rose-400/45"
                                : "bg-slate-950/60 text-stone-400 border-stone-800"
                            }`}
                          >
                            Ván {idx + 1}{" "}
                            {isAttempted ? (isRight ? "✓" : "✗") : ""}
                          </button>
                        );
                      })}
                    </div>

                    <div className="p-4 rounded-xl bg-vermilion/10 border border-dongson/40 space-y-2">
                      <div className="text-xs font-bold uppercase text-dongson">
                        Anh Hiệu rút ống thẻ và hô câu thai:
                      </div>
                      <p className="font-display italic text-lg sm:text-xl text-dongson-light leading-relaxed">
                        {currentBaiChoi.chant}
                      </p>
                      <p className="text-xs text-stone-300">
                        💡 Gợi ý giải nghĩa: {currentBaiChoi.hint}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {currentBaiChoi.cards.map((c) => {
                        const isPicked = lockedCard === c.name;
                        const isCorrectCard =
                          c.name === currentBaiChoi.correctCard;
                        let cardCls =
                          "bg-lacquer-800 border-dongson/40 hover:border-dongson-light hover:-translate-y-1";
                        if (lockedCard !== null) {
                          if (isCorrectCard) {
                            cardCls =
                              "bg-jade/25 border-jade-light cursor-default";
                          } else if (isPicked) {
                            cardCls =
                              "bg-vermilion/25 border-vermilion-light cursor-default";
                          } else {
                            cardCls =
                              "bg-lacquer-800/60 border-stone-800 opacity-60 cursor-default";
                          }
                        }

                        return (
                          <button
                            key={c.name}
                            type="button"
                            disabled={lockedCard !== null}
                            onClick={() => {
                              const win = c.name === currentBaiChoi.correctCard;
                              const { correctCountInBucket } =
                                recordQuestAttempt(
                                  "baichoi",
                                  currentBaiChoi.id,
                                  c.name,
                                  win,
                                  25
                                );
                              if (win) {
                                unlockBadge("badge-baichoi");
                                if (
                                  correctCountInBucket >= BAI_CHOI_ROUNDS.length
                                ) {
                                  unlockBadge("badge-baichoi-master");
                                }
                                playSoundWithSubtitle(
                                  "baichoi-chant",
                                  `Tới rồi! Chòi bạn đã trúng quân bài "${c.name}"!`
                                );
                              }
                            }}
                            className={`p-4 rounded-xl border-2 text-center transition ${cardCls}`}
                          >
                            <div className="text-3xl mb-1">{c.icon}</div>
                            <div className="text-[10px] uppercase text-dongson font-bold">
                              {c.pho}
                            </div>
                            <div className="font-display text-lg font-bold text-white">
                              {c.name}
                            </div>
                            <div className="text-[11px] text-stone-400 mt-0.5">
                              {c.desc}
                            </div>
                            {lockedCard !== null && isPicked && (
                              <span
                                className={`mt-1.5 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isCorrectCard
                                    ? "bg-emerald-500/30 text-emerald-200"
                                    : "bg-rose-500/30 text-rose-200"
                                }`}
                              >
                                {isCorrectCard ? "Bạn chọn ✓" : "Bạn chọn ✗"}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {lockedCard !== null && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs text-stone-200 ${
                          lockedCard === currentBaiChoi.correctCard
                            ? "bg-jade/10 border-jade/40"
                            : "bg-vermilion/10 border-vermilion/35"
                        }`}
                      >
                        {lockedCard === currentBaiChoi.correctCard
                          ? `🎉 Gõ mõ TỚI RỒI! Quân bài "${lockedCard}" khớp hoàn toàn với câu thai của Anh Hiệu (Đã khóa kết quả).`
                          : `✗ Bạn đã rút quân "${lockedCard}" (Chưa trúng – Câu thai này ứng với quân bài "${currentBaiChoi.correctCard}").`}
                      </div>
                    )}

                    {renderExamOutcomeBanner(
                      "baichoi",
                      "Hội Bài Chòi",
                      bcAttemptedCount,
                      bcRightCount,
                      BAI_CHOI_ROUNDS.length,
                      BAI_CHOI_ROUNDS.length,
                      () => setBaiChoiIdx(0)
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setBaiChoiIdx((i) =>
                            findNextIdx(
                              i,
                              BAI_CHOI_ROUNDS,
                              (r) => getBaiChoiChoice(r) !== null
                            )
                          )
                        }
                        className="px-4 py-2.5 rounded-xl text-xs font-bold bg-dongson text-lacquer-950 hover:brightness-110 transition"
                      >
                        {bcAttemptedCount < BAI_CHOI_ROUNDS.length
                          ? "Rút ống thẻ ván tiếp theo →"
                          : "Xem ván kế tiếp →"}
                      </button>
                    </div>
                  </div>
                );
              })()}

            {/* ==================== MODE 3: ĐỐI ĐÁP VÍ GIẶM ==================== */}
            {mode === "vigiam" &&
              (() => {
                const lockedVg = getViGiamChoice(currentViGiam);
                const vgAttemptedCount = VI_GIAM_ROUNDS.filter(
                  (r) => getViGiamChoice(r) !== null
                ).length;
                const vgRightCount = VI_GIAM_ROUNDS.filter(
                  (r) => getViGiamChoice(r) === r.correctIndex
                ).length;

                return (
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-2.5 sm:px-3 py-1 rounded-full">
                          🎶 Đối đáp Ví, Giặm • Canh{" "}
                          {(viGiamIdx % VI_GIAM_ROUNDS.length) + 1}/
                          {VI_GIAM_ROUNDS.length}
                        </span>
                        {lockedVg !== null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-slate-300">
                            <Lock className="w-3 h-3 text-amber-300" /> Đã khóa canh hát
                          </span>
                        )}
                        <span className="text-xs text-emerald-300 font-semibold">
                          Đúng: {vgRightCount}/{VI_GIAM_ROUNDS.length} (Cần 2)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          playSoundWithSubtitle(
                            "vigiam-song",
                            currentViGiam.artistCall,
                            "Dân ca Ví, Giặm Nghệ Tĩnh"
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-dongson/20 border border-dongson text-dongson-light hover:bg-dongson/30 transition"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Nghe làn điệu Ví, Giặm
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {VI_GIAM_ROUNDS.map((r, idx) => {
                        const ch = getViGiamChoice(r);
                        const isAttempted = ch !== null;
                        const isRight = ch === r.correctIndex;
                        const active =
                          idx === viGiamIdx % VI_GIAM_ROUNDS.length;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setViGiamIdx(idx)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                              active
                                ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                                : isAttempted
                                ? isRight
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/45"
                                  : "bg-rose-500/20 text-rose-300 border-rose-400/45"
                                : "bg-slate-950/60 text-stone-400 border-stone-800"
                            }`}
                          >
                            Canh hát {idx + 1}{" "}
                            {isAttempted ? (isRight ? "✓" : "✗") : ""}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-xs text-stone-300">
                      {currentViGiam.context}
                    </p>

                    <div className="p-3.5 sm:p-4 rounded-r-xl bg-dongson/10 border-l-4 border-dongson font-display text-base sm:text-xl text-dongson-light whitespace-pre-line">
                      {currentViGiam.artistCall}
                    </div>

                    <div className="space-y-2.5">
                      {currentViGiam.options.map((opt, idx) => {
                        const isPicked = lockedVg === idx;
                        const isCorrect = idx === currentViGiam.correctIndex;
                        let rowCls =
                          "bg-lacquer-800 border-stone-800 hover:border-dongson/40";
                        if (lockedVg !== null) {
                          if (isCorrect) {
                            rowCls =
                              "bg-jade/25 border-jade-light text-white cursor-default";
                          } else if (isPicked) {
                            rowCls =
                              "bg-vermilion/25 border-vermilion-light text-rose-100 cursor-default";
                          } else {
                            rowCls =
                              "bg-lacquer-800/60 border-stone-800 opacity-65 cursor-default";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={lockedVg !== null}
                            onClick={() => {
                              const right = idx === currentViGiam.correctIndex;
                              const { correctCountInBucket } =
                                recordQuestAttempt(
                                  "vigiam",
                                  currentViGiam.id,
                                  idx,
                                  right,
                                  25
                                );
                              if (right) {
                                if (correctCountInBucket >= 2) {
                                  unlockBadge("badge-vigiam");
                                }
                                playSoundWithSubtitle(
                                  "vigiam-song",
                                  "Câu đối đáp chuẩn xác, đúng vần lưng Ví Giặm xứ Nghệ!"
                                );
                              }
                            }}
                            className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 text-sm transition ${rowCls}`}
                          >
                            <span>{opt}</span>
                            {lockedVg !== null && isPicked && (
                              <span
                                className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isCorrect
                                    ? "bg-emerald-500/30 text-emerald-200"
                                    : "bg-rose-500/30 text-rose-200"
                                }`}
                              >
                                {isCorrect ? "Bạn chọn ✓" : "Bạn chọn ✗"}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {lockedVg !== null && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs text-stone-200 leading-relaxed ${
                          lockedVg === currentViGiam.correctIndex
                            ? "bg-jade/10 border-jade/40"
                            : "bg-vermilion/10 border-vermilion/35"
                        }`}
                      >
                        <strong className="block mb-1 text-amber-200">
                          {lockedVg === currentViGiam.correctIndex
                            ? "✓ Bạn đã đối đáp ĐÚNG canh hát này:"
                            : "✗ Câu đối bạn chọn chưa khớp vần lưng – Giải thích chuẩn:"}
                        </strong>
                        {currentViGiam.explanation}
                      </div>
                    )}

                    {renderExamOutcomeBanner(
                      "vigiam",
                      "Đối đáp Ví, Giặm",
                      vgAttemptedCount,
                      vgRightCount,
                      VI_GIAM_ROUNDS.length,
                      2,
                      () => setViGiamIdx(0)
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setViGiamIdx((i) =>
                            findNextIdx(
                              i,
                              VI_GIAM_ROUNDS,
                              (r) => getViGiamChoice(r) !== null
                            )
                          )
                        }
                        className="px-4 py-2.5 rounded-xl text-xs font-bold bg-dongson text-lacquer-950 hover:brightness-110 transition"
                      >
                        {vgAttemptedCount < VI_GIAM_ROUNDS.length
                          ? "Canh hát tiếp theo →"
                          : "Xem canh hát kế tiếp →"}
                      </button>
                    </div>
                  </div>
                );
              })()}

            {/* ==================== MODE 4: SẮP XẾP QUY TRÌNH & LỊCH SỬ ==================== */}
            {mode === "sequence" &&
              (() => {
                const lockedOrder = getSeqChoice(currentSeq);
                const displayOrder = lockedOrder || seqOrder;
                const isSeqRight =
                  lockedOrder !== null &&
                  lockedOrder.every((origIdx, posIdx) => origIdx === posIdx);
                const seqAttemptedCount = SEQUENCE_CHALLENGES.filter(
                  (s) => getSeqChoice(s) !== null
                ).length;
                const seqRightCount = SEQUENCE_CHALLENGES.filter((s) => {
                  const ch = getSeqChoice(s);
                  return ch !== null && ch.every((o, p) => o === p);
                }).length;

                return (
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                          ⏳ Sắp xếp Quy trình (
                          {(seqIdx % SEQUENCE_CHALLENGES.length) + 1}/
                          {SEQUENCE_CHALLENGES.length})
                        </span>
                        {lockedOrder !== null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-slate-300">
                            <Lock className="w-3 h-3 text-amber-300" /> Đã khóa chủ đề
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-emerald-300 font-semibold">
                        Xếp đúng: {seqRightCount}/{SEQUENCE_CHALLENGES.length} (Cần 2)
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {SEQUENCE_CHALLENGES.map((seq, idx) => {
                        const ch = getSeqChoice(seq);
                        const isAttempted = ch !== null;
                        const isRight =
                          ch !== null && ch.every((o, p) => o === p);
                        const active =
                          idx === seqIdx % SEQUENCE_CHALLENGES.length;
                        return (
                          <button
                            key={seq.id}
                            type="button"
                            onClick={() => selectSequenceTopic(idx)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                              active
                                ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                                : isAttempted
                                ? isRight
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/45"
                                  : "bg-rose-500/20 text-rose-300 border-rose-400/45"
                                : "bg-slate-950/60 text-stone-400 border-stone-800"
                            }`}
                          >
                            Chủ đề {idx + 1}{" "}
                            {isAttempted ? (isRight ? "✓" : "✗") : ""}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-dongson-light">
                        {currentSeq.title}
                      </h3>
                      <p className="text-xs text-stone-400 mt-1">
                        {lockedOrder === null ? (
                          <>
                            Dùng nút{" "}
                            <strong className="text-stone-200">
                              ↑ Lên / ↓ Xuống
                            </strong>{" "}
                            để xếp đúng thứ tự từ Bước 1 đến Bước{" "}
                            {currentSeq.steps.length}, sau đó bấm{" "}
                            <strong className="text-amber-200">
                              Chốt & Kiểm tra trình tự
                            </strong>{" "}
                            (mỗi chủ đề chốt 1 lần).
                          </>
                        ) : (
                          "Chủ đề này đã được chốt kết quả. Bạn có thể xem lại thứ tự bên dưới:"
                        )}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {displayOrder.map((stepOriginalIdx, positionIdx) => {
                        const rawText = stripLeadingStepNumber(
                          currentSeq.steps[stepOriginalIdx] || ""
                        );
                        const isPositionCorrect =
                          stepOriginalIdx === positionIdx;

                        let rowClass = "bg-lacquer-800 border-dongson/30";
                        if (lockedOrder !== null) {
                          rowClass = isPositionCorrect
                            ? "bg-jade/20 border-jade-light"
                            : "bg-vermilion/20 border-vermilion-light";
                        }

                        return (
                          <div
                            key={`${currentSeq.id}-${stepOriginalIdx}`}
                            className={`p-3 sm:p-3.5 rounded-xl border flex items-center justify-between gap-3 text-xs sm:text-sm text-stone-100 transition ${rowClass}`}
                          >
                            <div className="flex items-start sm:items-center gap-3 min-w-0">
                              <span className="px-2.5 py-1 rounded-lg bg-dongson text-lacquer-950 font-extrabold text-xs shrink-0">
                                Vị trí {positionIdx + 1}
                              </span>
                              <span className="leading-relaxed">{rawText}</span>
                            </div>

                            {lockedOrder === null ? (
                              <div className="flex flex-col sm:flex-row gap-1 shrink-0">
                                <button
                                  type="button"
                                  disabled={positionIdx === 0}
                                  onClick={() => moveSeqItem(positionIdx, -1)}
                                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-stone-200 hover:border-amber-300 disabled:opacity-30 transition"
                                  title="Đưa lên trên"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    positionIdx === displayOrder.length - 1
                                  }
                                  onClick={() => moveSeqItem(positionIdx, 1)}
                                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-stone-200 hover:border-amber-300 disabled:opacity-30 transition"
                                  title="Đưa xuống dưới"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <span
                                className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isPositionCorrect
                                    ? "bg-emerald-500/30 text-emerald-200"
                                    : "bg-rose-500/30 text-rose-200"
                                }`}
                              >
                                {isPositionCorrect
                                  ? "Đúng chỗ ✓"
                                  : `Đúng là Bước ${stepOriginalIdx + 1}`}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {lockedOrder === null && seqShowHint && (
                      <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/35 text-xs text-amber-100">
                        💡 <strong>Gợi ý Bước 1 mở đầu:</strong> “
                        {stripLeadingStepNumber(currentSeq.steps[0])}”
                      </div>
                    )}

                    {lockedOrder !== null && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                          isSeqRight
                            ? "bg-jade/15 border-jade/40 text-jade-light font-semibold"
                            : "bg-vermilion/10 border-vermilion/35 text-stone-200"
                        }`}
                      >
                        {isSeqRight ? (
                          <>
                            🎉 Chính xác tuyệt đối! Bạn đã nắm vững trình tự chuẩn mực của{" "}
                            {currentSeq.title} (Đã khóa kết quả).
                          </>
                        ) : (
                          <div className="space-y-1.5">
                            <strong className="text-amber-200 block">
                              ✗ Thứ tự bạn chốt chưa hoàn toàn khớp – Trình tự chuẩn từ 1 đến{" "}
                              {currentSeq.steps.length} là:
                            </strong>
                            {currentSeq.steps.map((st, i) => (
                              <div key={i} className="text-stone-300">
                                <strong>Bước {i + 1}:</strong>{" "}
                                {stripLeadingStepNumber(st)}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {renderExamOutcomeBanner(
                      "sequence",
                      "Sắp xếp Quy trình",
                      seqAttemptedCount,
                      seqRightCount,
                      SEQUENCE_CHALLENGES.length,
                      2,
                      () => {
                        const first = SEQUENCE_CHALLENGES[0];
                        setSeqIdx(0);
                        setSeqOrder(
                          buildShuffledIndices(first.steps.length, first.id)
                        );
                      }
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      {lockedOrder === null ? (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const isAllRight = seqOrder.every(
                                (origIdx, posIdx) => origIdx === posIdx
                              );
                              const { correctCountInBucket } =
                                recordQuestAttempt(
                                  "sequence",
                                  currentSeq.id,
                                  [...seqOrder],
                                  isAllRight,
                                  30
                                );
                              if (isAllRight) {
                                if (correctCountInBucket >= 2) {
                                  unlockBadge("badge-sequence");
                                }
                                playSoundWithSubtitle(
                                  "gong-xodang",
                                  `Xuất sắc! Đã sắp xếp đúng: ${currentSeq.title}`
                                );
                              }
                            }}
                            className="px-4 py-2.5 rounded-xl font-bold text-xs bg-dongson text-lacquer-950 hover:brightness-110 transition"
                          >
                            ✓ Chốt & Kiểm tra trình tự (+30 điểm)
                          </button>

                          <button
                            type="button"
                            onClick={() => setSeqShowHint((v) => !v)}
                            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white/[0.06] border border-white/10 text-stone-300 hover:text-white transition"
                          >
                            💡 Gợi ý bước đầu
                          </button>
                        </div>
                      ) : (
                        <span />
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          selectSequenceTopic(
                            findNextIdx(
                              seqIdx,
                              SEQUENCE_CHALLENGES,
                              (s) => getSeqChoice(s) !== null
                            )
                          )
                        }
                        className="px-4 py-2.5 rounded-xl text-xs font-bold bg-dongson text-lacquer-950 hover:brightness-110 transition"
                      >
                        {seqAttemptedCount < SEQUENCE_CHALLENGES.length
                          ? "Chủ đề chưa làm tiếp theo →"
                          : "Xem chủ đề kế tiếp →"}
                      </button>
                    </div>
                  </div>
                );
              })()}

            {/* ==================== MODE 5: NGHE VÀ ĐOÁN THANH ÂM ==================== */}
            {mode === "soundguess" &&
              (() => {
                const lockedSnd = getSoundChoice(currentSoundSample);
                const sndAttemptedCount = SOUND_SAMPLES.filter(
                  (s) => getSoundChoice(s) !== null
                ).length;
                const sndRightCount = SOUND_SAMPLES.filter(
                  (s) => getSoundChoice(s) === s.correct
                ).length;

                return (
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                          🎧 Nghe & Đoán Thanh Âm • Mẫu{" "}
                          {(soundGuessIdx % SOUND_SAMPLES.length) + 1}/
                          {SOUND_SAMPLES.length}
                        </span>
                        {lockedSnd !== null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-slate-300">
                            <Lock className="w-3 h-3 text-amber-300" /> Đã khóa mẫu này
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-emerald-300 font-semibold">
                        Đúng: {sndRightCount}/{SOUND_SAMPLES.length} (Cần 3)
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {SOUND_SAMPLES.map((s, idx) => {
                        const ch = getSoundChoice(s);
                        const isAttempted = ch !== null;
                        const isRight = ch === s.correct;
                        const active =
                          idx === soundGuessIdx % SOUND_SAMPLES.length;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setSoundGuessIdx(idx)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                              active
                                ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                                : isAttempted
                                ? isRight
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/45"
                                  : "bg-rose-500/20 text-rose-300 border-rose-400/45"
                                : "bg-slate-950/60 text-stone-400 border-stone-800"
                            }`}
                          >
                            Mẫu {idx + 1}{" "}
                            {isAttempted ? (isRight ? "✓" : "✗") : ""}
                          </button>
                        );
                      })}
                    </div>

                    <h3 className="font-display text-lg sm:text-2xl font-bold text-stone-100">
                      Bấm phát mẫu âm thanh và đoán đúng loại hình di sản âm nhạc:
                    </h3>

                    <button
                      type="button"
                      onClick={() =>
                        playSoundWithSubtitle(
                          currentSoundSample.preset,
                          currentSoundSample.subtitle,
                          "Thử thách Nghe & Đoán"
                        )
                      }
                      className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm bg-dongson text-lacquer-950 shadow-lg hover:brightness-110 transition"
                    >
                      <Volume2 className="w-4 h-4" /> Phát Mẫu Âm Thanh Di Sản
                    </button>

                    <div className="space-y-2.5">
                      {currentSoundSample.options.map((opt, idx) => {
                        const isPicked = lockedSnd === opt;
                        const isCorrect = opt === currentSoundSample.correct;
                        let rowCls =
                          "bg-lacquer-800 border-stone-800 hover:border-dongson/40";
                        if (lockedSnd !== null) {
                          if (isCorrect) {
                            rowCls =
                              "bg-jade/25 border-jade-light text-white cursor-default";
                          } else if (isPicked) {
                            rowCls =
                              "bg-vermilion/25 border-vermilion-light text-rose-100 cursor-default";
                          } else {
                            rowCls =
                              "bg-lacquer-800/60 border-stone-800 opacity-65 cursor-default";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={lockedSnd !== null}
                            onClick={() => {
                              const right = opt === currentSoundSample.correct;
                              const { correctCountInBucket } =
                                recordQuestAttempt(
                                  "soundguess",
                                  currentSoundSample.id,
                                  opt,
                                  right,
                                  20
                                );
                              if (right) {
                                if (correctCountInBucket >= 3) {
                                  unlockBadge("badge-sound-ear");
                                }
                                playSoundWithSubtitle(
                                  "imperial-bell",
                                  "Chính xác! Bạn có đôi tai thẩm âm di sản rất nhạy bén!"
                                );
                              }
                            }}
                            className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 text-sm transition ${rowCls}`}
                          >
                            <span>{opt}</span>
                            {lockedSnd !== null && isPicked && (
                              <span
                                className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isCorrect
                                    ? "bg-emerald-500/30 text-emerald-200"
                                    : "bg-rose-500/30 text-rose-200"
                                }`}
                              >
                                {isCorrect ? "Bạn chọn ✓" : "Bạn chọn ✗"}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {lockedSnd !== null && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs text-stone-200 leading-relaxed ${
                          lockedSnd === currentSoundSample.correct
                            ? "bg-jade/10 border-jade/40"
                            : "bg-vermilion/10 border-vermilion/35"
                        }`}
                      >
                        {lockedSnd === currentSoundSample.correct
                          ? `✓ Chính xác! ${currentSoundSample.explanation}`
                          : `✗ Bạn đã chọn chưa đúng mẫu âm này — Đáp án đúng là "${currentSoundSample.correct}". ${currentSoundSample.explanation}`}
                      </div>
                    )}

                    {renderExamOutcomeBanner(
                      "soundguess",
                      "Nghe & Đoán Thanh Âm",
                      sndAttemptedCount,
                      sndRightCount,
                      SOUND_SAMPLES.length,
                      3,
                      () => setSoundGuessIdx(0)
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setSoundGuessIdx((i) =>
                            findNextIdx(
                              i,
                              SOUND_SAMPLES,
                              (s) => getSoundChoice(s) !== null
                            )
                          )
                        }
                        className="px-4 py-2.5 rounded-xl text-xs font-bold bg-dongson text-lacquer-950 hover:brightness-110 transition"
                      >
                        {sndAttemptedCount < SOUND_SAMPLES.length
                          ? "Mẫu âm thanh tiếp theo →"
                          : "Xem mẫu kế tiếp →"}
                      </button>
                    </div>
                  </div>
                );
              })()}
          </div>
        </div>
      </div>

      {/* ====================================================================
          3. BỘ SƯU TẬP 16 HUY HIỆU HỌC TẬP ĐA DẠNG CẤP BẬC & HÌNH DÁNG SVG
          ==================================================================== */}
      <div className="space-y-4 sm:space-y-5 pt-3 sm:pt-5 border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Award className="w-4 h-4" /> Hệ thống Thành tựu 4 Cấp độ
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-dongson-light">
              Bộ Sưu Tập Huy Hiệu Học Tập ({validUnlockedCount}/{BADGES.length})
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Gồm 4 nhóm huy hiệu (Đồng Đông Sơn • Ngọc Bích • Chu Sa • Hoàng Kim). Bấm vào huy hiệu chưa mở để thực hiện ngay nhiệm vụ tương ứng!
            </p>
          </div>

          {/* Bộ lọc Đã nhận / Chưa mở */}
          <div className="inline-flex self-start rounded-xl bg-lacquer-900 border border-stone-800 p-1 text-xs">
            {[
              { id: "all" as const, label: `Tất cả (${BADGES.length})` },
              { id: "unlocked" as const, label: `Đã nhận (${validUnlockedCount})` },
              {
                id: "locked" as const,
                label: `Chưa mở (${BADGES.length - validUnlockedCount})`,
              },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setBadgeStatusFilter(st.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                  badgeStatusFilter === st.id
                    ? "bg-amber-400 text-slate-950"
                    : "text-stone-400 hover:text-stone-200"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bộ lọc theo 4 Nhóm Chủ đề Huy hiệu */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {categoryTabs.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setBadgeCategoryFilter(cat.id)}
              className={`shrink-0 px-3.5 py-2 rounded-xl border text-xs font-bold transition ${
                badgeCategoryFilter === cat.id
                  ? "bg-dongson/20 border-dongson text-amber-200 shadow"
                  : "bg-lacquer-900 border-stone-800 text-stone-400 hover:border-stone-700 hover:text-stone-200"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {filteredBadges.length === 0 ? (
          <div className="rounded-2xl border border-stone-800 bg-lacquer-900/60 p-8 text-center text-sm text-stone-400">
            Chưa có huy hiệu nào trong bộ lọc hiện tại. Hãy chọn{" "}
            <button
              type="button"
              onClick={() => {
                setBadgeCategoryFilter("all");
                setBadgeStatusFilter("all");
              }}
              className="text-amber-300 underline font-semibold"
            >
              Xem tất cả huy hiệu
            </button>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {filteredBadges.map((b) => {
              const isUnlocked = unlockedBadges.includes(b.id);
              const tier = b.tier || "bronze";
              const meta = TIER_META[tier];
              const prog = getBadgeProgress(b);
              const pct = Math.min(
                100,
                Math.round((prog.current / Math.max(1, prog.target)) * 100)
              );

              return (
                <div
                  key={b.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between transition duration-300 ${
                    isUnlocked
                      ? `bg-gradient-to-b ${meta.cardBg} ${meta.cardBorder}`
                      : "bg-lacquer-900/75 border-stone-800 hover:border-stone-700"
                  }`}
                >
                  <div className="space-y-3">
                    {/* Hàng trên: Hạng huy hiệu + Trạng thái */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${meta.pillClass}`}
                      >
                        {meta.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          isUnlocked
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                            : "bg-slate-900 text-stone-400 border border-stone-800"
                        }`}
                      >
                        {isUnlocked ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> Đã nhận
                          </>
                        ) : (
                          "Chưa mở"
                        )}
                      </span>
                    </div>

                    {/* Huy hiệu SVG riêng biệt */}
                    <div className="pt-1">
                      <HeritageBadgeEmblem
                        artKey={b.artKey}
                        tier={tier}
                        unlocked={isUnlocked}
                      />
                    </div>

                    {/* Tên & Mô tả */}
                    <div className="text-center space-y-1">
                      <h4
                        className={`font-display text-base font-bold leading-snug ${
                          isUnlocked ? "text-amber-100" : "text-stone-200"
                        }`}
                      >
                        {b.title}
                      </h4>
                      <p className="text-xs text-stone-400 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>

                  {/* Khu vực Tiến độ & Nút hành động thực hiện */}
                  <div className="mt-4 pt-3 border-t border-white/[0.07] space-y-2.5">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-stone-400">Tiến độ mở khóa</span>
                        <span
                          className={`font-bold ${
                            isUnlocked ? "text-emerald-300" : "text-amber-200"
                          }`}
                        >
                          {prog.current}/{prog.target} {prog.unit}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isUnlocked ? "bg-emerald-400" : "bg-amber-400/80"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {b.howToUnlock && (
                      <p className="text-[11px] text-stone-300 bg-slate-950/60 border border-white/[0.06] rounded-xl px-2.5 py-2 leading-relaxed">
                        <strong className="text-amber-300">Cách nhận:</strong>{" "}
                        {b.howToUnlock}
                      </p>
                    )}

                    {!isUnlocked && (
                      <button
                        type="button"
                        onClick={() => jumpToBadgeAction(b)}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-amber-400 hover:text-slate-950 border border-white/10 hover:border-amber-300 px-3 py-2 text-xs font-bold text-amber-200 transition"
                      >
                        {b.actionMode && b.actionMode !== "explore" ? (
                          <>
                            <BookOpen className="w-3.5 h-3.5" /> Làm thử thách ngay
                          </>
                        ) : (
                          <>
                            <Compass className="w-3.5 h-3.5" /> Khám phá vùng đất
                          </>
                        )}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ====================================================================
          4. BẢNG VÀNG XẾP HẠNG NGƯỜI GIỮ HỒN DI SẢN
          ==================================================================== */}
      <div className="space-y-4 sm:space-y-5 pt-4 sm:pt-6 border-t border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Crown className="w-4 h-4" /> Vinh danh thành tích học tập
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-dongson-light">
              Bảng Vàng Người Giữ Hồn Di Sản
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Xếp hạng trực tiếp theo tổng điểm tích lũy, số huy hiệu mở khóa và hành trình khám phá 11 địa phương.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!learnerName && (
              <button
                type="button"
                onClick={() => setProfileModal({ open: true, tab: "save" })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3.5 py-2 transition"
              >
                <UserPlus className="w-3.5 h-3.5" /> Ghi danh tên bạn lên Bảng Vàng
              </button>
            )}
            <button
              type="button"
              onClick={() => void fetchLeaderboard()}
              disabled={loadingBoard}
              className="inline-flex items-center gap-1.5 rounded-xl bg-lacquer-900 hover:bg-slate-800 border border-stone-700 px-3 py-2 text-xs font-semibold text-stone-300 transition disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingBoard ? "animate-spin" : ""}`}
              />
              <span>Làm mới</span>
            </button>
          </div>
        </div>

        {leaderboard.length === 0 ? (
          <div className="rounded-2xl border border-stone-800 bg-lacquer-900/60 p-8 text-center space-y-3">
            <Medal className="w-9 h-9 text-amber-300 mx-auto" />
            <p className="text-sm text-stone-300">
              Hãy là người đầu tiên ghi danh tên mình lên Bảng Vàng Người Giữ Hồn Di Sản!
            </p>
            <button
              type="button"
              onClick={() => setProfileModal({ open: true, tab: "save" })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5"
            >
              <UserPlus className="w-4 h-4" /> Lưu Hồ Sơ Ngay
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-dongson/35 bg-lacquer-900 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-slate-950/70 text-[11px] uppercase tracking-wider text-stone-400">
                    <th className="py-3 px-3.5 sm:px-5 w-16">Hạng</th>
                    <th className="py-3 px-3.5">Người Giữ Hồn Di Sản</th>
                    <th className="py-3 px-3.5 hidden md:table-cell">Lớp / Đơn vị</th>
                    <th className="py-3 px-3.5 text-center">Huy hiệu</th>
                    <th className="py-3 px-3.5 text-center hidden sm:table-cell">
                      Hiện vật
                    </th>
                    <th className="py-3 px-3.5 sm:px-5 text-right">Tổng điểm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {leaderboard.slice(0, 10).map((entry, idx) => {
                    const rank = idx + 1;
                    const isMe =
                      Boolean(learnerPublicId) &&
                      entry.publicId === learnerPublicId;
                    const rankBadge =
                      rank === 1
                        ? "🥇"
                        : rank === 2
                        ? "🥈"
                        : rank === 3
                        ? "🥉"
                        : `#${rank}`;

                    return (
                      <tr
                        key={entry.publicId}
                        className={`transition ${
                          isMe
                            ? "bg-amber-400/[0.11]"
                            : rank <= 3
                            ? "bg-white/[0.02]"
                            : "hover:bg-white/[0.02]"
                        }`}
                      >
                        <td className="py-3 px-3.5 sm:px-5 font-display font-bold text-base">
                          <span
                            className={
                              rank === 1
                                ? "text-yellow-300"
                                : rank === 2
                                ? "text-slate-200"
                                : rank === 3
                                ? "text-amber-400"
                                : "text-stone-400 text-xs font-sans"
                            }
                          >
                            {rankBadge}
                          </span>
                        </td>
                        <td className="py-3 px-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-bold ${
                                entry.isNamed
                                  ? "text-stone-100"
                                  : "text-stone-400 italic"
                              }`}
                            >
                              {entry.learnerName}
                            </span>
                            {isMe && (
                              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                                Bạn
                              </span>
                            )}
                            {isMe && !entry.isNamed && (
                              <button
                                type="button"
                                onClick={() =>
                                  setProfileModal({ open: true, tab: "save" })
                                }
                                className="text-[11px] font-bold text-amber-300 underline hover:text-amber-200"
                              >
                                Ghi tên thật →
                              </button>
                            )}
                          </div>
                          {entry.learnerUnit && (
                            <div className="text-[11px] text-stone-400 md:hidden mt-0.5">
                              {entry.learnerUnit}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3.5 text-xs text-stone-300 hidden md:table-cell">
                          {entry.learnerUnit || (
                            <span className="text-stone-600">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3.5 text-center">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-bold text-xs">
                            {entry.badgeCount}/{BADGES.length}
                          </span>
                        </td>
                        <td className="py-3 px-3.5 text-center text-xs text-stone-300 hidden sm:table-cell">
                          {entry.artifactCount}/{totalArtifacts}
                        </td>
                        <td className="py-3 px-3.5 sm:px-5 text-right font-display font-bold text-base text-amber-300">
                          {entry.score}{" "}
                          <span className="text-[11px] font-sans font-normal text-stone-400">
                            điểm
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <LearnerProfileModal
        open={profileModal.open}
        initialTab={profileModal.tab}
        onClose={() => setProfileModal((prev) => ({ ...prev, open: false }))}
        onSuccess={() => void fetchLeaderboard()}
      />
    </div>
  );
}
