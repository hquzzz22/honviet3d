"use client";

import React, { useEffect, useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { SIX_VALUE_GROUPS } from "@/data/characters";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import { getArtifactPhoto } from "@/lib/landmark-images";
import { getHeritageVideoSource, SAMPLE_HERITAGE_VIDEO_URL } from "@/lib/heritage-video";
import { Camera, Maximize2, Mic, PlayCircle, Volume2, VolumeX, X } from "lucide-react";

export function ArtifactDetailModal() {
  const { modalArtifact, closeArtifactModal, playSoundWithSubtitle } =
    useHeritage();
  const [viewMode, setViewMode] = useState<"video" | "photo">("photo");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isZoomOpen, setIsZoomOpen] = useState<boolean>(false);

  useEffect(() => {
    setViewMode(modalArtifact ? "video" : "photo");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [modalArtifact?.artifact.id, modalArtifact?.artifact.videoUrl]);

  // Hủy đọc giọng nói khi unmount modal
  const handleClose = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsZoomOpen(false);
    closeArtifactModal();
  };

  if (!modalArtifact) return null;

  const { artifact, province } = modalArtifact;
  const catGroup = SIX_VALUE_GROUPS.find((g) => g.id === artifact.category);
  const photoUrl = getArtifactPhoto(
    artifact.id,
    artifact.visualType,
    province.id,
    artifact.imageUrl
  );
  const hasCustomVideo = Boolean(artifact.videoUrl);
  const videoSource = getHeritageVideoSource(
    artifact.videoUrl || SAMPLE_HERITAGE_VIDEO_URL
  );

  const toggleSpeechDocent = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Trình duyệt không hỗ trợ đọc tự động Web Speech.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const narrationText = `${artifact.name}. Thuộc di sản của ${province.name}. Xuất xứ: ${artifact.origin}. Ý nghĩa văn hóa: ${artifact.culturalMeaning}. Vai trò trong lễ hội: ${artifact.festivalRole}.`;
    const utterance = new SpeechSynthesisUtterance(narrationText);
    utterance.lang = "vi-VN";
    utterance.rate = 0.92;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <>
      <div
        onClick={handleClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-6"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[min(90vh,900px)] w-full max-w-6xl overflow-y-auto rounded-[26px] border border-amber-200/20 bg-[#11171b] p-4 shadow-[0_28px_100px_rgba(0,0,0,0.65)] sm:p-6 md:p-7"
        >
          <button
            onClick={handleClose}
            className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition hover:border-amber-200/30 hover:bg-amber-200/10 hover:text-amber-100 sm:right-5 sm:top-5"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:gap-7">
            <div className="space-y-3 md:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_16px_40px_rgba(0,0,0,0.38)] group">
                {videoSource && viewMode === "video" ? (
                  <div className="relative h-full w-full bg-black">
                    {videoSource.kind === "youtube" ? (
                      <iframe
                        src={videoSource.src}
                        title={artifact.videoTitle || `Video về ${artifact.name}`}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        src={videoSource.src}
                        controls
                        playsInline
                        className="h-full w-full object-contain"
                      >
                        Trình duyệt của bạn không hỗ trợ phát video.
                      </video>
                    )}
                    <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-amber-100/20 bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-amber-100">
                      <PlayCircle className="h-3.5 w-3.5" />{" "}
                      {hasCustomVideo
                        ? "Video tư liệu"
                        : "Video mẫu minh họa · thay sau"}
                    </span>
                  </div>
                ) : (
                  <div className="relative h-full w-full cursor-zoom-in" onClick={() => setIsZoomOpen(true)}>
                    <img
                      src={photoUrl}
                      alt={artifact.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsZoomOpen(true);
                      }}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-amber-400 hover:text-slate-950 transition"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> Phóng to ảnh thật
                    </button>
                    {artifact.imageUrl && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/80 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                        ✓ Ảnh tư liệu chân thực
                      </span>
                    )}
                  </div>
                )}
                {!videoSource && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[10px] text-slate-200">
                    <PlayCircle className="h-3.5 w-3.5 text-amber-200" /> Video đang được cập nhật
                  </span>
                )}
                {videoSource && (
                  <button
                    type="button"
                    onClick={() =>
                      setViewMode((mode) => (mode === "video" ? "photo" : "video"))
                    }
                    className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-amber-400 hover:text-slate-950 transition"
                  >
                    {viewMode === "video" ? (
                      <Camera className="h-3.5 w-3.5" />
                    ) : (
                      <PlayCircle className="h-3.5 w-3.5" />
                    )}
                    {viewMode === "video" ? "Xem ảnh tư liệu" : "Xem video"}
                  </button>
                )}
              </div>

              {/* Hàng nút tương tác âm thanh & thuyết minh giọng nói */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    playSoundWithSubtitle(
                      artifact.soundPreset,
                      artifact.soundSubtitle,
                      `${province.name} – ${artifact.name}`
                    )
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-amber-200/20 bg-gradient-to-r from-amber-300 to-amber-400 px-3.5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-950/20 transition hover:brightness-105"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Phát Âm Thanh Tư Liệu</span>
                </button>

                <button
                  onClick={toggleSpeechDocent}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition shadow-lg ${
                    isSpeaking
                      ? "border-emerald-400 bg-emerald-500 text-slate-950 animate-pulse"
                      : "border-emerald-300/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span>Dừng Thuyết Minh</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      <span>🔊 Nghe Thuyết Minh AI</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.045] p-3.5 text-xs text-slate-300">
                <strong className="block font-bold text-emerald-200">
                  Nguồn xác thực di sản
                </strong>
                <p>{artifact.sourceNote}</p>
                {!hasCustomVideo && (
                  <p className="rounded-lg border border-amber-200/10 bg-amber-200/[0.04] p-2 text-amber-100/80">
                    Video hiện tại đang dùng minh họa, bạn có thể thay thế bằng video tư liệu thực tế của hiện vật trong trang Quản trị viên (Admin).
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Detailed Cultural & Historical Info */}
            <div className="space-y-4 md:col-span-5">
              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="inline-flex max-w-full items-center rounded-full border border-amber-200/20 bg-amber-200/[0.08] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
                  <span className="truncate">
                    {province.name} · {province.spaceTitle}
                  </span>
                </span>
                {catGroup && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-slate-300">
                    <ModernCategoryIcon
                      category={catGroup.id}
                      className="h-3.5 w-3.5 text-amber-300"
                    />
                    {catGroup.name}
                  </span>
                )}
              </div>

              <div className="border-b border-white/[0.08] pb-3">
                <span className="font-display text-2xl font-bold tracking-wide text-[#fff8eb] sm:text-3xl">
                  {artifact.name}
                </span>
                <p className="mt-1 text-xs text-slate-400">
                  {artifact.videoTitle || `Tư liệu số hóa về ${artifact.name}`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <section className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <h3 className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
                    Nguồn gốc & cộng đồng
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {artifact.origin}
                  </p>
                </section>
                <section className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <h3 className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
                    Lịch sử & công dụng
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {artifact.historyAndUse}
                  </p>
                </section>
                <section className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <h3 className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
                    Ý nghĩa văn hóa
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {artifact.culturalMeaning}
                  </p>
                </section>
                <section className="rounded-xl border border-amber-200/10 bg-amber-200/[0.035] p-3">
                  <h3 className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
                    Trong lễ hội & đời sống
                  </h3>
                  <p className="text-xs leading-relaxed text-amber-50/85">
                    {artifact.festivalRole}
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal phóng to ảnh tư liệu thật */}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-lg cursor-zoom-out"
        >
          <div className="relative max-w-5xl max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setIsZoomOpen(false)}
              className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={photoUrl}
              alt={artifact.name}
              className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl border border-white/20"
            />
            <div className="mt-3 text-center">
              <span className="font-bold text-white text-base">{artifact.name}</span>
              <span className="text-slate-400 text-xs ml-2">({province.name})</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
