"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { suggestedQuestions } from "@/lib/chat-knowledge";
import { ambientMusic } from "@/lib/ambient-music";
import { Loader2, Send, Square, Volume2, X } from "lucide-react";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

/** Hiển thị **in đậm** và gạch đầu dòng mà không dùng HTML thô (an toàn). */
function RichText({ text }: { text: string }) {
  const renderInline = (line: string, key: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={`${key}-${i}`} className="font-semibold text-amber-100">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={`${key}-${i}`}>{part}</React.Fragment>
      )
    );

  return (
    <div className="space-y-1.5">
      {text.split("\n").map((raw, idx) => {
        const line = raw.trimEnd();
        if (!line.trim()) return <div key={idx} className="h-1" />;
        const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
        if (bullet) {
          return (
            <div key={idx} className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
              <span>{renderInline(bullet[1], `b${idx}`)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInline(line.replace(/^#+\s*/, ""), `p${idx}`)}</p>;
      })}
    </div>
  );
}

/** Biểu tượng hướng dẫn viên: mặt trống đồng thu nhỏ. */
function GuideAvatar({ className = "" }: { className?: string }) {
  return (
    <span className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#f6d586] via-[#e0b252] to-[#a67821] text-[#1a120a] ${className}`}>
      <svg viewBox="0 0 40 40" className="h-[62%] w-[62%]" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M20 9 L22 17 L18 17 Z" fill="currentColor" transform={`rotate(${i * 45} 20 20)`} />
        ))}
        <circle cx="20" cy="20" r="3" fill="currentColor" />
      </svg>
    </span>
  );
}

export function HeritageChatbot() {
  const pathname = usePathname();
  const { activeProvince, isOverviewMode, introOpen, modalArtifact } = useHeritage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const seq = useRef(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isHome = pathname === "/";
  const contextProvince = isHome && !isOverviewMode ? activeProvince : null;
  const suggestions = useMemo(() => suggestedQuestions(contextProvince), [contextProvince]);

  const greeting = contextProvince
    ? `Xin chào! Bạn đang ở **${contextProvince.name} – ${contextProvince.spaceTitle}**. Mình có thể kể cho bạn nghe về lễ hội, hiện vật và nét văn hóa nơi đây. Bạn muốn tìm hiểu gì?`
    : "Xin chào! Mình là **Hướng dẫn viên Hồn Việt**. Mình có thể giới thiệu 11 vùng đất miền Trung & Tây Nguyên, các lễ hội và hiện vật di sản. Bạn muốn bắt đầu từ đâu?";

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open && typeof window !== "undefined" && window.innerWidth >= 640) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    if (speakingId !== null) ambientMusic.releaseDuck();
    setSpeakingId(null);
  };

  // Dừng đọc khi đóng khung chat
  useEffect(() => {
    if (!open) stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (pathname?.startsWith("/admin") || introOpen) return null;

  const speak = (msg: ChatMessage) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingId === msg.id) {
      stopSpeaking();
      return;
    }
    stopSpeaking();
    const plain = msg.content.replace(/\*\*/g, "").replace(/^\s*[-*•]\s+/gm, "");
    const utter = new SpeechSynthesisUtterance(plain);
    utter.lang = "vi-VN";
    utter.rate = 0.95;
    const done = () => {
      setSpeakingId((cur) => {
        if (cur === msg.id) ambientMusic.releaseDuck();
        return cur === msg.id ? null : cur;
      });
    };
    utter.onend = done;
    utter.onerror = done;
    ambientMusic.holdDuck();
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utter);
  };

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || loading) return;
    seq.current += 1;
    const userMsg: ChatMessage = { id: seq.current, role: "user", content: question.slice(0, 500) };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provinceId: contextProvince?.id ?? null,
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      seq.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: seq.current,
          role: "assistant",
          content: data.ok ? data.reply : data.error || "Xin lỗi, mình đang gặp trục trặc. Bạn thử lại sau nhé!",
        },
      ]);
    } catch {
      seq.current += 1;
      setMessages((prev) => [
        ...prev,
        { id: seq.current, role: "assistant", content: "Không kết nối được máy chủ. Bạn kiểm tra mạng rồi thử lại nhé!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const launcherPos = isHome
    ? "bottom-[72px] right-3 sm:bottom-[146px] sm:right-5 xl:bottom-5"
    : "bottom-4 right-3 sm:bottom-5 sm:right-6";

  return (
    <>
      {!open && !modalArtifact && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Mở trò chuyện với Hướng dẫn viên Hồn Việt"
          className={`group fixed z-40 flex items-center gap-2 rounded-full border border-amber-200/40 bg-slate-950/90 p-1 text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:border-amber-200/70 sm:py-1.5 sm:pl-1.5 sm:pr-4 ${launcherPos}`}
        >
          <span className="relative">
            <GuideAvatar className="h-9 w-9 sm:h-11 sm:w-11" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-slate-950 bg-emerald-400 sm:h-3.5 sm:w-3.5" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200">Hỏi hướng dẫn viên</span>
            <span className="block text-xs text-slate-300">Trò chuyện về di sản</span>
          </span>
        </button>
      )}

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[55] bg-black/45 sm:hidden"
          />
          <div
            role="dialog"
            aria-label="Trò chuyện với Hướng dẫn viên Hồn Việt"
            className="chat-pop fixed inset-x-2.5 bottom-2.5 z-[60] flex h-[min(540px,80dvh)] flex-col overflow-hidden rounded-[22px] border border-amber-200/20 bg-[#0f171f]/97 text-white shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[min(600px,calc(100vh-6rem))] sm:w-[390px] sm:rounded-[24px]"
          >
          {/* Đầu khung chat */}
          <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-amber-300/10 to-transparent px-4 py-3">
            <GuideAvatar className="h-10 w-10 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">Hướng dẫn viên Hồn Việt</p>
              <p className="truncate text-[11px] text-emerald-300">
                ● {contextProvince ? `Đang ở ${contextProvince.name}` : "Sẵn sàng hỗ trợ bạn"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng khung trò chuyện"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 hover:text-amber-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Danh sách tin nhắn */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-3.5 py-4 text-[13px] leading-relaxed">
            <div className="flex gap-2">
              <GuideAvatar className="mt-0.5 h-7 w-7 shrink-0" />
              <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-slate-200">
                <RichText text={greeting} />
              </div>
            </div>

            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-amber-300 px-3.5 py-2.5 font-medium text-slate-950">
                    {m.content}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex gap-2">
                  <GuideAvatar className="mt-0.5 h-7 w-7 shrink-0" />
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-slate-200">
                    <RichText text={m.content} />
                    <button
                      type="button"
                      onClick={() => speak(m)}
                      className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-amber-200 hover:border-amber-200/40"
                    >
                      {speakingId === m.id ? <Square className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                      {speakingId === m.id ? "Dừng đọc" : "Nghe đọc"}
                    </button>
                  </div>
                </div>
              )
            )}

            {loading && (
              <div className="flex gap-2">
                <GuideAvatar className="mt-0.5 h-7 w-7 shrink-0" />
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-amber-200" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Gợi ý câu hỏi */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-white/[0.06] px-3 py-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                disabled={loading}
                onClick={() => send(s)}
                className="shrink-0 rounded-full border border-amber-200/25 bg-amber-200/[0.06] px-3 py-1.5 text-[11px] text-amber-100 transition hover:bg-amber-200/15 disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Ô nhập */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-2.5 sm:p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Hỏi về lễ hội, hiện vật, phong tục…"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-base text-white placeholder:text-slate-500 focus:border-amber-300/60 focus:outline-none sm:py-2.5 sm:text-[13px]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gửi câu hỏi"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-slate-950 transition hover:bg-amber-200 disabled:opacity-40"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
          </div>
        </>
      )}
    </>
  );
}
