"use client";

import React from "react";
import { useHeritage } from "@/context/HeritageContext";
import { Volume2 } from "lucide-react";

export function AudioSubtitleToast() {
  const { subtitle } = useHeritage();

  if (!subtitle.visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 top-16 z-50 flex w-[min(92vw,680px)] -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-dongson/50 bg-lacquer-900/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md animate-fade-in sm:bottom-28 sm:top-auto sm:w-auto sm:max-w-[min(92vw,680px)] sm:gap-3 sm:rounded-full sm:px-5 sm:py-2.5"
    >
      <Volume2 className="h-4 w-4 shrink-0 animate-pulse text-dongson-light" />
      <span className="line-clamp-2 text-xs font-medium text-stone-100 sm:line-clamp-none md:text-sm">
        {subtitle.text}
      </span>
      <span className="hidden whitespace-nowrap border-l border-stone-700 pl-3 text-[11px] text-dongson sm:inline-block">
        {subtitle.source}
      </span>
    </div>
  );
}
