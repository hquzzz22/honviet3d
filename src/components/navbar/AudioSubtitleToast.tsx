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
      className="pointer-events-none fixed bottom-24 left-1/2 z-50 flex max-w-[min(92vw,680px)] -translate-x-1/2 items-center gap-3 rounded-2xl border border-dongson/50 bg-lacquer-900/95 px-4 py-3 shadow-2xl backdrop-blur-md animate-fade-in sm:bottom-28 sm:rounded-full sm:px-5 sm:py-2.5"
    >
      <Volume2 className="w-4 h-4 text-dongson-light shrink-0 animate-pulse" />
      <span className="text-xs md:text-sm text-stone-100 font-medium">
        {subtitle.text}
      </span>
      <span className="hidden sm:inline-block text-[11px] text-dongson pl-3 border-l border-stone-700 whitespace-nowrap">
        {subtitle.source}
      </span>
    </div>
  );
}
