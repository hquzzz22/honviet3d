"use client";

import React, { useEffect, useRef, useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { SIX_VALUE_GROUPS } from "@/data/characters";
import { ModernCategoryIcon } from "@/components/visuals/ModernCategoryIcon";
import { getArtifactPhoto } from "@/lib/landmark-images";
import { getHeritageVideoSource } from "@/lib/heritage-video";
import { ambientMusic } from "@/lib/ambient-music";
import { soundSynth } from "@/lib/audio-engine";
import {
  resolveArtifactInteraction,
  resolveInteractionSound,
} from "@/lib/default-interactions";
import { InteractiveArtifactVisual } from "@/components/interactive/InteractiveArtifactPad";
import { Camera, ChevronDown, ChevronUp, Hand, Maximize2, Mic, PlayCircle, Volume2, VolumeX, X } from "lucide-react";

export function ArtifactDetailModal() {
  const { modalArtifact, closeArtifactModal, playSoundWithSubtitle, lowSpecMode } =
    useHeritage();
  const [viewMode, setViewMode] = useState<"video" | "photo">("photo");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isZoomOpen, setIsZoomOpen] = useState<boolean>(false);
  const [showMoreDetails, setShowMoreDetails] = useState<boolean>(false);
  const [interactHits, setInteractHits] = useState<number>(0);
  const [interactLit, setInteractLit] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const switchMediaMode = (nextMode: "video" | "photo") => {
    if (nextMode === "photo" && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setViewMode(nextMode);
  };

  useEffect(() => {
    // Chỉ mở sẵn video khi hiện vật đã có video tư liệu thật; ngược lại hiện ảnh thật
    setViewMode(modalArtifact?.artifact.videoUrl ? "video" : "photo");
    setShowMoreDetails(false);
    setInteractHits(0);
    setInteractLit(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [modalArtifact?.artifact.id, modalArtifact?.artifact.videoUrl]);

  // Hạ nhỏ nhạc nền khi đang xem video hoặc nghe thuyết minh
  const shouldDuck = Boolean(modalArtifact) && (viewMode === "video" || isSpeaking);
  useEffect(() => {
    if (!shouldDuck) return;
    ambientMusic.holdDuck();
    return () => ambientMusic.releaseDuck();
  }, [shouldDuck]);

  // Hủy đọc giọng nói khi unmount modal
  const handleClose = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    soundSynth.stopExternalAudio();
    setIsSpeaking(false);
    setIsZoomOpen(false);
    closeArtifactModal();
  };

  if (!modalArtifact) return null;

  const { artifact, province } = modalArtifact;
  const activeInteraction = resolveArtifactInteraction(artifact);
  const catGroup = SIX_VALUE_GROUPS.find((g) => g.id === artifact.category);
  const photoUrl = getArtifactPhoto(
    artifact.id,
    artifact.visualType,
    province.id,
    artifact.imageUrl
  );
  const videoSource = getHeritageVideoSource(artifact.videoUrl);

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
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-2.5 backdrop-blur-md sm:p-6"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[min(88dvh,900px)] w-full max-w-6xl overflow-y-auto rounded-[22px] border border-amber-200/20 bg-[#11171b] p-3.5 shadow-[0_28px_100px_rgba(0,0,0,0.65)] sm:rounded-[26px] sm:p-6 md:p-7"
        >
          <button
            onClick={handleClose}
            aria-label="Đóng chi tiết hiện vật"
            className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition hover:border-amber-200/30 hover:bg-amber-200/10 hover:text-amber-100 sm:right-5 sm:top-5 sm:h-10 sm:w-10"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Tiêu đề ưu tiên hiển thị ngay trên đầu ở màn hình di động (< md) */}
          <div className="mb-3 pr-11 md:hidden">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex max-w-full items-center rounded-full border border-amber-200/20 bg-amber-200/[0.08] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                <span className="truncate">{province.name}</span>
              </span>
              {catGroup && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-slate-300">
                  <ModernCategoryIcon
                    category={catGroup.id}
                    className="h-3 w-3 text-amber-300"
                  />
                  {catGroup.name}
                </span>
              )}
            </div>
            <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#fff8eb]">
              {artifact.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:gap-7">
            <div className="space-y-3 md:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0b1119] shadow-[0_16px_40px_rgba(0,0,0,0.42)]">
                {/* Thanh chuyển đổi Video / Hình ảnh tách biệt hoàn toàn phía trên — không đè lên khung hình hay thanh tua video */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#101824] px-2.5 py-2 sm:px-3">
                  <div
                    role="tablist"
                    aria-label="Chọn chế độ xem tư liệu"
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-slate-950/80 p-1"
                  >
                    {videoSource && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={viewMode === "video"}
                        onClick={() => switchMediaMode("video")}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-all duration-200 sm:px-3 sm:text-xs ${
                          viewMode === "video"
                            ? "bg-gradient-to-r from-amber-300 to-amber-400 text-slate-950 shadow-sm"
                            : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <PlayCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Video tư liệu</span>
                      </button>
                    )}

                    <button
                      type="button"
                      role="tab"
                      aria-selected={!videoSource || viewMode === "photo"}
                      onClick={() => switchMediaMode("photo")}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-all duration-200 sm:px-3 sm:text-xs ${
                        !videoSource || viewMode === "photo"
                          ? "bg-gradient-to-r from-amber-300 to-amber-400 text-slate-950 shadow-sm"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <Camera className="h-3.5 w-3.5 shrink-0" />
                      <span>Hình ảnh</span>
                    </button>
                  </div>

                  {!videoSource || viewMode === "photo" ? (
                    <button
                      type="button"
                      onClick={() => setIsZoomOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:border-amber-300/50 hover:bg-amber-400/15 hover:text-amber-200 sm:px-3"
                    >
                      <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                      <span>Phóng to</span>
                    </button>
                  ) : (
                    <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-200 sm:inline-flex">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Tư liệu thực tế
                    </span>
                  )}
                </div>

                {/* Khung trình chiếu 16:9 với nền mờ nghệ thuật & hiệu ứng chuyển mượt 300ms */}
                <div className="group relative aspect-video w-full overflow-hidden bg-[#070b10]">
                  {/* Lớp phông nền mờ đồng điệu màu sắc hiện vật để xóa viền đen hai bên video/ảnh dọc */}
                  <img
                    src={photoUrl}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-slate-950/35"
                  />

                  {/* Lớp Video tư liệu (giữ trạng thái tua khi chuyển qua lại với Hình ảnh) */}
                  {videoSource && (
                    <div
                      className={`absolute inset-0 transition-all duration-300 ease-out ${
                        viewMode === "video"
                          ? "z-10 scale-100 opacity-100"
                          : "pointer-events-none z-0 scale-[0.985] opacity-0"
                      }`}
                    >
                      {videoSource.kind === "youtube" ? (
                        viewMode === "video" ? (
                          <iframe
                            src={videoSource.src}
                            title={artifact.videoTitle || `Video về ${artifact.name}`}
                            className="relative z-10 h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        ) : null
                      ) : (
                        <video
                          ref={videoRef}
                          src={videoSource.src}
                          poster={photoUrl}
                          controls
                          preload="metadata"
                          playsInline
                          className="relative z-10 h-full w-full object-contain"
                        >
                          Trình duyệt của bạn không hỗ trợ phát video.
                        </video>
                      )}
                    </div>
                  )}

                  {/* Lớp Hình ảnh hiện vật (chuyển mượt, bấm trực tiếp để phóng to) */}
                  <div
                    onClick={() => {
                      if (!videoSource || viewMode === "photo") {
                        setIsZoomOpen(true);
                      }
                    }}
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
                      !videoSource || viewMode === "photo"
                        ? "z-10 scale-100 cursor-zoom-in opacity-100"
                        : "pointer-events-none z-0 scale-[1.015] opacity-0"
                    }`}
                  >
                    <img
                      src={photoUrl}
                      alt={artifact.name}
                      className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>

              {/* Hàng nút tương tác âm thanh & thuyết minh giọng nói (1 hàng gọn trên cả di động) */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    playSoundWithSubtitle(
                      artifact.audioUrl || artifact.soundPreset,
                      artifact.soundSubtitle,
                      `${province.name} – ${artifact.name}`
                    )
                  }
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-200/20 bg-gradient-to-r from-amber-300 to-amber-400 px-2.5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-950/20 transition hover:brightness-105 sm:gap-2 sm:px-3.5"
                >
                  <Volume2 className="h-4 w-4 shrink-0" />
                  <span className="sm:hidden">Âm thanh</span>
                  <span className="hidden sm:inline">Phát Âm Thanh Tư Liệu</span>
                </button>

                <button
                  onClick={toggleSpeechDocent}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-xs font-bold shadow-lg transition sm:gap-2 sm:px-3.5 ${
                    isSpeaking
                      ? "animate-pulse border-emerald-400 bg-emerald-500 text-slate-950"
                      : "border-emerald-300/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="h-4 w-4 shrink-0" />
                      <span>Dừng đọc</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 shrink-0" />
                      <span className="sm:hidden">Thuyết minh AI</span>
                      <span className="hidden sm:inline">🔊 Nghe Thuyết Minh AI</span>
                    </>
                  )}
                </button>
              </div>

              {/* Khung tương tác trực tiếp ngay trong Node (nếu Node có bật Góc trải nghiệm) */}
              {activeInteraction && (
                <button
                  type="button"
                  onClick={() => {
                    const isLight = activeInteraction.motion === "light";
                    if (isLight && interactLit) return;
                    setInteractHits((n) => n + 1);
                    if (isLight) {
                      setInteractLit(true);
                      setTimeout(() => setInteractLit(false), 20000);
                    }
                    playSoundWithSubtitle(
                      resolveInteractionSound(artifact, activeInteraction),
                      activeInteraction.interactMessage?.trim() ||
                        artifact.soundSubtitle,
                      `${province.name} – ${activeInteraction.shortLabel || artifact.name}`
                    );
                  }}
                  className="group flex w-full items-center gap-3 rounded-2xl border border-amber-300/30 bg-[#172130] p-2.5 text-left transition hover:border-amber-300/70 hover:bg-[#1c283a]"
                >
                  <div className="h-14 w-14 shrink-0 rounded-xl bg-slate-950/70 p-1">
                    <InteractiveArtifactVisual
                      glyph={activeInteraction.glyph}
                      motion={activeInteraction.motion}
                      hitKey={lowSpecMode ? 0 : interactHits}
                      lit={interactLit}
                      customIconUrl={activeInteraction.customIconUrl}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      <Hand className="h-3 w-3" /> Trải nghiệm trực tiếp trên Node
                    </p>
                    <p className="truncate text-xs font-bold text-white sm:text-sm">
                      {activeInteraction.shortLabel || artifact.name}
                    </p>
                    <p className="truncate text-[11px] text-amber-200/85">
                      {activeInteraction.motion === "light" && interactLit
                        ? "Đang thắp sáng…"
                        : activeInteraction.actionHint || "Chạm vào đây để tương tác"}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-amber-400/15 px-2.5 py-1.5 text-[11px] font-bold text-amber-200 group-hover:bg-amber-400 group-hover:text-slate-950">
                    Chạm thử
                  </span>
                </button>
              )}

              <div className="hidden space-y-1.5 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.045] p-3.5 text-xs text-slate-300 md:block">
                <strong className="block font-bold text-emerald-200">
                  Nguồn xác thực di sản
                </strong>
                <p>{artifact.sourceNote}</p>
              </div>
            </div>

            {/* Right Column: Detailed Cultural & Historical Info */}
            <div className="space-y-3 sm:space-y-4 md:col-span-5">
              <div className="hidden flex-wrap items-center gap-2 pr-12 md:flex">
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

              <div className="hidden border-b border-white/[0.08] pb-3 md:block">
                <span className="font-display text-2xl font-bold tracking-wide text-[#fff8eb] sm:text-3xl">
                  {artifact.name}
                </span>
                <p className="mt-1 text-xs text-slate-400">
                  {artifact.videoTitle || `Tư liệu số hóa về ${artifact.name}`}
                </p>
              </div>

              {/* Ý nghĩa văn hóa luôn hiển thị nổi bật đầu tiên trên di động */}
              <section className="rounded-xl border border-amber-200/15 bg-amber-200/[0.04] p-3 sm:hidden">
                <h3 className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
                  Ý nghĩa văn hóa
                </h3>
                <p className="text-xs leading-relaxed text-slate-200">
                  {artifact.culturalMeaning}
                </p>
              </section>

              {/* Nút mở rộng tư liệu chi tiết trên di động (mặc định ẩn cho gọn) */}
              <button
                type="button"
                onClick={() => setShowMoreDetails((prev) => !prev)}
                aria-expanded={showMoreDetails}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-white/[0.08] sm:hidden"
              >
                <span>
                  {showMoreDetails
                    ? "Thu gọn tư liệu chi tiết"
                    : "Xem thêm nguồn gốc, lịch sử & lễ hội"}
                </span>
                {showMoreDetails ? (
                  <ChevronUp className="h-4 w-4 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0" />
                )}
              </button>

              <div
                className={`${
                  showMoreDetails ? "grid" : "hidden"
                } grid-cols-1 gap-2 sm:grid sm:grid-cols-2`}
              >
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
                <section className="hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 sm:block">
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
                <section className="rounded-xl border border-emerald-300/15 bg-emerald-300/[0.045] p-3 text-xs text-slate-300 md:hidden sm:col-span-2">
                  <strong className="mb-1 block font-bold text-emerald-200">
                    Nguồn xác thực di sản
                  </strong>
                  <p>{artifact.sourceNote}</p>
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
          className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-lg"
        >
          <button
            type="button"
            onClick={() => setIsZoomOpen(false)}
            aria-label="Đóng ảnh phóng to"
            className="fixed right-4 top-4 z-[70] rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative flex max-h-[90dvh] max-w-5xl flex-col items-center">
            <img
              src={photoUrl}
              alt={artifact.name}
              className="max-h-[80dvh] w-auto rounded-xl border border-white/20 object-contain shadow-2xl"
            />
            <div className="mt-3 text-center">
              <span className="text-sm font-bold text-white sm:text-base">{artifact.name}</span>
              <span className="ml-2 text-xs text-slate-400">({province.name})</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
