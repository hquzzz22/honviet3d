"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import {
  resolveArtifactInteraction,
  resolveInteractionSound,
} from "@/lib/default-interactions";
import { InteractiveArtifactVisual } from "@/components/interactive/InteractiveArtifactPad";
import type { ArtifactInteraction, ArtifactObject } from "@/types/heritage";
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Hand,
  Sparkles,
} from "lucide-react";

interface RitualCornerProps {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
  hideMobileTrigger?: boolean;
}

interface ActiveExperienceEntry {
  artifact: ArtifactObject;
  interaction: ArtifactInteraction;
}

const PAGE_SIZE = 2;

export function RitualCorner({
  open: controlledOpen,
  onOpenChange,
  hideMobileTrigger = false,
}: RitualCornerProps = {}) {
  const {
    activeProvince,
    playSoundWithSubtitle,
    openArtifactModal,
    lowSpecMode,
  } = useHeritage();
  const [internalOpen, setInternalOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [hits, setHits] = useState<Record<string, number>>({});
  const [litIds, setLitIds] = useState<Record<string, boolean>>({});
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (val: boolean) => {
    if (!isControlled) setInternalOpen(val);
    onOpenChange?.(val);
  };

  useEffect(() => {
    if (!isControlled) {
      setInternalOpen(window.innerWidth >= 1280);
    }
  }, [isControlled]);

  // Gom toàn bộ các Node có bật tương tác của địa phương hiện tại
  const entries = useMemo<ActiveExperienceEntry[]>(() => {
    return (activeProvince.objects || [])
      .map((artifact) => {
        const interaction = resolveArtifactInteraction(artifact);
        return interaction ? { artifact, interaction } : null;
      })
      .filter((x): x is ActiveExperienceEntry => Boolean(x));
  }, [activeProvince]);

  const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));

  // Đổi tỉnh thì quay về trang đầu và tắt hiệu ứng đang cháy
  useEffect(() => {
    setPage(0);
    setHits({});
    setLitIds({});
    Object.values(timersRef.current).forEach(clearTimeout);
    timersRef.current = {};
  }, [activeProvince.id]);

  useEffect(() => {
    if (page >= totalPages) setPage(Math.max(0, totalPages - 1));
  }, [page, totalPages]);

  useEffect(
    () => () => {
      Object.values(timersRef.current).forEach(clearTimeout);
    },
    []
  );

  if (entries.length === 0) return null;

  const visibleEntries = entries.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  const handleInteract = (entry: ActiveExperienceEntry) => {
    const { artifact, interaction } = entry;
    const id = artifact.id;
    const isLight = interaction.motion === "light";

    if (isLight && litIds[id]) return;

    setHits((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));

    const soundTarget = resolveInteractionSound(artifact, interaction);
    const message =
      interaction.interactMessage?.trim() ||
      (isLight ? artifact.soundSubtitle : "");

    playSoundWithSubtitle(
      soundTarget,
      message || "",
      `${activeProvince.name} – ${interaction.shortLabel || artifact.name}`
    );

    if (isLight) {
      setLitIds((prev) => ({ ...prev, [id]: true }));
      if (timersRef.current[id]) clearTimeout(timersRef.current[id]);
      timersRef.current[id] = setTimeout(() => {
        setLitIds((prev) => ({ ...prev, [id]: false }));
      }, 20000);
    }
  };

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-30 bg-black/55 sm:hidden"
        />
      )}

      <div
        className={
          open
            ? "fixed inset-x-3 bottom-[118px] z-40 mx-auto max-w-[330px] sm:inset-x-auto sm:bottom-[146px] sm:left-5 sm:z-30 sm:mx-0 sm:max-w-none xl:bottom-5"
            : `fixed bottom-[74px] left-3 z-30 sm:bottom-[146px] sm:left-5 xl:bottom-5 ${hideMobileTrigger ? "hidden sm:block" : ""
            }`
        }
      >
        {open ? (
          <div className="chat-pop w-full rounded-[22px] border border-amber-300/25 bg-[#0e1520] p-3 text-white shadow-[0_18px_55px_rgba(0,0,0,0.65)] sm:w-[316px]">
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-amber-300">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    Góc trải nghiệm · {activeProvince.name}
                  </span>
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {entries.length} hoạt động tương tác tại địa phương
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {totalPages > 1 && (
                  <div className="flex items-center gap-0.5 rounded-full border border-slate-700 bg-slate-900 px-1 py-0.5 text-[10px] font-semibold text-slate-300">
                    <button
                      type="button"
                      onClick={() =>
                        setPage((p) => (p - 1 + totalPages) % totalPages)
                      }
                      aria-label="Trang trải nghiệm trước"
                      className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-slate-800 hover:text-amber-300"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-0.5 text-amber-200">
                      {page + 1}/{totalPages}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPage((p) => (p + 1) % totalPages)}
                      aria-label="Trang trải nghiệm tiếp"
                      className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-slate-800 hover:text-amber-300"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Thu gọn góc trải nghiệm"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800/90 text-slate-300 hover:border-amber-300/40 hover:text-amber-100"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className={`grid gap-2 ${
                visibleEntries.length > 1 ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {visibleEntries.map((entry) => {
                const { artifact, interaction } = entry;
                const isLight = interaction.motion === "light";
                const isLit = Boolean(litIds[artifact.id]);
                const hitKey = lowSpecMode ? 0 : hits[artifact.id] || 0;
                const label =
                  interaction.shortLabel?.trim() ||
                  artifact.name.replace(/\s*\([^)]*\)\s*/g, "").trim();
                const hint = isLight && isLit
                  ? "Đang thắp sáng…"
                  : interaction.actionHint?.trim() || "Chạm để trải nghiệm";

                return (
                  <div
                    key={artifact.id}
                    className="flex flex-col rounded-2xl border border-slate-700/80 bg-[#151f2e] p-2 transition hover:border-amber-300/45"
                  >
                    <button
                      type="button"
                      onClick={() => handleInteract(entry)}
                      disabled={isLight && isLit}
                      className="group flex flex-1 flex-col items-center text-center disabled:cursor-default"
                      aria-label={`${hint}: ${label}`}
                    >
                      <div
                        className={`${
                          visibleEntries.length > 1
                            ? "h-[74px] w-[74px]"
                            : "h-24 w-24"
                        }`}
                      >
                        <InteractiveArtifactVisual
                          glyph={interaction.glyph}
                          motion={interaction.motion}
                          hitKey={hitKey}
                          lit={isLit}
                          customIconUrl={interaction.customIconUrl}
                        />
                      </div>
                      <span className="mt-0.5 line-clamp-1 text-xs font-bold text-white">
                        {label}
                      </span>
                      <span className="mt-0.5 line-clamp-1 text-[10px] text-amber-200/90">
                        {hint}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openArtifactModal(artifact, activeProvince)}
                      className="mt-1.5 inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-slate-900/70 py-1 text-[10px] font-medium text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200"
                    >
                      <BookOpen className="h-2.5 w-2.5" />
                      <span>Xem tư liệu</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-[#0e1520] px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl transition hover:border-amber-300/75 hover:text-amber-100"
          >
            <Hand className="h-4 w-4 text-amber-300" />
            <span>Góc trải nghiệm</span>
            <span className="rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
              {entries.length}
            </span>
          </button>
        )}
      </div>
    </>
  );
}
