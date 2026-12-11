"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArtifactObject,
  CharacterProfile,
  HeritageCategoryId,
  InteractionGlyph,
  InteractionMotion,
  ProvinceSpace,
  QuizQuestion,
  SoundPreset,
  VisualType,
} from "@/types/heritage";
import {
  PROVINCE_LANDMARK_IMAGES,
  getArtifactPhoto,
  getProvinceImage,
  getProvinceThumb,
} from "@/lib/landmark-images";
import { ARTIFACT_SLOTS_WITH_CARD } from "@/components/tour360/Panorama360Viewer";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import {
  INTERACTION_GLYPH_OPTIONS,
  INTERACTION_MOTION_OPTIONS,
  buildDefaultInteractionForArtifact,
  resolveArtifactInteraction,
  resolveInteractionSound,
} from "@/lib/default-interactions";
import { InteractiveArtifactVisual } from "@/components/interactive/InteractiveArtifactPad";
import { BADGES } from "@/data/quests";
import { soundSynth } from "@/lib/audio-engine";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardList,
  Database,
  Download,
  Edit3,
  Hand,
  HelpCircle,
  KeyRound,
  Layers,
  LayoutDashboard,
  LogOut,
  MapPin,
  Music,
  Plus,
  RefreshCw,
  Repeat,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
  Image as ImageIcon,
  Play,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "provinces"
  | "artifacts"
  | "characters_quizzes"
  | "surveys_progress";

interface SurveyRecord {
  _id: string;
  interestLevel: string;
  retentionLevel: string;
  usabilityLevel: string;
  participantRole: string;
  comment?: string;
  createdAt?: string;
}

interface ProgressRecord {
  sessionId: string;
  learnerName?: string;
  learnerUnit?: string;
  selectedCharacterId: string;
  visitedProvinces: string[];
  discoveredArtifacts: string[];
  unlockedBadges: string[];
  score: number;
  updatedAt?: string;
}

const CATEGORY_LABELS: Record<HeritageCategoryId, string> = {
  architecture: "Kiến trúc truyền thống",
  music: "Âm nhạc & Diễn xướng",
  festival: "Lễ hội & Nghi lễ",
  costume: "Trang phục & Thổ cẩm",
  craft: "Thủ công & Ẩm thực",
  knowledge: "Tri thức dân gian & Lịch sử",
};

const VISUAL_TYPE_OPTIONS: { value: VisualType; label: string }[] = [
  { value: "nha-rong", label: "Nhà Rông Tây Nguyên" },
  { value: "nha-dai", label: "Nhà Dài Ê Đê" },
  { value: "imperial-palace", label: "Kiến trúc Cung đình / Ngọ Môn" },
  { value: "cham-tower", label: "Tháp Chăm Ponagar" },
  { value: "gong-set", label: "Bộ Cồng Chiêng" },
  { value: "drum-ceremonial", label: "Trống Lễ hội / Trống Chầu" },
  { value: "zither-instrument", label: "Đàn Tranh / Nhạc cụ dây" },
  { value: "flute-bamboo", label: "Sáo / Khèn bầu" },
  { value: "brocade-costume", label: "Trang phục Thổ cẩm" },
  { value: "imperial-robe", label: "Trang phục Cung đình / Áo dài" },
  { value: "conical-hat", label: "Nón lá / Trang phục dân gian" },
  { value: "wine-jar", label: "Ché rượu cần / Ẩm thực" },
  { value: "rice-sheaf", label: "Bông lúa mới / Nông nghiệp" },
  { value: "bamboo-basket", label: "Gùi tre đan / Thủ công" },
  { value: "cay-neu", label: "Cây nêu lễ hội" },
  { value: "wood-sculpture", label: "Tượng gỗ / Điêu khắc" },
  { value: "dance-circle", label: "Vòng múa Xoang / Vũ điệu" },
  { value: "kpan-bench", label: "Ghế dài Kpan" },
  { value: "loom-frame", label: "Khung dệt thổ cẩm" },
  { value: "dugout-canoe", label: "Thuyền độc mộc / Thuyền đua" },
  { value: "water-wharf", label: "Bến nước buôn làng" },
  { value: "baichoi-cards", label: "Thẻ Bài Chòi dân gian" },
  { value: "stone-stele", label: "Bia đá lịch sử (Bia Vĩnh Lăng)" },
  { value: "historical-relic", label: "Hiện vật lịch sử / Di tích" },
  { value: "scroll-book", label: "Mộc bản / Thư tịch cổ" },
  { value: "palanquin", label: "Kiệu rước lễ hội" },
  { value: "village-communal-house", label: "Đình làng / Nhà cộng đồng" },
];

const SOUND_PRESET_OPTIONS: { value: SoundPreset; label: string }[] = [
  { value: "gong-xodang", label: "Cồng chiêng Tây Nguyên" },
  { value: "drum-festival", label: "Trống hội & Chiêng lệnh" },
  { value: "dan-tranh-hue", label: "Nhã nhạc & Đàn tranh Huế" },
  { value: "vigiam-song", label: "Dân ca Ví, Giặm Nghệ Tĩnh" },
  { value: "baichoi-chant", label: "Hô thai Bài Chòi Trung Bộ" },
  { value: "cham-music", label: "Trống Paranưng & Kèn Saranai Chăm" },
  { value: "imperial-bell", label: "Chuông đồng & Khánh đá" },
  { value: "pentatonic-flute", label: "Tiếng sáo trúc ngũ cung" },
  { value: "loom-weave", label: "Tiếng thoi đưa khung dệt" },
  { value: "craft-bamboo", label: "Tiếng đan lát thủ công" },
  { value: "nature-harvest", label: "Âm thanh mùa gặt & Rừng núi" },
  { value: "water-stream", label: "Tiếng suối nguồn & Bến nước" },
  { value: "fire-crackle", label: "Tiếng lửa trại đêm hội" },
  { value: "festive-cheer", label: "Không khí lễ hội rộn ràng" },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState<boolean>(true);
  const [toastMsg, setToastMsg] = useState<string>("");
  const [adminUser, setAdminUser] = useState<{
    username: string;
    fullName: string;
    role: string;
  } | null>(null);

  // Modal Đổi mật khẩu Admin
  const [showPwdModal, setShowPwdModal] = useState<boolean>(false);
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");

  // Dữ liệu từ MongoDB
  const [provinces, setProvinces] = useState<ProvinceSpace[]>([]);
  const [characters, setCharacters] = useState<CharacterProfile[]>([]);
  const [quizBank, setQuizBank] = useState<QuizQuestion[]>([]);
  const [surveys, setSurveys] = useState<SurveyRecord[]>([]);
  const [userProgress, setUserProgress] = useState<ProgressRecord[]>([]);

  // Cấu hình OpenAI ChatGPT cho Chatbot Hướng dẫn viên
  const [aiSettings, setAiSettings] = useState<{
    configured: boolean;
    source: string;
    maskedKey: string;
    model: string;
    baseUrl: string;
  }>({
    configured: false,
    source: "none",
    maskedKey: "",
    model: "gpt-4o-mini",
    baseUrl: "https://api.openai.com/v1",
  });
  const [aiKeyInput, setAiKeyInput] = useState<string>("");
  const [aiModelInput, setAiModelInput] = useState<string>("gpt-4o-mini");
  const [aiBaseUrlInput, setAiBaseUrlInput] = useState<string>(
    "https://api.openai.com/v1"
  );
  const [aiTesting, setAiTesting] = useState<boolean>(false);
  const [aiSaving, setAiSaving] = useState<boolean>(false);
  const [aiTestResult, setAiTestResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Cấu hình Nhạc nền toàn trang (Bật/Tắt & Tải nhạc lặp lại liên tục)
  const [musicEnabledInput, setMusicEnabledInput] = useState<boolean>(true);
  const [musicModeInput, setMusicModeInput] = useState<"default" | "custom">(
    "default"
  );
  const [musicUrlInput, setMusicUrlInput] = useState<string>("");
  const [musicTitleInput, setMusicTitleInput] = useState<string>("");
  const [musicVolumeInput, setMusicVolumeInput] = useState<number>(0.28);
  const [musicSaving, setMusicSaving] = useState<boolean>(false);
  const [uploadingBgMusic, setUploadingBgMusic] = useState<boolean>(false);

  // Bộ lọc cho tab Hiện vật
  const [filterProvinceId, setFilterProvinceId] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterOnlyInteractive, setFilterOnlyInteractive] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [previewHitKey, setPreviewHitKey] = useState<number>(0);
  const [previewLit, setPreviewLit] = useState<boolean>(false);

  // Modal Chỉnh sửa / Thêm mới Địa phương
  const [editingProvince, setEditingProvince] = useState<ProvinceSpace | null>(
    null
  );
  const [isNewProvince, setIsNewProvince] = useState<boolean>(false);
  const [coreValuesInput, setCoreValuesInput] = useState<string>("");

  // Modal Chỉnh sửa / Thêm mới Hiện vật
  const [editingArtifact, setEditingArtifact] = useState<{
    provinceId: string;
    artifact: ArtifactObject;
    isNew: boolean;
  } | null>(null);

  // Modal Chỉnh sửa / Thêm mới Câu hỏi Trắc nghiệm
  const [editingQuiz, setEditingQuiz] = useState<QuizQuestion | null>(null);

  // State tải tệp ảnh/video lên server
  const [uploadingImage, setUploadingImage] = useState<boolean>(false);

  const handleUploadFile = async (
    file: File,
    onSuccess: (url: string) => void
  ) => {
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        onSuccess(data.url);
        showToast(data.message || "Đã tải tệp lên Cloudflare R2 thành công!");
      } else {
        alert(data.error || "Lỗi tải tệp lên");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối khi tải tệp");
    } finally {
      setUploadingImage(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3800);
  };

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        cache: "no-store",
        credentials: "include",
      });
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const data = await res.json();
      if (data.unauthorized || !data.ok || !data.admin) {
        window.location.href = "/admin/login";
        return;
      }
      setAdminUser(data.admin);
      setProvinces(data.provinces || []);
      setCharacters(data.characters || []);
      setQuizBank(data.quests?.quizBank || []);
      setSurveys(data.surveys || []);
      setUserProgress(data.userProgress || []);
      if (data.aiSettings) {
        setAiSettings(data.aiSettings);
        setAiModelInput(data.aiSettings.model || "gpt-4o-mini");
        setAiBaseUrlInput(
          data.aiSettings.baseUrl || "https://api.openai.com/v1"
        );
      }
      if (data.musicSettings) {
        setMusicEnabledInput(data.musicSettings.enabled !== false);
        setMusicModeInput(
          data.musicSettings.mode === "custom" ? "custom" : "default"
        );
        setMusicUrlInput(data.musicSettings.url || "");
        setMusicTitleInput(data.musicSettings.title || "");
        setMusicVolumeInput(
          typeof data.musicSettings.volume === "number"
            ? data.musicSettings.volume
            : 0.28
        );
      }
    } catch (e) {
      console.error("Failed to fetch admin data", e);
      if (!adminUser) {
        window.location.href = "/admin/login";
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "logout" }),
    });
    window.location.href = "/admin/login";
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        action: "change_password",
        currentPassword,
        newPassword,
      }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      showToast(data.message || "Đã đổi mật khẩu thành công!");
      setShowPwdModal(false);
      setCurrentPassword("");
      setNewPassword("");
    } else {
      alert(data.error || "Lỗi đổi mật khẩu");
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const postAdminAction = async (action: string, payload: unknown) => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action, payload }),
    });
    return res.json();
  };

  // =========================================================================
  // HANDLERS: OPENAI CHATGPT SETTINGS & CSV/EXCEL EXPORT
  // =========================================================================
  const handleSaveAiSettings = async (clearKey = false) => {
    setAiSaving(true);
    setAiTestResult(null);
    try {
      const result = await postAdminAction("save_ai_settings", {
        openaiApiKey: clearKey ? "" : aiKeyInput.trim(),
        openaiModel: aiModelInput.trim() || "gpt-4o-mini",
        openaiBaseUrl: aiBaseUrlInput.trim() || "https://api.openai.com/v1",
        clearKey,
      });
      if (result.ok && result.aiSettings) {
        setAiSettings(result.aiSettings);
        setAiKeyInput("");
        showToast(
          clearKey
            ? "Đã xóa khóa OpenAI lưu trong DB!"
            : "Đã lưu cấu hình OpenAI ChatGPT thành công!"
        );
      } else {
        alert(result.error || "Lỗi lưu cấu hình OpenAI");
      }
    } finally {
      setAiSaving(false);
    }
  };

  const handleTestAiSettings = async () => {
    setAiTesting(true);
    setAiTestResult(null);
    try {
      const result = await postAdminAction("test_ai_settings", {
        openaiApiKey: aiKeyInput.trim() || undefined,
        openaiModel: aiModelInput.trim() || "gpt-4o-mini",
        openaiBaseUrl: aiBaseUrlInput.trim() || "https://api.openai.com/v1",
      });
      if (result.ok) {
        setAiTestResult({
          ok: true,
          message: `Kết nối thành công (${result.model}): "${result.reply}"`,
        });
      } else {
        setAiTestResult({
          ok: false,
          message: result.error || "Kiểm tra kết nối thất bại",
        });
      }
    } finally {
      setAiTesting(false);
    }
  };

  const handleSaveMusicSettings = async (override?: {
    enabled?: boolean;
    mode?: "default" | "custom";
    url?: string;
    title?: string;
    volume?: number;
    toastLabel?: string;
  }) => {
    const nextEnabled =
      override?.enabled !== undefined ? override.enabled : musicEnabledInput;
    const nextMode = override?.mode ?? musicModeInput;
    const nextUrl = (override?.url ?? musicUrlInput).trim();
    const nextTitle = (override?.title ?? musicTitleInput).trim();
    const nextVolume = override?.volume ?? musicVolumeInput;

    if (nextEnabled && nextMode === "custom" && !nextUrl) {
      alert(
        "Vui lòng tải lên một tệp âm thanh (.mp3, .wav, .m4a, .ogg) hoặc dán đường dẫn nhạc trước khi lưu chế độ Nhạc nền riêng!"
      );
      return;
    }

    setMusicSaving(true);
    try {
      const result = await postAdminAction("save_music_settings", {
        enabled: nextEnabled,
        mode: nextMode,
        url: nextUrl,
        title: nextTitle,
        volume: nextVolume,
      });
      if (result.ok && result.musicSettings) {
        setMusicEnabledInput(result.musicSettings.enabled !== false);
        setMusicModeInput(
          result.musicSettings.mode === "custom" ? "custom" : "default"
        );
        setMusicUrlInput(result.musicSettings.url || "");
        setMusicTitleInput(result.musicSettings.title || "");
        setMusicVolumeInput(result.musicSettings.volume ?? 0.28);
        showToast(
          override?.toastLabel ||
            (!result.musicSettings.enabled
              ? "Đã tắt nhạc nền toàn trang thành công!"
              : result.musicSettings.mode === "custom"
                ? "Đã lưu nhạc nền riêng (tự động lặp lại liên tục)!"
                : "Đã bật nhạc nền ngũ cung mặc định!")
        );
      } else {
        alert(result.error || "Lỗi lưu cấu hình nhạc nền");
      }
    } finally {
      setMusicSaving(false);
    }
  };

  const handleUploadBgMusicFile = async (file: File) => {
    setUploadingBgMusic(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.ok && data.url) {
        const cleanFileTitle = file.name.replace(/\.[^.]+$/, "").trim();
        const nextTitle = musicTitleInput.trim() || cleanFileTitle;
        setMusicEnabledInput(true);
        setMusicModeInput("custom");
        setMusicUrlInput(data.url);
        setMusicTitleInput(nextTitle);
        await handleSaveMusicSettings({
          enabled: true,
          mode: "custom",
          url: data.url,
          title: nextTitle,
          volume: musicVolumeInput,
          toastLabel: `Đã tải "${file.name}" lên R2 và áp dụng làm nhạc nền lặp lại!`,
        });
      } else {
        alert(data.error || "Lỗi tải tệp âm thanh lên R2");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối khi tải tệp âm thanh");
    } finally {
      setUploadingBgMusic(false);
    }
  };

  const downloadCsvFile = (filename: string, rows: (string | number)[][]) => {
    const csvLines = rows.map((row) =>
      row
        .map((cell) => {
          const str = String(cell ?? "");
          return `"${str.replace(/"/g, '""')}"`;
        })
        .join(",")
    );
    // Thêm UTF-8 BOM (\uFEFF) để Microsoft Excel mở tiếng Việt có dấu chuẩn 100%
    const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const buildCountDistribution = (values: string[]) => {
    const counts: Record<string, number> = {};
    for (const v of values) {
      const key = (v || "Khác").trim();
      counts[key] = (counts[key] || 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  };

  const handleExportSurveysCsv = () => {
    const total = surveys.length;
    const rows: (string | number)[][] = [
      ["BÁO CÁO THỐNG KÊ KHẢO SÁT THỰC NGHIỆM DỰ ÁN HỒN VIỆT 3D"],
      ["Thời gian xuất báo cáo", new Date().toLocaleString("vi-VN")],
      ["Tổng số phiếu khảo sát hợp lệ", total],
      [],
      ["I. TỔNG HỢP TỶ LỆ ĐÁNH GIÁ THEO TIÊU CHÍ KHKT"],
      ["Tiêu chí khảo sát", "Mức đánh giá", "Số lượng phiếu", "Tỷ lệ (%)"],
    ];

    const appendMetricSummary = (title: string, list: string[]) => {
      const dist = buildCountDistribution(list);
      dist.forEach(([label, count], idx) => {
        const pct = total > 0 ? ((count / total) * 100).toFixed(1) + "%" : "0%";
        rows.push([idx === 0 ? title : "", label, count, pct]);
      });
    };

    appendMetricSummary(
      "1. Đối tượng tham gia",
      surveys.map((s) => s.participantRole)
    );
    appendMetricSummary(
      "2. Mức độ hứng thú",
      surveys.map((s) => s.interestLevel)
    );
    appendMetricSummary(
      "3. Khả năng ghi nhớ kiến thức",
      surveys.map((s) => s.retentionLevel)
    );
    appendMetricSummary(
      "4. Tính dễ sử dụng",
      surveys.map((s) => s.usabilityLevel)
    );

    rows.push([]);
    rows.push(["II. DANH SÁCH CHI TIẾT TỪNG PHIẾU KHẢO SÁT"]);
    rows.push([
      "STT",
      "Đối tượng tham gia",
      "Mức độ hứng thú",
      "Khả năng ghi nhớ",
      "Tính dễ sử dụng",
      "Góp ý / Cảm nhận thêm",
      "Thời gian gửi",
    ]);

    surveys.forEach((s, idx) => {
      rows.push([
        idx + 1,
        s.participantRole,
        s.interestLevel,
        s.retentionLevel,
        s.usabilityLevel,
        s.comment || "",
        s.createdAt ? new Date(s.createdAt).toLocaleString("vi-VN") : "",
      ]);
    });

    const dateTag = new Date().toISOString().slice(0, 10);
    downloadCsvFile(`khao-sat-khkt-honviet3d-${dateTag}.csv`, rows);
    showToast("Đã tải xuống tệp Excel (.csv) thống kê khảo sát KHKT!");
  };

  const handleExportProgressCsv = () => {
    const provNameMap = Object.fromEntries(provinces.map((p) => [p.id, p.name]));
    const rows: (string | number)[][] = [
      ["BÁO CÁO TIẾN TRÌNH HỌC TẬP & TRẢI NGHIỆM HỒN VIỆT 3D"],
      ["Thời gian xuất báo cáo", new Date().toLocaleString("vi-VN")],
      ["Tổng số phiên học sinh trải nghiệm", userProgress.length],
      [],
      [
        "STT",
        "Họ và tên người học",
        "Lớp / Trường / Đơn vị",
        "Mã phiên (Session ID)",
        "Nhân vật đồng hành",
        "Số tỉnh đã đến",
        "Danh sách tỉnh đã khám phá",
        "Số hiện vật mở khóa",
        "Số huy hiệu đạt được",
        "Điểm số tích lũy",
        "Cập nhật lần cuối",
      ],
    ];

    userProgress.forEach((u, idx) => {
      const visitedNames = (u.visitedProvinces || [])
        .map((id) => provNameMap[id] || id)
        .join("; ");
      rows.push([
        idx + 1,
        u.learnerName?.trim() || "Khách chưa ghi danh",
        u.learnerUnit?.trim() || "",
        u.sessionId,
        u.selectedCharacterId,
        u.visitedProvinces?.length || 0,
        visitedNames,
        u.discoveredArtifacts?.length || 0,
        u.unlockedBadges?.length || 0,
        u.score || 0,
        u.updatedAt ? new Date(u.updatedAt).toLocaleString("vi-VN") : "",
      ]);
    });

    const dateTag = new Date().toISOString().slice(0, 10);
    downloadCsvFile(`tien-trinh-hoc-tap-honviet3d-${dateTag}.csv`, rows);
    showToast("Đã tải xuống tệp Excel (.csv) tiến trình học tập!");
  };

  // =========================================================================
  // HANDLERS: PROVINCES
  // =========================================================================
  const openEditProvince = (prov: ProvinceSpace) => {
    setIsNewProvince(false);
    const resolvedHero = getProvinceImage(prov.id, prov.heroImage);
    const resolvedThumb = getProvinceThumb(
      prov.id,
      prov.thumbImage,
      resolvedHero
    );
    setEditingProvince({
      ...prov,
      heroImage: prov.heroImage || resolvedHero,
      thumbImage: prov.thumbImage || resolvedThumb,
    });
    setCoreValuesInput(prov.coreValues.join(", "));
  };

  const openCreateProvince = () => {
    setIsNewProvince(true);
    const nextOrder = provinces.length + 1;
    setEditingProvince({
      id: `dia-phuong-${nextOrder}`,
      order: nextOrder,
      isPilot: false,
      name: "",
      subRegion: "Trung Bộ / Tây Nguyên",
      filterGroup: "nam-trung-bo",
      spaceTitle: "Không gian Văn hóa Truyền thống",
      communityNote: "Tư liệu số hóa phục vụ giáo dục di sản địa phương.",
      mapCoords: { x: 200, y: 260 },
      themeColors: {
        skyTop: "#1e3a8a",
        skyBottom: "#f59e0b",
        ground: "#3f2e21",
        accent: "#fbbf24",
      },
      architectureType: "Kiến trúc truyền thống địa phương",
      coreValues: ["Lễ hội truyền thống", "Nghề thủ công", "Tri thức dân gian"],
      summary: "",
      questHint: "Khám phá các hiện vật tiêu biểu trong không gian văn hóa.",
      objects: [],
    });
    setCoreValuesInput("Lễ hội truyền thống, Nghề thủ công, Tri thức dân gian");
  };

  const handleSaveProvince = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProvince) return;

    const cleanValues = coreValuesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (isNewProvince) {
      const result = await postAdminAction("create_province", {
        province: {
          ...editingProvince,
          coreValues: cleanValues,
        },
      });
      if (result.ok) {
        showToast(`Đã tạo mới địa phương "${editingProvince.name}" trong MongoDB!`);
        setEditingProvince(null);
        fetchAdminData();
      } else {
        alert(result.error || "Lỗi tạo địa phương");
      }
    } else {
      const result = await postAdminAction("update_province", {
        id: editingProvince.id,
        updates: {
          ...editingProvince,
          coreValues: cleanValues,
        },
      });
      if (result.ok) {
        showToast(
          `Đã lưu thay đổi địa phương "${editingProvince.name}" vào MongoDB!`
        );
        setEditingProvince(null);
        fetchAdminData();
      }
    }
  };

  const handleDeleteProvince = async (prov: ProvinceSpace) => {
    if (
      !window.confirm(
        `Bạn có chắc chắn muốn xóa địa phương "${prov.name}" khỏi MongoDB?`
      )
    )
      return;
    const result = await postAdminAction("delete_province", { id: prov.id });
    if (result.ok) {
      showToast(`Đã xóa địa phương "${prov.name}" khỏi MongoDB.`);
      fetchAdminData();
    }
  };

  // =========================================================================
  // HANDLERS: ARTIFACTS
  // =========================================================================
  const openCreateArtifact = (defaultProvId?: string) => {
    const targetProv =
      defaultProvId && defaultProvId !== "all"
        ? defaultProvId
        : provinces[0]?.id || "quang-ngai";

    setPreviewHitKey(0);
    setPreviewLit(false);
    setEditingArtifact({
      provinceId: targetProv,
      isNew: true,
      artifact: {
        id: `${targetProv}-art-${Date.now()}`,
        name: "",
        category: "craft",
        icon: "🏺",
        pos: { x: 0.5, y: 0.5 },
        visualType: "historical-relic",
        origin: "",
        historyAndUse: "",
        culturalMeaning: "",
        festivalRole: "",
        soundPreset: "imperial-bell",
        audioUrl: "",
        videoUrl: "",
        videoTitle: "",
        interaction: {
          enabled: false,
          shortLabel: "",
          actionHint: "Chạm để trải nghiệm",
          motion: "strike",
          glyph: "gong",
        },
        soundSubtitle: "",
        sourceNote:
          "Mô hình minh họa học tập, biên soạn theo hồ sơ di sản văn hóa địa phương.",
      },
    });
  };

  const openEditArtifact = (provinceId: string, artifact: ArtifactObject) => {
    const activeInter = resolveArtifactInteraction(artifact);
    const hydratedInteraction = artifact.interaction
      ? { ...artifact.interaction }
      : activeInter
        ? { ...activeInter, enabled: true }
        : { ...buildDefaultInteractionForArtifact(artifact), enabled: false };

    setPreviewHitKey(0);
    setPreviewLit(false);
    setEditingArtifact({
      provinceId,
      isNew: false,
      artifact: {
        ...artifact,
        pos: { ...artifact.pos },
        interaction: hydratedInteraction,
      },
    });
  };

  const handleSaveArtifact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArtifact) return;

    const action = editingArtifact.isNew ? "create_artifact" : "update_artifact";
    const result = await postAdminAction(action, {
      provinceId: editingArtifact.provinceId,
      artifact: editingArtifact.artifact,
    });

    if (result.ok) {
      showToast(
        editingArtifact.isNew
          ? `Đã thêm hiện vật "${editingArtifact.artifact.name}" vào MongoDB!`
          : `Đã cập nhật hiện vật "${editingArtifact.artifact.name}" trong MongoDB!`
      );
      setEditingArtifact(null);
      fetchAdminData();
    } else {
      alert(result.error || "Lỗi lưu hiện vật");
    }
  };

  const handleDeleteArtifact = async (
    provinceId: string,
    artifact: ArtifactObject
  ) => {
    if (
      !window.confirm(
        `Xóa hiện vật "${artifact.name}" khỏi cơ sở dữ liệu MongoDB?`
      )
    )
      return;
    const result = await postAdminAction("delete_artifact", {
      provinceId,
      artifactId: artifact.id,
    });
    if (result.ok) {
      showToast(`Đã xóa hiện vật "${artifact.name}" khỏi MongoDB.`);
      fetchAdminData();
    }
  };

  // =========================================================================
  // HANDLERS: QUIZZES
  // =========================================================================
  const handleSaveQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQuiz) return;
    const result = await postAdminAction("save_quiz", { quiz: editingQuiz });
    if (result.ok) {
      showToast("Đã lưu câu hỏi trắc nghiệm vào MongoDB!");
      setEditingQuiz(null);
      fetchAdminData();
    }
  };

  const handleDeleteQuiz = async (id: string) => {
    if (!window.confirm("Xóa câu hỏi trắc nghiệm này khỏi MongoDB?")) return;
    await postAdminAction("delete_quiz", { id });
    showToast("Đã xóa câu hỏi trắc nghiệm.");
    fetchAdminData();
  };

  // Flatten artifacts for the Artifacts management tab
  const allArtifacts = provinces.flatMap((prov) =>
    (prov.objects || []).map((obj) => ({ prov, obj }))
  );

  const filteredArtifacts = allArtifacts.filter(({ prov, obj }) => {
    const matchProv =
      filterProvinceId === "all" || prov.id === filterProvinceId;
    const matchCat =
      filterCategory === "all" || obj.category === filterCategory;
    const matchInteractive =
      !filterOnlyInteractive || Boolean(resolveArtifactInteraction(obj));
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      obj.name.toLowerCase().includes(q) ||
      prov.name.toLowerCase().includes(q) ||
      obj.culturalMeaning.toLowerCase().includes(q) ||
      obj.origin.toLowerCase().includes(q);
    return matchProv && matchCat && matchInteractive && matchQuery;
  });

  if (!adminUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
        <div className="flex items-center gap-2.5 text-sm font-medium">
          <RotateCcw className="h-4 w-4 animate-spin text-amber-400" />
          <span>Đang kiểm tra quyền truy cập Quản trị viên...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* ====================================================================
          SIDEBAR NAVIGATION
          ==================================================================== */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-3 sm:p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-3 md:space-y-6">
          <div className="flex items-center justify-between gap-2 md:block">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                <Database className="w-3 h-3" /> MongoDB CMS
              </span>
              <h1 className="font-display text-lg md:text-xl font-bold text-white mt-1 truncate">
                HỒN VIỆT 3D Admin
              </h1>
              <p className="hidden md:block text-xs text-slate-400">
                Quản trị dữ liệu Di sản số KHKT
              </p>
            </div>

            <div className="flex items-center gap-1.5 md:hidden shrink-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-400 text-slate-950 px-2.5 py-1.5 rounded-lg"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Trang chủ
              </Link>
              <button
                onClick={() => setShowPwdModal(true)}
                title="Đổi mật khẩu Admin"
                className="p-2 rounded-lg bg-slate-800 text-amber-400"
              >
                <KeyRound className="w-4 h-4" />
              </button>
              <button
                onClick={handleLogout}
                title="Đăng xuất"
                className="p-2 rounded-lg bg-red-950/70 text-red-300 border border-red-500/30"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          <nav className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 md:block md:space-y-1.5 md:overflow-visible md:pb-0">
            <button
              onClick={() => setActiveTab("overview")}
              className={`shrink-0 md:w-full flex items-center gap-2 md:gap-3 px-3 md:px-3.5 py-2 md:py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === "overview"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800/60 md:bg-transparent text-slate-300 hover:bg-slate-800"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Tổng Quan</span>
            </button>

            <button
              onClick={() => setActiveTab("provinces")}
              className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === "provinces"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800/60 md:bg-transparent text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="flex items-center gap-2 md:gap-3">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Địa Phương</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/20">
                {provinces.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("artifacts")}
              className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === "artifacts"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800/60 md:bg-transparent text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="flex items-center gap-2 md:gap-3">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Hiện Vật</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/20">
                {allArtifacts.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("characters_quizzes")}
              className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === "characters_quizzes"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800/60 md:bg-transparent text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="flex items-center gap-2 md:gap-3">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>Trắc Nghiệm</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/20">
                {quizBank.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("surveys_progress")}
              className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === "surveys_progress"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800/60 md:bg-transparent text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="flex items-center gap-2 md:gap-3">
                <ClipboardList className="w-4 h-4 shrink-0" />
                <span>Khảo Sát</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/20">
                {surveys.length}
              </span>
            </button>
          </nav>
        </div>

        <div className="hidden md:flex flex-col gap-2 pt-5 border-t border-slate-800 mt-4">
          {adminUser && (
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 mb-1 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-white truncate">
                  {adminUser.fullName}
                </div>
                <div className="text-[10px] text-emerald-400 font-mono">
                  @{adminUser.username}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => setShowPwdModal(true)}
            className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5 text-amber-400" />
            <span>Đổi mật khẩu Admin</span>
          </button>

          <Link
            href="/"
            className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
            <span>Xem Trang Người Dùng</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full py-2.5 px-3 rounded-xl bg-red-950/70 hover:bg-red-900 text-red-300 border border-red-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Đăng Xuất Tài Khoản</span>
          </button>
        </div>
      </aside>

      {/* ====================================================================
          MAIN CONTENT AREA
          ==================================================================== */}
      <main className="flex-1 p-5 md:p-8 overflow-y-auto max-h-screen space-y-6">
        {/* Toast Notification */}
        {toastMsg && (
          <div className="fixed top-4 right-4 z-50 bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toastMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="p-12 text-center text-slate-400 text-sm">
            Đang tải dữ liệu từ cơ sở dữ liệu MongoDB (`mongodb://127.0.0.1:27017/honviet3d`)...
          </div>
        ) : (
          <>
            {/* ==============================================================
                TAB 1: OVERVIEW
                ============================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                      Tổng Quan Cơ Sở Dữ Liệu MongoDB
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Kết nối trực tiếp tới{" "}
                      <code className="text-emerald-400">
                        mongodb://127.0.0.1:27017/honviet3d
                      </code>{" "}
                      — Mọi chỉnh sửa tại đây sẽ cập nhật tức thì trên giao diện trải nghiệm.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => {
                        setActiveTab("artifacts");
                        openCreateArtifact();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Thêm Hiện Vật Mới
                    </button>
                  </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <span className="text-[11px] text-slate-400">
                      Địa phương (`provinces`)
                    </span>
                    <div className="font-display text-3xl font-bold text-amber-400 mt-1">
                      {provinces.length}
                    </div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <span className="text-[11px] text-slate-400">
                      Hiện vật số hóa
                    </span>
                    <div className="font-display text-3xl font-bold text-emerald-400 mt-1">
                      {allArtifacts.length}
                    </div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <span className="text-[11px] text-slate-400">
                      Câu hỏi trắc nghiệm
                    </span>
                    <div className="font-display text-3xl font-bold text-purple-400 mt-1">
                      {quizBank.length}
                    </div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <span className="text-[11px] text-slate-400">
                      Phiên học (`user_progress`)
                    </span>
                    <div className="font-display text-3xl font-bold text-amber-300 mt-1">
                      {userProgress.length}
                    </div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <span className="text-[11px] text-slate-400">
                      Khảo sát (`survey_responses`)
                    </span>
                    <div className="font-display text-3xl font-bold text-emerald-300 mt-1">
                      {surveys.length}
                    </div>
                  </div>
                </div>

                {/* OpenAI ChatGPT Configuration Card */}
                <div className="bg-gradient-to-br from-emerald-950/30 via-slate-900 to-slate-900 border border-emerald-500/30 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                        <Bot className="w-5 h-5 text-emerald-400" />
                        <span>
                          Cấu Hình Trí Tuệ Nhân Tạo OpenAI (ChatGPT) Cho Chatbot Hướng Dẫn Viên
                        </span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Nhập khóa <code>OPENAI_API_KEY</code> tại đây (hoặc trong file <code>.env</code>) để Chatbot trả lời thông minh mọi câu hỏi mở bằng ChatGPT.
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        aiSettings.configured
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/40"
                          : "bg-amber-400/15 text-amber-300 border-amber-400/35"
                      }`}
                    >
                      {aiSettings.configured
                        ? `✓ Đang bật ChatGPT (${aiSettings.model} • ${
                            aiSettings.source === "database"
                              ? `DB ${aiSettings.maskedKey}`
                              : `.env ${aiSettings.maskedKey}`
                          })`
                        : "Chưa nhập khóa API (Đang chạy chế độ trả lời nội bộ)"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                    <div className="md:col-span-6">
                      <label className="font-bold text-slate-300 block mb-1">
                        Khóa API OpenAI (`sk-...`)
                      </label>
                      <input
                        type="password"
                        placeholder={
                          aiSettings.configured
                            ? `Đang lưu: ${aiSettings.maskedKey} (Nhập khóa mới nếu muốn thay đổi)`
                            : "Dán khóa sk-proj-... từ platform.openai.com/api-keys"
                        }
                        value={aiKeyInput}
                        onChange={(e) => setAiKeyInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="font-bold text-slate-300 block mb-1">
                        Mô hình ChatGPT (Model)
                      </label>
                      <select
                        value={aiModelInput}
                        onChange={(e) => setAiModelInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      >
                        <option value="gpt-4o-mini">gpt-4o-mini (Khuyên dùng – Nhanh &amp; Tiết kiệm)</option>
                        <option value="gpt-4.1-mini">gpt-4.1-mini (Thế hệ mới, chuẩn tiếng Việt)</option>
                        <option value="gpt-4o">gpt-4o (Phân tích sâu cao cấp)</option>
                        <option value="gpt-4.1">gpt-4.1 (Flagship chuẩn xác cao)</option>
                      </select>
                    </div>

                    <div className="md:col-span-3 flex items-end gap-2">
                      <button
                        type="button"
                        disabled={aiSaving}
                        onClick={() => handleSaveAiSettings(false)}
                        className="flex-1 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold flex items-center justify-center gap-1.5 transition disabled:opacity-60"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{aiSaving ? "Đang lưu..." : "Lưu OpenAI"}</span>
                      </button>

                      <button
                        type="button"
                        disabled={aiTesting}
                        onClick={handleTestAiSettings}
                        className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 font-bold transition disabled:opacity-60"
                      >
                        {aiTesting ? "Đang thử..." : "Test AI"}
                      </button>
                    </div>
                  </div>

                  {aiSettings.source === "database" && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleSaveAiSettings(true)}
                        className="text-[11px] text-rose-300 hover:underline"
                      >
                        Xóa khóa OpenAI đang lưu trong MongoDB
                      </button>
                    </div>
                  )}

                  {aiTestResult && (
                    <div
                      className={`p-3 rounded-xl text-xs border ${
                        aiTestResult.ok
                          ? "bg-emerald-950/60 border-emerald-400/40 text-emerald-200"
                          : "bg-rose-950/60 border-rose-400/40 text-rose-200"
                      }`}
                    >
                      {aiTestResult.message}
                    </div>
                  )}
                </div>

                {/* Background Music Configuration Card */}
                <div className="bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                        <Music className="w-5 h-5 text-amber-400" />
                        <span>
                          Cấu Hình Âm Thanh Nhạc Nền Toàn Trang (Bật/Tắt &amp; Tải Nhạc Lặp Lại)
                        </span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Bật/tắt toàn bộ nhạc nền website hoặc tải một bản nhạc mới (<code>.mp3</code>, <code>.wav</code>, <code>.m4a</code>, <code>.ogg</code>) lên Cloudflare R2 để phát lặp đi lặp lại liên tục.
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
                        !musicEnabledInput
                          ? "bg-rose-500/15 text-rose-300 border-rose-400/40"
                          : musicModeInput === "custom" && musicUrlInput.trim()
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/40"
                            : "bg-amber-400/15 text-amber-300 border-amber-400/35"
                      }`}
                    >
                      {!musicEnabledInput ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>Đang tắt nhạc nền toàn trang</span>
                        </>
                      ) : musicModeInput === "custom" && musicUrlInput.trim() ? (
                        <>
                          <Repeat className="w-3.5 h-3.5" />
                          <span>
                            ✓ Đang phát nhạc riêng lặp lại
                            {musicTitleInput ? ` (${musicTitleInput})` : ""}
                          </span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>✓ Đang bật nhạc ngũ cung mặc định</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* 3 Mode Option Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setMusicEnabledInput(false)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        !musicEnabledInput
                          ? "bg-rose-500/15 border-rose-400 text-white shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <VolumeX
                          className={`w-4 h-4 ${
                            !musicEnabledInput ? "text-rose-400" : "text-slate-400"
                          }`}
                        />
                        <span>Tắt hẳn nhạc nền</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Tắt toàn bộ nhạc nền trên mọi trang và ẩn nút nhạc nền phía người xem.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMusicEnabledInput(true);
                        setMusicModeInput("default");
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        musicEnabledInput && musicModeInput === "default"
                          ? "bg-amber-400/15 border-amber-400 text-white shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <Sparkles
                          className={`w-4 h-4 ${
                            musicEnabledInput && musicModeInput === "default"
                              ? "text-amber-400"
                              : "text-slate-400"
                          }`}
                        />
                        <span>Nhạc ngũ cung mặc định</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Giai điệu đàn tranh ngũ cung nhẹ nhàng tự tổng hợp sẵn (0MB dung lượng).
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMusicEnabledInput(true);
                        setMusicModeInput("custom");
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        musicEnabledInput && musicModeInput === "custom"
                          ? "bg-emerald-500/15 border-emerald-400 text-white shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <Repeat
                          className={`w-4 h-4 ${
                            musicEnabledInput && musicModeInput === "custom"
                              ? "text-emerald-400"
                              : "text-slate-400"
                          }`}
                        />
                        <span>Tải nhạc nền riêng (Lặp lại)</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Tải tệp âm thanh từ máy tính lên R2 để phát lặp đi lặp lại liên tục.
                      </p>
                    </button>
                  </div>

                  {/* Custom Audio Upload & Loop Preview */}
                  {musicEnabledInput && musicModeInput === "custom" && (
                    <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3 text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <div className="md:col-span-5">
                          <label className="font-bold text-slate-300 block mb-1">
                            1. Tải tệp âm thanh mới từ máy lên R2 (Tối đa 30MB)
                          </label>
                          <label className="w-full cursor-pointer px-3.5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold flex items-center justify-center gap-2 transition">
                            <Upload className="w-4 h-4" />
                            <span>
                              {uploadingBgMusic
                                ? "Đang tải nhạc lên Cloudflare R2..."
                                : "Chọn tệp nhạc (.mp3, .wav, .m4a, .ogg)"}
                            </span>
                            <input
                              type="file"
                              accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac"
                              disabled={uploadingBgMusic}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  void handleUploadBgMusicFile(file);
                                }
                                e.currentTarget.value = "";
                              }}
                              className="hidden"
                            />
                          </label>
                        </div>

                        <div className="md:col-span-4">
                          <label className="font-bold text-slate-300 block mb-1">
                            2. Hoặc dán đường dẫn tệp nhạc (URL / R2 CDN)
                          </label>
                          <input
                            type="text"
                            placeholder="https://cdn.khamphahonviet.com/honviet3d/audio/..."
                            value={musicUrlInput}
                            onChange={(e) => setMusicUrlInput(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                          />
                        </div>

                        <div className="md:col-span-3">
                          <label className="font-bold text-slate-300 block mb-1">
                            Tên bản nhạc (Ghi chú hiển thị)
                          </label>
                          <input
                            type="text"
                            placeholder="VD: Hòa tấu Sáo trúc & Đàn tranh"
                            value={musicTitleInput}
                            onChange={(e) => setMusicTitleInput(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                      </div>

                      {musicUrlInput.trim() && (
                        <div className="pt-1 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5">
                              <Repeat className="w-3.5 h-3.5" />
                              Nghe thử bản nhạc đang chọn (Đã bật tự động lặp lại liên tục):
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setMusicUrlInput("");
                                setMusicTitleInput("");
                                setMusicModeInput("default");
                              }}
                              className="text-[11px] text-rose-300 hover:underline"
                            >
                              Xóa tệp nhạc riêng, chuyển về mặc định
                            </button>
                          </div>
                          <audio
                            controls
                            loop
                            preload="metadata"
                            src={musicUrlInput.trim()}
                            className="w-full h-10 rounded-lg"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Volume Slider + Save Button */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
                    {musicEnabledInput ? (
                      <div className="flex-1 max-w-xl space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-300">
                            Âm lượng nhạc nền mặc định:{" "}
                            <strong className="text-amber-400">
                              {Math.round(musicVolumeInput * 100)}%
                            </strong>
                          </span>
                          <span className="text-[11px] text-slate-400">
                            Tự hạ nhỏ khi mở Video tư liệu / Thuyết minh AI
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0.05}
                          max={0.8}
                          step={0.01}
                          value={musicVolumeInput}
                          onChange={(e) =>
                            setMusicVolumeInput(Number(e.target.value))
                          }
                          className="w-full accent-amber-400 cursor-pointer"
                        />
                      </div>
                    ) : (
                      <p className="text-xs text-rose-200/90">
                        Nhấn <strong>Lưu Cấu Hình Nhạc Nền</strong> bên phải để áp dụng tắt hẳn nhạc nền trên toàn website.
                      </p>
                    )}

                    <button
                      type="button"
                      disabled={musicSaving || uploadingBgMusic}
                      onClick={() => void handleSaveMusicSettings()}
                      className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition disabled:opacity-60 shrink-0"
                    >
                      <Save className="w-4 h-4" />
                      <span>
                        {musicSaving
                          ? "Đang lưu..."
                          : "Lưu Cấu Hình Nhạc Nền"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Breakdown by 6 Digitized Value Groups */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    Phân Bổ Hiện Vật Theo 6 Nhóm Giá Trị Số Hóa (Mục VI)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(Object.keys(CATEGORY_LABELS) as HeritageCategoryId[]).map(
                      (catKey) => {
                        const count = allArtifacts.filter(
                          (a) => a.obj.category === catKey
                        ).length;
                        return (
                          <div
                            key={catKey}
                            onClick={() => {
                              setFilterCategory(catKey);
                              setActiveTab("artifacts");
                            }}
                            className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-400/60 cursor-pointer flex items-center justify-between transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-amber-400/15 text-amber-400 flex items-center justify-center">
                                <ModernCategoryIcon
                                  category={catKey}
                                  className="w-4 h-4"
                                />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white">
                                  {CATEGORY_LABELS[catKey]}
                                </div>
                                <div className="text-[10px] text-slate-400">
                                  Mã nhóm: <code>{catKey}</code>
                                </div>
                              </div>
                            </div>
                            <span className="text-sm font-bold text-amber-400">
                              {count} hiện vật
                            </span>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Quick Table of 11 Provinces */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-white">
                      Danh Sách 11 Địa Phương Trong MongoDB
                    </h3>
                    <button
                      onClick={() => setActiveTab("provinces")}
                      className="text-xs font-semibold text-amber-400 hover:underline"
                    >
                      Quản lý chi tiết →
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 uppercase">
                          <th className="py-2.5 px-3">TT</th>
                          <th className="py-2.5 px-3">Địa phương</th>
                          <th className="py-2.5 px-3">Không gian Lễ hội</th>
                          <th className="py-2.5 px-3">Số hiện vật</th>
                          <th className="py-2.5 px-3 text-right">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {provinces.map((p) => (
                          <tr key={p.id} className="hover:bg-slate-800/40">
                            <td className="py-2.5 px-3 font-bold text-amber-400">
                              #{p.order}
                            </td>
                            <td className="py-2.5 px-3 font-semibold text-white">
                              {p.name}{" "}
                              {p.isPilot && (
                                <span className="ml-1.5 text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded">
                                  Mẫu KHKT
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-slate-300">
                              {p.spaceTitle}
                            </td>
                            <td className="py-2.5 px-3 text-emerald-400 font-semibold">
                              {p.objects?.length || 0} hiện vật
                            </td>
                            <td className="py-2.5 px-3 text-right space-x-2">
                              <button
                                onClick={() => openEditProvince(p)}
                                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 font-semibold transition-colors"
                              >
                                Sửa tỉnh
                              </button>
                              <button
                                onClick={() => {
                                  setFilterProvinceId(p.id);
                                  setActiveTab("artifacts");
                                }}
                                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-emerald-400 hover:text-slate-950 text-emerald-300 font-semibold transition-colors"
                              >
                                Xem hiện vật
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ==============================================================
                TAB 2: PROVINCES MANAGEMENT
                ============================================================== */}
            {activeTab === "provinces" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                      Quản Lý Không Gian Địa Phương ({provinces.length})
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Chỉnh sửa tên không gian lễ hội, tóm tắt bối cảnh (Mục III), nhiệm vụ học tập và giá trị di sản cốt lõi (Mục IV).
                    </p>
                  </div>

                  <button
                    onClick={openCreateProvince}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Thêm Địa Phương Mới
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {provinces.map((prov) => {
                    const thumb = getProvinceThumb(
                      prov.id,
                      prov.thumbImage,
                      prov.heroImage
                    );
                    const interactiveCount = (prov.objects || []).filter((o) =>
                      Boolean(resolveArtifactInteraction(o))
                    ).length;
                    return (
                      <div
                        key={prov.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 justify-between"
                      >
                        <div className="flex gap-4">
                          <img
                            src={thumb}
                            alt={prov.name}
                            className="w-28 h-24 rounded-xl object-cover border border-slate-700 shrink-0"
                          />
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-amber-400">
                                #{prov.order} • {prov.subRegion}
                              </span>
                              {prov.isPilot && (
                                <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                                  Mẫu KHKT
                                </span>
                              )}
                            </div>
                            <h3 className="font-display text-lg font-bold text-white">
                              {prov.name} – {prov.spaceTitle}
                            </h3>
                            <p className="text-xs text-slate-400 line-clamp-2">
                              {prov.summary}
                            </p>
                            <div className="text-[11px] text-emerald-400 font-semibold pt-1 flex flex-wrap items-center gap-2">
                              <span>
                                Đang lưu {prov.objects?.length || 0} hiện vật • ID:{" "}
                                <code>{prov.id}</code>
                              </span>
                              <span className="text-[10px] bg-amber-400/15 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full">
                                ✨ {interactiveCount} Góc trải nghiệm
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex sm:flex-col justify-end gap-2 shrink-0">
                          <button
                            onClick={() => openEditProvince(prov)}
                            className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Sửa
                          </button>
                          <button
                            onClick={() => {
                              setFilterProvinceId(prov.id);
                              setFilterOnlyInteractive(false);
                              setActiveTab("artifacts");
                            }}
                            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs"
                          >
                            Hiện vật ({prov.objects?.length || 0})
                          </button>
                          <button
                            onClick={() => {
                              setFilterProvinceId(prov.id);
                              setFilterOnlyInteractive(true);
                              setActiveTab("artifacts");
                            }}
                            className="px-3 py-1.5 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 border border-amber-400/30 font-semibold text-xs flex items-center justify-center gap-1"
                          >
                            <Sparkles className="w-3 h-3" /> Trải nghiệm ({interactiveCount})
                          </button>
                          <button
                            onClick={() => handleDeleteProvince(prov)}
                            className="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 font-semibold text-xs flex items-center justify-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Xóa
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==============================================================
                TAB 3: ARTIFACTS MANAGEMENT (FULL CRUD)
                ============================================================== */}
            {activeTab === "artifacts" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                      Quản Lý Kho Hiện Vật Số Hóa ({filteredArtifacts.length} /{" "}
                      {allArtifacts.length})
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Thêm mới, chỉnh sửa nội dung lịch sử, ý nghĩa văn hóa, vai trò lễ hội, tọa độ ghim và âm thanh của từng hiện vật.
                    </p>
                  </div>

                  <button
                    onClick={() => openCreateArtifact(filterProvinceId)}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Thêm Hiện Vật Mới
                  </button>
                </div>

                {/* Filter Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-900 border border-slate-800 rounded-2xl p-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      Lọc theo Địa phương
                    </label>
                    <select
                      value={filterProvinceId}
                      onChange={(e) => setFilterProvinceId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value="all">
                        Tất cả {provinces.length} Địa phương ({allArtifacts.length} hiện vật)
                      </option>
                      {provinces.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.order}. {p.name} ({p.objects?.length || 0} hiện vật)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      Lọc theo 6 Nhóm Giá trị Số hóa
                    </label>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value="all">Tất cả 6 Nhóm giá trị</option>
                      {(
                        Object.keys(CATEGORY_LABELS) as HeritageCategoryId[]
                      ).map((cat) => (
                        <option key={cat} value={cat}>
                          {CATEGORY_LABELS[cat]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      Tìm kiếm theo tên / nội dung
                    </label>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Nhập tên hiện vật (VD: Cồng chiêng, Nhà rông, Bia Vĩnh Lăng)..."
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setFilterOnlyInteractive((v) => !v)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border ${
                        filterOnlyInteractive
                          ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                          : "bg-slate-950 text-amber-300 border-amber-400/30 hover:bg-amber-400/10"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        Chỉ hiện Node có Góc trải nghiệm (
                        {
                          allArtifacts.filter(
                            ({ prov, obj }) =>
                              (filterProvinceId === "all" || prov.id === filterProvinceId) &&
                              Boolean(resolveArtifactInteraction(obj))
                          ).length
                        }{" "}
                        Node)
                      </span>
                    </button>
                    <span className="text-[11px] text-slate-400">
                      Mỗi Node bật Góc trải nghiệm sẽ tự động hiển thị ở bảng <strong>Góc trải nghiệm</strong> của tỉnh đó và bên trong chi tiết Node.
                    </span>
                  </div>
                </div>

                {/* Artifacts List */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredArtifacts.map(({ prov, obj }) => {
                    const photoUrl = getArtifactPhoto(
                      obj.id,
                      obj.visualType,
                      prov.id,
                      obj.imageUrl
                    );
                    const activeInter = resolveArtifactInteraction(obj);
                    const hasCustomAudio = Boolean(
                      obj.audioUrl?.trim() || obj.interaction?.customAudioUrl?.trim()
                    );
                    return (
                      <div
                        key={obj.id}
                        className={`bg-slate-900 border rounded-2xl overflow-hidden flex flex-col justify-between ${
                          activeInter
                            ? "border-amber-400/40"
                            : "border-slate-800"
                        }`}
                      >
                        <div>
                          <div className="h-36 bg-slate-950 relative overflow-hidden border-b border-slate-800">
                            <img
                              src={photoUrl}
                              alt={obj.name}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                            <span className="absolute top-2.5 left-2.5 text-[10px] font-bold bg-slate-900/90 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
                              {prov.name}
                            </span>
                            <span className="absolute top-2.5 right-2.5 text-[10px] font-semibold bg-slate-900/90 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-full">
                              {CATEGORY_LABELS[obj.category] || obj.category}
                            </span>
                            <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1">
                              {activeInter && (
                                <span className="text-[9px] font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full shadow flex items-center gap-0.5">
                                  <Hand className="w-2.5 h-2.5" /> Trải nghiệm
                                </span>
                              )}
                              {obj.imageUrl ? (
                                <span className="text-[9px] font-bold bg-emerald-500/90 text-white px-2 py-0.5 rounded-full shadow">
                                  ✓ Ảnh R2
                                </span>
                              ) : (
                                <span className="text-[9px] font-medium bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded-full">
                                  Ảnh mặc định
                                </span>
                              )}
                            </div>
                            <div className="absolute bottom-2.5 left-3 right-28 flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                                <ModernCategoryIcon
                                  visualType={obj.visualType}
                                  category={obj.category}
                                  className="w-3.5 h-3.5 stroke-[2]"
                                />
                              </div>
                              <h3 className="font-display text-base font-bold text-white truncate">
                                {obj.name}
                              </h3>
                            </div>
                          </div>

                          <div className="p-4 space-y-2 text-xs">
                            {activeInter && (
                              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/25 text-[11px] text-amber-200">
                                <span className="truncate font-semibold">
                                  ✨ {activeInter.shortLabel} —{" "}
                                  <span className="text-amber-300/80 font-normal">
                                    {activeInter.actionHint}
                                  </span>
                                </span>
                                {hasCustomAudio && (
                                  <span className="text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-1.5 py-0.5 rounded shrink-0">
                                    MP3 R2
                                  </span>
                                )}
                              </div>
                            )}
                            <div>
                              <span className="text-slate-400 font-semibold">
                                Nguồn gốc:{" "}
                              </span>
                              <span className="text-slate-200 line-clamp-1">
                                {obj.origin}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-400 font-semibold">
                                Ý nghĩa văn hóa:{" "}
                              </span>
                              <p className="text-slate-300 line-clamp-2 mt-0.5">
                                {obj.culturalMeaning}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-3 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between gap-2">
                          <span className="text-[10px] text-slate-400 truncate">
                            Âm thanh:{" "}
                            {hasCustomAudio ? (
                              <span className="text-emerald-400 font-semibold">
                                ✓ File R2 thực tế
                              </span>
                            ) : (
                              <code>{obj.soundPreset}</code>
                            )}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openEditArtifact(prov.id, obj)}
                              className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1"
                            >
                              <Edit3 className="w-3 h-3" /> Chỉnh sửa
                            </button>
                            <button
                              onClick={() => handleDeleteArtifact(prov.id, obj)}
                              className="p-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300"
                              title="Xóa hiện vật"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==============================================================
                TAB 4: QUIZ QUESTIONS MANAGEMENT
                ============================================================== */}
            {activeTab === "characters_quizzes" && (
              <div className="space-y-6">
                {/* Quizzes Section */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">
                        Quản Lý Ngân Hàng Câu Hỏi Trắc Nghiệm ({quizBank.length})
                      </h2>
                      <p className="text-xs text-slate-400">
                        Chỉnh sửa hoặc bổ sung câu hỏi kiểm tra kiến thức di sản văn hóa 11 địa phương.
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        setEditingQuiz({
                          id: `q-${Date.now()}`,
                          province: "Quảng Ngãi",
                          badgeTarget: "badge-xodang",
                          question: "",
                          options: ["", "", "", ""],
                          correctIndex: 0,
                          explanation: "",
                        })
                      }
                      className="px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Thêm Câu Hỏi Mới
                    </button>
                  </div>

                  <div className="space-y-3">
                    {quizBank.map((q, idx) => (
                      <div
                        key={q.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <span className="text-[11px] font-bold uppercase text-amber-400">
                            Câu {idx + 1} • {q.province}
                          </span>
                          <h4 className="text-sm font-bold text-white">
                            {q.question}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                            {q.options.map((opt, oIdx) => (
                              <div
                                key={oIdx}
                                className={`px-2.5 py-1 rounded-lg border ${
                                  oIdx === q.correctIndex
                                    ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-300 font-semibold"
                                    : "bg-slate-950 border-slate-800 text-slate-400"
                                }`}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-slate-400">
                            <strong>Giải thích:</strong> {q.explanation}
                          </p>
                        </div>

                        <div className="flex sm:flex-col gap-2 shrink-0">
                          <button
                            onClick={() =>
                              setEditingQuiz({
                                ...q,
                                options: [...q.options],
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs"
                          >
                            Sửa
                          </button>
                          <button
                            onClick={() => handleDeleteQuiz(q.id)}
                            className="px-3 py-1.5 rounded-lg bg-red-950/60 text-red-300 font-semibold text-xs"
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==============================================================
                TAB 5: SURVEYS & STUDENT PROGRESS
                ============================================================== */}
            {activeTab === "surveys_progress" && (
              <div className="space-y-8">
                {/* KHKT Summary Analytics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Mức độ hứng thú",
                      items: buildCountDistribution(
                        surveys.map((s) => s.interestLevel)
                      ),
                    },
                    {
                      title: "Khả năng ghi nhớ kiến thức",
                      items: buildCountDistribution(
                        surveys.map((s) => s.retentionLevel)
                      ),
                    },
                    {
                      title: "Tính dễ sử dụng",
                      items: buildCountDistribution(
                        surveys.map((s) => s.usabilityLevel)
                      ),
                    },
                  ].map((metric) => (
                    <div
                      key={metric.title}
                      className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                          {metric.title}
                        </h3>
                        <span className="text-[11px] text-slate-400">
                          {surveys.length} phiếu
                        </span>
                      </div>
                      {metric.items.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          Chưa có dữ liệu thống kê
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {metric.items.map(([label, count]) => {
                            const pct =
                              surveys.length > 0
                                ? Math.round((count / surveys.length) * 100)
                                : 0;
                            return (
                              <div key={label} className="text-xs space-y-1">
                                <div className="flex justify-between gap-2">
                                  <span className="text-slate-200 truncate">
                                    {label}
                                  </span>
                                  <span className="font-bold text-emerald-300 shrink-0">
                                    {count} ({pct}%)
                                  </span>
                                </div>
                                <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-amber-400 rounded-full"
                                    style={{ width: `${Math.max(4, pct)}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Surveys Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">
                        Phiếu Khảo Sát Thực Nghiệm Người Dùng KHKT ({surveys.length})
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Dữ liệu thu thập từ phiếu khảo sát Pre-test / Post-test (Mục VIII.4) lưu trong collection <code>survey_responses</code>.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportSurveysCsv}
                      className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Download className="w-4 h-4" />
                      <span>Xuất Excel (.csv) Khảo Sát KHKT</span>
                    </button>
                  </div>

                  {surveys.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-950 rounded-xl">
                      Chưa có phiếu khảo sát nào. Người dùng có thể bấm nút <strong>Đánh giá</strong> ngay trên thanh công cụ 3D, trên Header hoặc ở cuối trang Nhiệm vụ / Giới thiệu để gửi phản hồi.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 text-slate-400 uppercase">
                            <th className="py-2.5 px-3">Đối tượng</th>
                            <th className="py-2.5 px-3">Mức độ hứng thú</th>
                            <th className="py-2.5 px-3">Khả năng ghi nhớ</th>
                            <th className="py-2.5 px-3">Tính dễ sử dụng</th>
                            <th className="py-2.5 px-3">Góp ý thêm</th>
                            <th className="py-2.5 px-3">Thời gian</th>
                            <th className="py-2.5 px-3 text-right">Xóa</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {surveys.map((s) => (
                            <tr key={s._id}>
                              <td className="py-2.5 px-3 font-semibold text-amber-300">
                                {s.participantRole}
                              </td>
                              <td className="py-2.5 px-3 text-white">
                                {s.interestLevel}
                              </td>
                              <td className="py-2.5 px-3 text-slate-300">
                                {s.retentionLevel}
                              </td>
                              <td className="py-2.5 px-3 text-emerald-300">
                                {s.usabilityLevel}
                              </td>
                              <td className="py-2.5 px-3 text-slate-300 max-w-[220px] truncate" title={s.comment || ""}>
                                {s.comment || <span className="text-slate-600">—</span>}
                              </td>
                              <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap">
                                {s.createdAt ? new Date(s.createdAt).toLocaleString("vi-VN") : "—"}
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <button
                                  onClick={async () => {
                                    await postAdminAction("delete_survey", {
                                      id: s._id,
                                    });
                                    fetchAdminData();
                                  }}
                                  className="text-red-400 hover:underline"
                                >
                                  Xóa
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* User Progress Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-amber-400" />
                      <span>
                        Hồ Sơ Tiến Trình Học Tập (`user_progress`:{" "}
                        {userProgress.length})
                      </span>
                    </h2>
                    <button
                      type="button"
                      onClick={handleExportProgressCsv}
                      className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Download className="w-4 h-4" />
                      <span>Xuất Excel (.csv) Tiến Trình Học Sinh</span>
                    </button>
                  </div>

                  {userProgress.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-950 rounded-xl">
                      Chưa có phiên học tập nào được ghi nhận.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 text-slate-400 uppercase">
                            <th className="py-2.5 px-3">Học sinh / Người học</th>
                            <th className="py-2.5 px-3">Lớp / Đơn vị</th>
                            <th className="py-2.5 px-3">Tỉnh đã đến</th>
                            <th className="py-2.5 px-3">Hiện vật mở khóa</th>
                            <th className="py-2.5 px-3">Huy hiệu</th>
                            <th className="py-2.5 px-3">Điểm số</th>
                            <th className="py-2.5 px-3">Cập nhật</th>
                            <th className="py-2.5 px-3 text-right">Thao tác</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {userProgress.map((u) => {
                            const hasName = Boolean(u.learnerName?.trim());
                            return (
                              <tr key={u.sessionId}>
                                <td className="py-2.5 px-3">
                                  {hasName ? (
                                    <div>
                                      <div className="font-bold text-emerald-300">
                                        {u.learnerName}
                                      </div>
                                      <div className="font-mono text-[10px] text-slate-500">
                                        {u.sessionId.slice(0, 18)}
                                      </div>
                                    </div>
                                  ) : (
                                    <div>
                                      <span className="text-slate-400">
                                        Khách chưa ghi danh
                                      </span>
                                      <div className="font-mono text-[10px] text-amber-300/80">
                                        {u.sessionId}
                                      </div>
                                    </div>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-slate-300">
                                  {u.learnerUnit?.trim() || (
                                    <span className="text-slate-600">—</span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-white font-semibold">
                                  {u.visitedProvinces?.length || 0} tỉnh
                                </td>
                                <td className="py-2.5 px-3 text-emerald-400 font-semibold">
                                  {u.discoveredArtifacts?.length || 0} hiện vật
                                </td>
                                <td className="py-2.5 px-3 text-purple-300">
                                  {u.unlockedBadges?.length || 0} huy hiệu
                                </td>
                                <td className="py-2.5 px-3 font-bold text-amber-400">
                                  {u.score} điểm
                                </td>
                                <td className="py-2.5 px-3 text-[11px] text-slate-400">
                                  {u.updatedAt
                                    ? new Date(u.updatedAt).toLocaleString(
                                        "vi-VN"
                                      )
                                    : "—"}
                                </td>
                                <td className="py-2.5 px-3 text-right">
                                  <button
                                    onClick={async () => {
                                      await postAdminAction("delete_progress", {
                                        sessionId: u.sessionId,
                                      });
                                      fetchAdminData();
                                    }}
                                    className="text-red-400 hover:underline"
                                  >
                                    Xóa
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* ====================================================================
          MODAL 1: EDIT / CREATE PROVINCE
          ==================================================================== */}
      {editingProvince && (
        <div
          onClick={() => setEditingProvince(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveProvince}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                {isNewProvince
                  ? "Thêm Địa Phương Mới Vào MongoDB"
                  : `Chỉnh Sửa Địa Phương: ${editingProvince.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProvince(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Mã ID (slug)
                </label>
                <input
                  type="text"
                  required
                  disabled={!isNewProvince}
                  value={editingProvince.id}
                  onChange={(e) =>
                    setEditingProvince({
                      ...editingProvince,
                      id: e.target.value,
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white disabled:opacity-50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Tên Địa phương
                </label>
                <input
                  type="text"
                  required
                  value={editingProvince.name}
                  onChange={(e) =>
                    setEditingProvince({
                      ...editingProvince,
                      name: e.target.value,
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Thứ tự hiển thị
                </label>
                <input
                  type="number"
                  value={editingProvince.order}
                  onChange={(e) =>
                    setEditingProvince({
                      ...editingProvince,
                      order: Number(e.target.value),
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Tên Không gian Lễ hội / Văn hóa
                </label>
                <input
                  type="text"
                  required
                  value={editingProvince.spaceTitle}
                  onChange={(e) =>
                    setEditingProvince({
                      ...editingProvince,
                      spaceTitle: e.target.value,
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Tiểu vùng & Cộng đồng
                </label>
                <input
                  type="text"
                  value={editingProvince.subRegion}
                  onChange={(e) =>
                    setEditingProvince({
                      ...editingProvince,
                      subRegion: e.target.value,
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Mô tả bối cảnh tái hiện (Mục III)
              </label>
              <textarea
                rows={3}
                value={editingProvince.summary}
                onChange={(e) =>
                  setEditingProvince({
                    ...editingProvince,
                    summary: e.target.value,
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Nhiệm vụ gợi ý cho học sinh (Mục III)
              </label>
              <textarea
                rows={2}
                value={editingProvince.questHint}
                onChange={(e) =>
                  setEditingProvince({
                    ...editingProvince,
                    questHint: e.target.value,
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Các giá trị di sản trọng tâm (Mục IV - cách nhau bằng dấu phẩy)
              </label>
              <input
                type="text"
                value={coreValuesInput}
                onChange={(e) => setCoreValuesInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Ảnh Toàn Cảnh Địa Phương (Hero Panorama/Photo)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://cdn.khamphahonviet.com/honviet3d/images/..."
                    value={editingProvince.heroImage || ""}
                    onChange={(e) =>
                      setEditingProvince({
                        ...editingProvince,
                        heroImage: e.target.value,
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                  <label className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl cursor-pointer text-slate-200 font-semibold flex items-center gap-1 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Tải ảnh</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleUploadFile(file, (url) => {
                            setEditingProvince({
                              ...editingProvince,
                              heroImage: url,
                            });
                          });
                        }
                      }}
                    />
                  </label>
                </div>
                {editingProvince.heroImage && (
                  <div className="mt-2 h-20 w-full rounded-lg overflow-hidden border border-slate-700 relative">
                    <img
                      src={editingProvince.heroImage}
                      alt="Hero preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProvince({
                          ...editingProvince,
                          heroImage: "",
                        })
                      }
                      className="absolute top-1 right-1 p-1 bg-black/70 text-white rounded text-[10px]"
                    >
                      Xóa
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Ảnh Đại Diện Nhỏ (Thumbnail)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="URL ảnh hoặc tải file..."
                    value={editingProvince.thumbImage || ""}
                    onChange={(e) =>
                      setEditingProvince({
                        ...editingProvince,
                        thumbImage: e.target.value,
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                  <label className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl cursor-pointer text-slate-200 font-semibold flex items-center gap-1 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Tải ảnh</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleUploadFile(file, (url) => {
                            setEditingProvince({
                              ...editingProvince,
                              thumbImage: url,
                            });
                          });
                        }
                      }}
                    />
                  </label>
                </div>
                {editingProvince.thumbImage && (
                  <div className="mt-2 h-20 w-32 rounded-lg overflow-hidden border border-slate-700 relative">
                    <img
                      src={editingProvince.thumbImage}
                      alt="Thumb preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProvince({
                          ...editingProvince,
                          thumbImage: "",
                        })
                      }
                      className="absolute top-1 right-1 p-1 bg-black/70 text-white rounded text-[10px]"
                    >
                      Xóa
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-emerald-300 block mb-1">
                  Video Tổng Quát Địa Phương / Lễ Hội (MP4 R2 hoặc YouTube)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://cdn.khamphahonviet.com/...mp4 hoặc link YouTube"
                    value={editingProvince.overviewVideoUrl || ""}
                    onChange={(e) =>
                      setEditingProvince({
                        ...editingProvince,
                        overviewVideoUrl: e.target.value,
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                  <label className="px-3 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold rounded-xl cursor-pointer flex items-center gap-1 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Video R2</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (file) {
                          handleUploadFile(file, (url) => {
                            setEditingProvince((prev) =>
                              prev ? { ...prev, overviewVideoUrl: url } : prev
                            );
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Ảnh Bìa Cho Video Tổng Quát (Tùy chọn)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Để trống sẽ tự dùng Ảnh Toàn Cảnh..."
                    value={editingProvince.overviewPosterUrl || ""}
                    onChange={(e) =>
                      setEditingProvince({
                        ...editingProvince,
                        overviewPosterUrl: e.target.value,
                      })
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                  <label className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl cursor-pointer text-slate-200 font-semibold flex items-center gap-1 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Ảnh bìa</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (file) {
                          handleUploadFile(file, (url) => {
                            setEditingProvince((prev) =>
                              prev ? { ...prev, overviewPosterUrl: url } : prev
                            );
                          });
                        }
                      }}
                    />
                  </label>
                </div>
                {editingProvince.overviewPosterUrl && (
                  <div className="mt-2 h-20 w-36 rounded-lg overflow-hidden border border-slate-700 relative">
                    <img
                      src={editingProvince.overviewPosterUrl}
                      alt="Poster preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProvince({
                          ...editingProvince,
                          overviewPosterUrl: "",
                        })
                      }
                      className="absolute top-1 right-1 p-1 bg-black/70 text-white rounded text-[10px]"
                    >
                      Xóa
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                id="isPilotCheck"
                checked={Boolean(editingProvince.isPilot)}
                onChange={(e) =>
                  setEditingProvince({
                    ...editingProvince,
                    isPilot: e.target.checked,
                  })
                }
              />
              <label htmlFor="isPilotCheck" className="text-slate-300">
                Đánh dấu là Không gian Mẫu KHKT (Pilot Space)
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingProvince(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Lưu Vào MongoDB
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL 2: EDIT / CREATE ARTIFACT
          ==================================================================== */}
      {editingArtifact && (
        <div
          onClick={() => setEditingArtifact(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveArtifact}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                {editingArtifact.isNew
                  ? "Thêm Hiện Vật Mới Vào MongoDB"
                  : `Chỉnh Sửa Hiện Vật: ${editingArtifact.artifact.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingArtifact(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Thuộc Địa phương
                </label>
                <select
                  disabled={!editingArtifact.isNew}
                  value={editingArtifact.provinceId}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      provinceId: e.target.value,
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white disabled:opacity-60"
                >
                  {provinces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.order}. {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Tên Hiện vật / Điểm tương tác
                </label>
                <input
                  type="text"
                  required
                  value={editingArtifact.artifact.name}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        name: e.target.value,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Nhóm Giá trị Số hóa (Mục VI)
                </label>
                <select
                  value={editingArtifact.artifact.category}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        category: e.target.value as HeritageCategoryId,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  {(
                    Object.keys(CATEGORY_LABELS) as HeritageCategoryId[]
                  ).map((cat) => (
                    <option key={cat} value={cat}>
                      {CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Loại Hình ảnh / Mô hình
                </label>
                <select
                  value={editingArtifact.artifact.visualType}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        visualType: e.target.value as VisualType,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  {VISUAL_TYPE_OPTIONS.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Âm thanh Tư liệu
                </label>
                <select
                  value={editingArtifact.artifact.soundPreset}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        soundPreset: e.target.value as SoundPreset,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  {SOUND_PRESET_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* KHU VỰC CHẤM CHỌN VỊ TRÍ GHIM TRỰC QUAN TRÊN ẢNH NỀN ĐỊA PHƯƠNG */}
            {(() => {
              const targetProv = provinces.find(
                (p) => p.id === editingArtifact.provinceId
              );
              const provObjects = targetProv?.objects || [];
              const existingIdx = provObjects.findIndex(
                (o) => o.id === editingArtifact.artifact.id
              );
              const nodeIdx =
                existingIdx >= 0 ? existingIdx : provObjects.length;
              const getAutoSlot = (idx: number) => {
                const base =
                  ARTIFACT_SLOTS_WITH_CARD[
                    idx % ARTIFACT_SLOTS_WITH_CARD.length
                  ];
                const wrap = Math.floor(
                  idx / ARTIFACT_SLOTS_WITH_CARD.length
                );
                return {
                  x: Math.min(88, base.x + wrap * 5),
                  y: Math.min(72, base.y + wrap * 4),
                };
              };
              const autoPin = getAutoSlot(nodeIdx);
              const activePin = editingArtifact.artifact.customPin || autoPin;
              const bgUrl = getProvinceImage(
                editingArtifact.provinceId,
                targetProv?.heroImage
              );

              return (
                <div className="text-xs bg-slate-900/85 p-3.5 rounded-xl border border-slate-700/80 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-amber-300 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        Vị Trí Ghim Node Trên Ảnh Nền {targetProv?.name || "Địa Phương"}
                      </span>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Bấm chuột trực tiếp lên bức ảnh dưới đây để đặt ghim vào đúng công trình / hiện vật (các chấm mờ là những Node khác trong cùng tỉnh).
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-300 bg-slate-950 border border-slate-700 px-2.5 py-1 rounded-lg">
                        {editingArtifact.artifact.customPin
                          ? `Tùy chỉnh: X ${activePin.x}% · Y ${activePin.y}%`
                          : `Tự động: X ${activePin.x}% · Y ${activePin.y}%`}
                      </span>
                      {editingArtifact.artifact.customPin && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                customPin: undefined,
                              },
                            })
                          }
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold flex items-center gap-1 transition"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Vị trí tự động</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const rawX =
                        ((e.clientX - rect.left) / rect.width) * 100;
                      const rawY =
                        ((e.clientY - rect.top) / rect.height) * 100;
                      const x = Math.min(
                        92,
                        Math.max(8, Math.round(rawX * 10) / 10)
                      );
                      const y = Math.min(
                        76,
                        Math.max(15, Math.round(rawY * 10) / 10)
                      );
                      setEditingArtifact({
                        ...editingArtifact,
                        artifact: {
                          ...editingArtifact.artifact,
                          customPin: { x, y },
                        },
                      });
                    }}
                    className="relative h-52 w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950 cursor-crosshair select-none"
                  >
                    <img
                      src={bgUrl}
                      alt={targetProv?.name || "Province preview"}
                      className="h-full w-full object-cover brightness-90 pointer-events-none"
                      draggable={false}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/45 via-transparent to-slate-950/65" />

                    {/* Khung tham chiếu vùng thẻ thông tin bên trái trên màn hình máy tính */}
                    <div className="pointer-events-none absolute left-2.5 top-5 bottom-8 w-[28%] rounded-lg border border-dashed border-white/20 bg-slate-950/35 flex items-center justify-center p-2 text-center">
                      <span className="text-[9px] text-slate-300/75 leading-snug">
                        Vùng thẻ thông tin tỉnh (trên máy tính)
                      </span>
                    </div>

                    {/* Các ghim khác trong cùng tỉnh (vẽ mờ để tránh đặt trùng) */}
                    {provObjects.map((sib, sIdx) => {
                      if (sib.id === editingArtifact.artifact.id) return null;
                      const sibPin = sib.customPin || getAutoSlot(sIdx);
                      return (
                        <div
                          key={sib.id}
                          style={{ left: `${sibPin.x}%`, top: `${sibPin.y}%` }}
                          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-55"
                        >
                          <span className="px-2 py-0.5 rounded-full bg-slate-900/90 border border-white/25 text-[9px] text-slate-300 max-w-[110px] truncate">
                            {sib.name}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-slate-300 border border-slate-900 mt-0.5" />
                        </div>
                      );
                    })}

                    {/* Ghim đang chỉnh sửa (vàng rực nổi bật) */}
                    <div
                      style={{
                        left: `${activePin.x}%`,
                        top: `${activePin.y}%`,
                      }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                    >
                      <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-[10px] shadow-lg max-w-[160px] truncate border border-white">
                        📍 {editingArtifact.artifact.name || "Node đang chọn"}
                      </span>
                      <span className="w-0.5 h-2 bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-300 border-2 border-white shadow" />
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Nguồn gốc, Cộng đồng sử dụng & Địa điểm
              </label>
              <input
                type="text"
                required
                value={editingArtifact.artifact.origin}
                onChange={(e) =>
                  setEditingArtifact({
                    ...editingArtifact,
                    artifact: {
                      ...editingArtifact.artifact,
                      origin: e.target.value,
                    },
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Lịch sử, Cấu tạo & Công dụng
              </label>
              <textarea
                rows={3}
                required
                value={editingArtifact.artifact.historyAndUse}
                onChange={(e) =>
                  setEditingArtifact({
                    ...editingArtifact,
                    artifact: {
                      ...editingArtifact.artifact,
                      historyAndUse: e.target.value,
                    },
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Ý nghĩa Văn hóa & Tinh thần
              </label>
              <textarea
                rows={2}
                required
                value={editingArtifact.artifact.culturalMeaning}
                onChange={(e) =>
                  setEditingArtifact({
                    ...editingArtifact,
                    artifact: {
                      ...editingArtifact.artifact,
                      culturalMeaning: e.target.value,
                    },
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Vai trò trong Lễ hội & Đời sống
                </label>
                <textarea
                  rows={2}
                  value={editingArtifact.artifact.festivalRole}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        festivalRole: e.target.value,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Phụ đề Âm thanh Thuyết minh
                </label>
                <textarea
                  rows={2}
                  value={editingArtifact.artifact.soundSubtitle}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        soundSubtitle: e.target.value,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            {/* KHU VỰC ẢNH TƯ LIỆU THỰC TẾ CỦA HIỆN VẬT (CLOUDFLARE R2) */}
            <div className="text-xs bg-slate-900/80 p-3.5 rounded-xl border border-slate-700/80 space-y-2">
              <label className="font-bold text-amber-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Ảnh Tư Liệu Chân Thực Của Hiện Vật (Lưu trên Cloudflare R2)
                </span>
                {editingArtifact.artifact.imageUrl && (
                  <span className="text-[10px] text-emerald-400 font-normal">
                    ✓ Đang dùng ảnh thực tế R2
                  </span>
                )}
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Dán link ảnh trực tuyến hoặc bấm Tải ảnh lên R2..."
                  value={editingArtifact.artifact.imageUrl || ""}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        imageUrl: e.target.value,
                      },
                    })
                  }
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />

                <label className="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shrink-0 transition">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingImage ? "Đang tải..." : "Tải ảnh R2"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploadingImage}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (file) {
                        handleUploadFile(file, (url) => {
                          setEditingArtifact((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  artifact: {
                                    ...prev.artifact,
                                    imageUrl: url,
                                  },
                                }
                              : prev
                          );
                        });
                      }
                    }}
                  />
                </label>
              </div>

              {editingArtifact.artifact.imageUrl && (
                <div className="flex items-center gap-3 pt-1">
                  <div className="h-20 w-28 rounded-lg overflow-hidden border border-slate-600 bg-black shrink-0 relative group">
                    <img
                      src={editingArtifact.artifact.imageUrl}
                      alt="Artifact preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] text-slate-300 truncate">
                      {editingArtifact.artifact.imageUrl}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingArtifact({
                          ...editingArtifact,
                          artifact: {
                            ...editingArtifact.artifact,
                            imageUrl: "",
                          },
                        })
                      }
                      className="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10px] font-semibold transition"
                    >
                      Xóa ảnh này (Trở về ảnh mặc định)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* KHU VỰC ÂM THANH TƯ LIỆU THỰC TẾ CỦA NODE (CLOUDFLARE R2) */}
            <div className="text-xs bg-slate-900/80 p-3.5 rounded-xl border border-slate-700/80 space-y-2">
              <label className="font-bold text-emerald-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5" />
                  Âm Thanh Tư Liệu Thực Tế (.mp3, .wav, .ogg, .m4a – Lưu trên Cloudflare R2)
                </span>
                {editingArtifact.artifact.audioUrl && (
                  <span className="text-[10px] text-emerald-400 font-normal">
                    ✓ Ưu tiên phát file âm thanh thực tế
                  </span>
                )}
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Để trống nếu dùng Âm thanh tổng hợp ở trên, hoặc tải file MP3/WAV thực tế lên R2..."
                  value={editingArtifact.artifact.audioUrl || ""}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        audioUrl: e.target.value,
                      },
                    })
                  }
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />

                <label className="px-3.5 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shrink-0 transition">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingImage ? "Đang tải..." : "Tải âm thanh R2"}</span>
                  <input
                    type="file"
                    accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
                    className="hidden"
                    disabled={uploadingImage}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (file) {
                        handleUploadFile(file, (url) => {
                          setEditingArtifact((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  artifact: {
                                    ...prev.artifact,
                                    audioUrl: url,
                                  },
                                }
                              : prev
                          );
                        });
                      }
                    }}
                  />
                </label>
              </div>

              {editingArtifact.artifact.audioUrl && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <audio
                    controls
                    src={editingArtifact.artifact.audioUrl}
                    className="h-8 max-w-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditingArtifact({
                        ...editingArtifact,
                        artifact: {
                          ...editingArtifact.artifact,
                          audioUrl: "",
                        },
                      })
                    }
                    className="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10px] font-semibold transition"
                  >
                    Xóa file âm thanh R2
                  </button>
                </div>
              )}
            </div>

            {/* KHU VỰC VIDEO YOUTUBE HOẶC MP4 CLOUDFLARE R2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-900/80 p-3.5 rounded-xl border border-slate-700/80">
              <div>
                <label className="font-bold text-slate-200 flex items-center gap-1.5 mb-1">
                  <Video className="w-3.5 h-3.5 text-sky-400" />
                  Video YouTube hoặc tải MP4 lên R2
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="https://youtu.be/... hoặc tải MP4 (≤30MB)"
                    value={editingArtifact.artifact.videoUrl || ""}
                    onChange={(e) =>
                      setEditingArtifact({
                        ...editingArtifact,
                        artifact: {
                          ...editingArtifact.artifact,
                          videoUrl: e.target.value,
                        },
                      })
                    }
                    className="flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                  <label className="px-2.5 py-2 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl cursor-pointer flex items-center gap-1 shrink-0 transition">
                    <Upload className="w-3.5 h-3.5" />
                    <span>MP4 R2</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      className="hidden"
                      disabled={uploadingImage}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (file) {
                          handleUploadFile(file, (url) => {
                            setEditingArtifact((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    artifact: {
                                      ...prev.artifact,
                                      videoUrl: url,
                                    },
                                  }
                                : prev
                            );
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Tiêu đề video
                </label>
                <input
                  type="text"
                  placeholder={`Video về ${editingArtifact.artifact.name || "di sản"}`}
                  value={editingArtifact.artifact.videoTitle || ""}
                  onChange={(e) =>
                    setEditingArtifact({
                      ...editingArtifact,
                      artifact: {
                        ...editingArtifact.artifact,
                        videoTitle: e.target.value,
                      },
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            {/* KHU VỰC CẤU HÌNH GÓC TRẢI NGHIỆM TƯƠNG TÁC CỦA NODE */}
            <div className="text-xs bg-gradient-to-br from-amber-950/35 via-slate-900/95 to-slate-900 p-4 rounded-2xl border border-amber-400/35 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-amber-300 text-sm flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Cấu Hình Góc Trải Nghiệm Tương Tác Của Node
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Khi bật, Node này sẽ vừa cho chạm trải nghiệm bên trong chi tiết Node, vừa tự động xuất hiện ở bảng <strong>Góc trải nghiệm</strong> của tỉnh ngoài màn hình 360°.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950 border border-amber-400/40 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={Boolean(editingArtifact.artifact.interaction?.enabled)}
                    onChange={(e) => {
                      const nextEnabled = e.target.checked;
                      const current = editingArtifact.artifact.interaction;
                      const fallback = buildDefaultInteractionForArtifact(
                        editingArtifact.artifact
                      );
                      setEditingArtifact({
                        ...editingArtifact,
                        artifact: {
                          ...editingArtifact.artifact,
                          interaction: {
                            enabled: nextEnabled,
                            shortLabel: current?.shortLabel?.trim()
                              ? current.shortLabel
                              : fallback.shortLabel,
                            actionHint: current?.actionHint?.trim()
                              ? current.actionHint
                              : fallback.actionHint,
                            motion: current?.motion || fallback.motion,
                            glyph: current?.glyph || fallback.glyph,
                            customIconUrl: current?.customIconUrl || "",
                            customAudioUrl: current?.customAudioUrl || "",
                            interactMessage: current?.interactMessage || "",
                          },
                        },
                      });
                    }}
                    className="w-4 h-4 accent-amber-400"
                  />
                  <span className="font-bold text-amber-200">
                    {editingArtifact.artifact.interaction?.enabled
                      ? "Đang bật trên Góc trải nghiệm"
                      : "Bật Góc trải nghiệm"}
                  </span>
                </label>
              </div>

              {editingArtifact.artifact.interaction?.enabled && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-amber-400/20">
                  <div className="md:col-span-2 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="font-bold text-slate-200 block mb-1">
                          Tên ngắn trên thẻ Góc trải nghiệm
                        </label>
                        <input
                          type="text"
                          placeholder="VD: Đàn Tranh cung đình"
                          value={editingArtifact.artifact.interaction.shortLabel}
                          onChange={(e) =>
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                interaction: {
                                  ...editingArtifact.artifact.interaction!,
                                  shortLabel: e.target.value,
                                },
                              },
                            })
                          }
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-slate-200 block mb-1">
                          Lời mời thao tác (dòng chữ vàng)
                        </label>
                        <input
                          type="text"
                          placeholder="VD: Chạm để gảy đàn / Chạm để gõ chiêng"
                          value={editingArtifact.artifact.interaction.actionHint}
                          onChange={(e) =>
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                interaction: {
                                  ...editingArtifact.artifact.interaction!,
                                  actionHint: e.target.value,
                                },
                              },
                            })
                          }
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="font-bold text-slate-200 block mb-1">
                          Biểu tượng động có sẵn (12 mẫu SVG)
                        </label>
                        <select
                          value={editingArtifact.artifact.interaction.glyph}
                          onChange={(e) => {
                            const nextGlyph = e.target.value as InteractionGlyph;
                            const glyphMeta = INTERACTION_GLYPH_OPTIONS.find(
                              (g) => g.value === nextGlyph
                            );
                            setPreviewLit(false);
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                interaction: {
                                  ...editingArtifact.artifact.interaction!,
                                  glyph: nextGlyph,
                                  motion:
                                    glyphMeta?.defaultMotion ||
                                    editingArtifact.artifact.interaction!.motion,
                                  actionHint:
                                    glyphMeta?.defaultHint ||
                                    editingArtifact.artifact.interaction!.actionHint,
                                },
                              },
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                        >
                          {INTERACTION_GLYPH_OPTIONS.map((g) => (
                            <option key={g.value} value={g.value}>
                              {g.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="font-bold text-slate-200 block mb-1">
                          Hiệu ứng chuyển động khi chạm
                        </label>
                        <select
                          value={editingArtifact.artifact.interaction.motion}
                          onChange={(e) =>
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                interaction: {
                                  ...editingArtifact.artifact.interaction!,
                                  motion: e.target.value as InteractionMotion,
                                },
                              },
                            })
                          }
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                        >
                          {INTERACTION_MOTION_OPTIONS.map((m) => (
                            <option key={m.value} value={m.value}>
                              {m.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Tải ảnh / icon riêng cho nút tương tác */}
                    <div>
                      <label className="font-bold text-slate-200 block mb-1">
                        Icon / Ảnh riêng cho vật phẩm tương tác (Tùy chọn – PNG/SVG trên R2)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Để trống để dùng Biểu tượng SVG động ở trên, hoặc tải PNG/SVG riêng lên R2..."
                          value={
                            editingArtifact.artifact.interaction.customIconUrl || ""
                          }
                          onChange={(e) =>
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                interaction: {
                                  ...editingArtifact.artifact.interaction!,
                                  customIconUrl: e.target.value,
                                },
                              },
                            })
                          }
                          className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                        />
                        <label className="px-3 py-2 bg-amber-400/90 hover:bg-amber-300 text-slate-950 font-bold rounded-xl cursor-pointer flex items-center gap-1 shrink-0 transition">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Icon R2</span>
                          <input
                            type="file"
                            accept="image/png,image/svg+xml,image/webp,image/*"
                            className="hidden"
                            disabled={uploadingImage}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = "";
                              if (file) {
                                handleUploadFile(file, (url) => {
                                  setEditingArtifact((prev) =>
                                    prev && prev.artifact.interaction
                                      ? {
                                          ...prev,
                                          artifact: {
                                            ...prev.artifact,
                                            interaction: {
                                              ...prev.artifact.interaction,
                                              customIconUrl: url,
                                            },
                                          },
                                        }
                                      : prev
                                  );
                                });
                              }
                            }}
                          />
                        </label>
                        {editingArtifact.artifact.interaction.customIconUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditingArtifact({
                                ...editingArtifact,
                                artifact: {
                                  ...editingArtifact.artifact,
                                  interaction: {
                                    ...editingArtifact.artifact.interaction!,
                                    customIconUrl: "",
                                  },
                                },
                              })
                            }
                            className="px-2.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-semibold shrink-0"
                          >
                            Dùng SVG mẫu
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Tải âm thanh riêng khi gõ/gảy */}
                    <div>
                      <label className="font-bold text-slate-200 block mb-1">
                        Âm thanh phát ra khi chạm gõ / gảy (Tùy chọn – MP3/WAV trên R2)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Để trống sẽ tự dùng Âm thanh tư liệu của Node hoặc tiếng nhạc cụ mẫu..."
                          value={
                            editingArtifact.artifact.interaction.customAudioUrl || ""
                          }
                          onChange={(e) =>
                            setEditingArtifact({
                              ...editingArtifact,
                              artifact: {
                                ...editingArtifact.artifact,
                                interaction: {
                                  ...editingArtifact.artifact.interaction!,
                                  customAudioUrl: e.target.value,
                                },
                              },
                            })
                          }
                          className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                        />
                        <label className="px-3 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold rounded-xl cursor-pointer flex items-center gap-1 shrink-0 transition">
                          <Music className="w-3.5 h-3.5" />
                          <span>Tiếng gõ R2</span>
                          <input
                            type="file"
                            accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
                            className="hidden"
                            disabled={uploadingImage}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = "";
                              if (file) {
                                handleUploadFile(file, (url) => {
                                  setEditingArtifact((prev) =>
                                    prev && prev.artifact.interaction
                                      ? {
                                          ...prev,
                                          artifact: {
                                            ...prev.artifact,
                                            interaction: {
                                              ...prev.artifact.interaction,
                                              customAudioUrl: url,
                                            },
                                          },
                                        }
                                      : prev
                                  );
                                });
                              }
                            }}
                          />
                        </label>
                        {editingArtifact.artifact.interaction.customAudioUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditingArtifact({
                                ...editingArtifact,
                                artifact: {
                                  ...editingArtifact.artifact,
                                  interaction: {
                                    ...editingArtifact.artifact.interaction!,
                                    customAudioUrl: "",
                                  },
                                },
                              })
                            }
                            className="px-2.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-semibold shrink-0"
                          >
                            Xóa
                          </button>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="font-bold text-slate-200 block mb-1">
                        Thông điệp ngắn hiện lên sau khi chạm (Tùy chọn)
                      </label>
                      <input
                        type="text"
                        placeholder="VD: Tiếng đàn tranh thánh thót trong dàn Tiểu nhạc cung đình Huế..."
                        value={
                          editingArtifact.artifact.interaction.interactMessage || ""
                        }
                        onChange={(e) =>
                          setEditingArtifact({
                            ...editingArtifact,
                            artifact: {
                              ...editingArtifact.artifact,
                              interaction: {
                                ...editingArtifact.artifact.interaction!,
                                interactMessage: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>

                  {/* Ô XEM TRƯỚC & CHẠM THỬ TRỰC TIẾP */}
                  <div className="flex flex-col items-center justify-center bg-slate-950/90 border border-amber-400/25 rounded-2xl p-3.5 text-center">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-amber-300/90 mb-2">
                      Xem trước &amp; Chạm thử ngay
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const inter = editingArtifact.artifact.interaction!;
                        setPreviewHitKey((k) => k + 1);
                        if (inter.motion === "light") {
                          setPreviewLit((v) => !v);
                        }
                        soundSynth.play(
                          resolveInteractionSound(editingArtifact.artifact, inter)
                        );
                      }}
                      className="w-full max-w-[180px] rounded-xl border border-amber-400/30 bg-[#121922] hover:border-amber-300 hover:bg-[#182230] active:scale-[0.97] transition p-3 flex flex-col items-center cursor-pointer"
                    >
                      <div className="w-20 h-20">
                        <InteractiveArtifactVisual
                          glyph={editingArtifact.artifact.interaction.glyph}
                          motion={editingArtifact.artifact.interaction.motion}
                          hitKey={previewHitKey}
                          lit={previewLit}
                          customIconUrl={
                            editingArtifact.artifact.interaction.customIconUrl
                          }
                        />
                      </div>
                      <span className="mt-1.5 text-xs font-bold text-white line-clamp-1">
                        {editingArtifact.artifact.interaction.shortLabel ||
                          editingArtifact.artifact.name ||
                          "Tên vật phẩm"}
                      </span>
                      <span className="mt-0.5 text-[10px] font-semibold text-amber-300 line-clamp-1">
                        {editingArtifact.artifact.interaction.motion === "light" &&
                        previewLit
                          ? "Đang thắp sáng ✨"
                          : editingArtifact.artifact.interaction.actionHint ||
                            "Chạm để trải nghiệm"}
                      </span>
                    </button>
                    <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                      Bấm vào ô trên để nghe thử âm thanh và xem hiệu ứng rung động thực tế trước khi lưu.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="text-xs">
              <label className="font-bold text-slate-300 block mb-1">
                Nguồn tư liệu & Ghi chú Đạo đức văn hóa (Mục X)
              </label>
              <input
                type="text"
                value={editingArtifact.artifact.sourceNote}
                onChange={(e) => setEditingArtifact({
                  ...editingArtifact,
                  artifact: { ...editingArtifact.artifact, sourceNote: e.target.value },
                })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingArtifact(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Lưu Hiện Vật Vào MongoDB
              </button>
            </div>
          </form>
        </div>
      )}


      {/* ====================================================================
          MODAL 4: EDIT / CREATE QUIZ QUESTION
          ==================================================================== */}
      {editingQuiz && (
        <div
          onClick={() => setEditingQuiz(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveQuiz}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                Chỉnh Sửa Câu Hỏi Trắc Nghiệm
              </h3>
              <button
                type="button"
                onClick={() => setEditingQuiz(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Địa phương / Chủ đề
                </label>
                <input
                  type="text"
                  required
                  value={editingQuiz.province}
                  onChange={(e) =>
                    setEditingQuiz({ ...editingQuiz, province: e.target.value })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">
                  Huy hiệu mở khóa khi trả lời đúng
                </label>
                <select
                  value={editingQuiz.badgeTarget || ""}
                  onChange={(e) =>
                    setEditingQuiz({
                      ...editingQuiz,
                      badgeTarget: e.target.value || undefined,
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  <option value="">— Không gắn huy hiệu riêng —</option>
                  {BADGES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">
                Nội dung câu hỏi
              </label>
              <textarea
                rows={2}
                required
                value={editingQuiz.question}
                onChange={(e) =>
                  setEditingQuiz({ ...editingQuiz, question: e.target.value })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-300 block">
                4 Phương án lựa chọn (Chọn nút tròn ở đáp án đúng)
              </label>
              {editingQuiz.options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctOpt"
                    checked={editingQuiz.correctIndex === idx}
                    onChange={() =>
                      setEditingQuiz({ ...editingQuiz, correctIndex: idx })
                    }
                  />
                  <input
                    type="text"
                    required
                    value={opt}
                    onChange={(e) => {
                      const nextOpts = [...editingQuiz.options];
                      nextOpts[idx] = e.target.value;
                      setEditingQuiz({ ...editingQuiz, options: nextOpts });
                    }}
                    placeholder={`Phương án ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">
                Giải thích đáp án đúng
              </label>
              <textarea
                rows={2}
                value={editingQuiz.explanation}
                onChange={(e) =>
                  setEditingQuiz({
                    ...editingQuiz,
                    explanation: e.target.value,
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingQuiz(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold"
              >
                Lưu Câu Hỏi
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL 5: CHANGE ADMIN PASSWORD
          ==================================================================== */}
      {showPwdModal && (
        <div
          onClick={() => setShowPwdModal(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleChangePassword}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                Đổi Mật Khẩu Quản Trị Viên
              </h3>
              <button
                type="button"
                onClick={() => setShowPwdModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">
                Mật khẩu hiện tại
              </label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-white"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">
                Mật khẩu mới (ít nhất 6 ký tự)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowPwdModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold"
              >
                Cập Nhật Mật Khẩu
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
