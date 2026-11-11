"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { suggestedQuestions } from "@/lib/chat-knowledge";
import { ambientMusic } from "@/lib/ambient-music";
import { Loader2, RotateCcw, Send, Sparkles, Square, Volume2, X } from "lucide-react";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

/** Hiển thị **in đậm**, tiêu đề đầu thẻ và gạch đầu dòng rõ ràng, dễ đọc. */
function RichText({ text }: { text: string }) {
  const renderInline = (line: string, key: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={`${key}-${i}`} className="font-semibold text-amber-200">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={`${key}-${i}`}>{part}</React.Fragment>
      )
    );

  const lines = text.split("\n");

  return (
    <div className="space-y-2">
      {lines.map((raw, idx) => {
        const line = raw.trimEnd();
        if (!line.trim()) return <div key={idx} className="h-0.5" />;

        // Dòng đầu tiên nếu là tiêu đề in đậm (**...**) thì tách thành tiêu đề thẻ rõ nét
        const headingMatch = idx === 0 ? line.trim().match(/^\*\*([^*]+)\*\*(.*)$/) : null;
        if (headingMatch) {
          const rest = headingMatch[2].trim();
          return (
            <div key={idx} className="border-b border-slate-700/80 pb-2 mb-1">
              <p className="text-[14px] font-bold leading-snug text-amber-300">
                {headingMatch[1]}
                {rest ? <span className="font-normal text-slate-300"> {rest}</span> : null}
              </p>
            </div>
          );
        }

        const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
        if (bullet) {
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-0.5">
              <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span className="flex-1 text-slate-100">{renderInline(bullet[1], `b${idx}`)}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="text-slate-100">
            {renderInline(line.replace(/^#+\s*/, ""), `p${idx}`)}
          </p>
        );
      })}
    </div>
  );
}

/** Biểu tượng hướng dẫn viên: mặt trống đồng thu nhỏ. */
function GuideAvatar({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#f6d586] via-[#e0b252] to-[#a67821] text-[#1a120a] shadow-sm ${className}`}
    >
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
    ? `Xin chào! Bạn đang ghé thăm **${contextProvince.name} – ${contextProvince.spaceTitle}**.\nMình có thể giới thiệu lễ hội, hiện vật và nét văn hóa đặc sắc nơi đây. Bạn chọn gợi ý bên dưới hoặc đặt câu hỏi nhé!`
    : "Xin chào! Mình là **Hướng dẫn viên Hồn Việt**.\nMình có thể giới thiệu 11 vùng đất miền Trung & Tây Nguyên, các lễ hội và hiện vật di sản. Bạn muốn bắt đầu từ đâu?";

  // Cuộn thông minh: khi người dùng gửi tin thì cuộn xuống cuối; khi trợ lý trả lời dài thì cuộn tới đầu câu trả lời mới để đọc từ trên xuống
  useEffect(() => {
    const container = listRef.current;
    if (!container || !open) return;
    const last = messages[messages.length - 1];
    if (!last || loading || last.role === "user") {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      return;
    }
    const target = container.querySelector<HTMLElement>(`[data-msg-id="${last.id}"]`);
    if (target) {
      const top = Math.max(0, target.offsetTop - 12);
      container.scrollTo({ top, behavior: "smooth" });
    } else {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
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

  const resetChat = () => {
    stopSpeaking();
    setMessages([]);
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
          className={`group fixed z-40 flex items-center gap-2.5 rounded-full border border-amber-300/45 bg-[#0f1621] p-1 text-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition hover:border-amber-300/80 hover:bg-[#151f2e] sm:py-1.5 sm:pl-1.5 sm:pr-4 ${launcherPos}`}
        >
          <span className="relative">
            <GuideAvatar className="h-9 w-9 sm:h-11 sm:w-11" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#0f1621] bg-emerald-400 sm:h-3.5 sm:w-3.5" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300">Hỏi hướng dẫn viên</span>
            <span className="block text-xs font-medium text-slate-200">Trò chuyện về di sản</span>
          </span>
        </button>
      )}

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[55] bg-black/65 sm:hidden"
          />
          <div
            role="dialog"
            aria-label="Trò chuyện với Hướng dẫn viên Hồn Việt"
            className="chat-pop fixed inset-x-2.5 bottom-2.5 z-[60] flex h-[min(560px,82dvh)] flex-col overflow-hidden rounded-[22px] border border-amber-300/30 bg-[#0d1219] text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)] ring-1 ring-black/60 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[min(600px,calc(100vh-5rem))] sm:w-[400px] sm:rounded-[24px]"
          >
            {/* Đầu khung chat – nền đặc, độ tương phản cao */}
            <div className="flex items-center gap-3 border-b border-slate-800 bg-[#141c27] px-4 py-3">
              <GuideAvatar className="h-10 w-10 shrink-0 ring-2 ring-amber-300/30" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold text-white">Hướng dẫn viên Hồn Việt</p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  <p className="truncate text-xs font-medium text-emerald-300">
                    {contextProvince ? `Đang ở ${contextProvince.name}` : "Sẵn sàng hỗ trợ bạn"}
                  </p>
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={resetChat}
                  title="Làm mới cuộc trò chuyện"
                  aria-label="Làm mới cuộc trò chuyện"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-800/90 text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng khung trò chuyện"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-800/90 text-slate-200 transition hover:border-amber-300/50 hover:bg-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Danh sách tin nhắn – nền tối đặc giúp chữ nổi bật hoàn toàn */}
            <div ref={listRef} className="chat-scroll relative flex-1 space-y-3.5 overflow-y-auto bg-[#0b1017] px-3.5 py-4 text-[13.5px] leading-[1.65]">
              <div className="flex items-start gap-2.5">
                <GuideAvatar className="mt-0.5 h-7 w-7 shrink-0" />
                <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-slate-700/90 bg-[#161f2c] px-3.5 py-3 shadow-sm">
                  <RichText text={greeting} />
                </div>
              </div>

              {messages.map((m) =>
                m.role === "user" ? (
                  <div key={m.id} data-msg-id={m.id} className="flex justify-end">
                    <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-gradient-to-br from-[#f6d586] to-[#e0b252] px-3.5 py-2.5 font-semibold text-[#171108] shadow-sm">
                      {m.content}
                    </div>
                  </div>
                ) : (
                  <div key={m.id} data-msg-id={m.id} className="flex items-start gap-2.5">
                    <GuideAvatar className="mt-0.5 h-7 w-7 shrink-0" />
                    <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-slate-700/90 bg-[#161f2c] px-3.5 py-3 shadow-sm">
                      <RichText text={m.content} />
                      <button
                        type="button"
                        onClick={() => speak(m)}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[11px] font-medium text-amber-200 transition hover:bg-amber-300/20"
                      >
                        {speakingId === m.id ? <Square className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                        {speakingId === m.id ? "Dừng đọc" : "Nghe đọc"}
                      </button>
                    </div>
                  </div>
                )
              )}

              {loading && (
                <div className="flex items-start gap-2.5">
                  <GuideAvatar className="mt-0.5 h-7 w-7 shrink-0" />
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-slate-700/90 bg-[#161f2c] px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-amber-300" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Gợi ý câu hỏi – hiển thị xuống dòng gọn gàng, không bị cắt ngang (tự ẩn trên điện thoại khi đang gõ phím) */}
            <div className={`border-t border-slate-800 bg-[#101722] px-3.5 py-2 ${input.trim() ? "hidden sm:block" : ""}`}>
              {messages.length === 0 && (
                <p className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Sparkles className="h-3 w-3 text-amber-300" /> Gợi ý khám phá nhanh
                </p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={loading}
                    onClick={() => send(s)}
                    className="rounded-lg border border-amber-300/30 bg-[#182231] px-2.5 py-1 text-left text-[11.5px] font-medium text-amber-100 transition hover:border-amber-300/65 hover:bg-amber-300/15 disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Ô nhập */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-slate-800 bg-[#141c27] p-2.5 sm:p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Hỏi về lễ hội, hiện vật, phong tục…"
                className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#0b1017] px-3.5 py-2 text-base text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/30 sm:py-2.5 sm:text-[13px]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Gửi câu hỏi"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-sm transition hover:bg-amber-300 disabled:bg-slate-800 disabled:text-slate-500 disabled:opacity-100"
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
