"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageSquareHeart, Send, Sparkles, Star, X } from "lucide-react";
import { useHeritage } from "@/context/HeritageContext";

const STORAGE_KEY = "honviet3d_survey_done_v1";

const ROLE_OPTIONS = [
  "Học sinh THPT / THCS",
  "Giáo viên / Chuyên gia văn hóa",
  "Sinh viên / Người yêu di sản",
  "Phụ huynh / Khách tham quan",
];

const INTEREST_OPTIONS = [
  "5/5 - Rất hứng thú & sinh động",
  "4/5 - Hứng thú hơn đọc văn bản thuần túy",
  "3/5 - Bình thường",
];

const RETENTION_OPTIONS = [
  "Nhớ rõ 6 nhóm di sản & đặc trưng địa phương",
  "Nhớ được các hiện vật chính đã tương tác",
  "Cần thêm hình ảnh & âm thanh minh họa",
];

const USABILITY_OPTIONS = [
  "5/5 - Dễ di chuyển trên cả máy tính & ĐT",
  "4/5 - Khá thuận tiện",
  "3/5 - Cần tối ưu thêm thao tác",
];

interface FormProps {
  compact?: boolean;
  onSuccessClose?: () => void;
}

function SurveyFormBody({ compact = false, onSuccessClose }: FormProps) {
  const { refreshFromMongoDB, playSoundWithSubtitle } = useHeritage();

  const [participantRole, setParticipantRole] = useState(ROLE_OPTIONS[0]);
  const [interestLevel, setInterestLevel] = useState(INTEREST_OPTIONS[0]);
  const [retentionLevel, setRetentionLevel] = useState(RETENTION_OPTIONS[0]);
  const [usabilityLevel, setUsabilityLevel] = useState(USABILITY_OPTIONS[0]);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyDoneBefore, setAlreadyDoneBefore] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") {
        setAlreadyDoneBefore(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantRole,
          interestLevel,
          retentionLevel,
          usabilityLevel,
          comment: comment.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Không thể gửi đánh giá lúc này, vui lòng thử lại.");
        return;
      }

      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }

      setSubmitted(true);
      setAlreadyDoneBefore(true);
      setComment("");
      await refreshFromMongoDB();
      playSoundWithSubtitle(
        "imperial-bell",
        "Cảm ơn bạn! Đánh giá trải nghiệm của bạn đã được ghi nhận thành công."
      );
    } catch {
      setErrorMsg("Lỗi kết nối mạng, vui lòng kiểm tra lại đường truyền.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-5 text-center sm:p-6">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/20 text-emerald-300">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h4 className="font-display text-lg font-bold text-emerald-200 sm:text-xl">
          Cảm ơn bạn đã gửi đánh giá trải nghiệm!
        </h4>
        <p className="mx-auto mt-1.5 max-w-lg text-xs leading-relaxed text-slate-300 sm:text-sm">
          Phản hồi của bạn đã được lưu lại để phục vụ thống kê thực nghiệm và giúp nhóm nghiên cứu Trường THPT Kon Tum hoàn thiện Hồn Việt 3D tốt hơn.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Tiếp tục khám phá
            </button>
          )}
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            Gửi thêm phản hồi khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {alreadyDoneBefore && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
          <span>Thiết bị này đã gửi đánh giá trước đó — bạn vẫn có thể gửi thêm góp ý mới nếu muốn.</span>
        </div>
      )}

      {/* 1. Đối tượng tham gia */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-amber-200">
          1. Bạn tham gia trải nghiệm với vai trò nào?
        </label>
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {ROLE_OPTIONS.map((opt) => {
            const active = participantRole === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setParticipantRole(opt)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? "border-amber-400 bg-amber-400/20 text-amber-100 shadow-sm"
                    : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:bg-slate-900"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2, 3, 4: Ba tiêu chí khảo sát KHKT */}
      <div className={`grid grid-cols-1 gap-3 ${compact ? "" : "md:grid-cols-3"}`}>
        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3 space-y-1.5">
          <label className="block text-xs font-bold text-white">
            2. Mức độ hứng thú khi khám phá
          </label>
          <div className="space-y-1.5">
            {INTEREST_OPTIONS.map((opt) => {
              const active = interestLevel === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setInterestLevel(opt)}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                    active
                      ? "border-amber-400 bg-amber-400/15 font-semibold text-amber-200"
                      : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3 space-y-1.5">
          <label className="block text-xs font-bold text-white">
            3. Khả năng ghi nhớ kiến thức di sản
          </label>
          <div className="space-y-1.5">
            {RETENTION_OPTIONS.map((opt) => {
              const active = retentionLevel === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setRetentionLevel(opt)}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                    active
                      ? "border-amber-400 bg-amber-400/15 font-semibold text-amber-200"
                      : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3 space-y-1.5">
          <label className="block text-xs font-bold text-white">
            4. Tính dễ sử dụng trên thiết bị
          </label>
          <div className="space-y-1.5">
            {USABILITY_OPTIONS.map((opt) => {
              const active = usabilityLevel === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setUsabilityLevel(opt)}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                    active
                      ? "border-amber-400 bg-amber-400/15 font-semibold text-amber-200"
                      : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5. Góp ý tự do */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-200">
          5. Cảm nhận hoặc góp ý thêm cho nhóm tác giả (Không bắt buộc)
        </label>
        <textarea
          rows={2}
          maxLength={500}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Ví dụ: Mình rất ấn tượng với không gian Lễ hội Chùa Ông Núi ở Gia Lai và phần gõ chiêng ở Đắk Lắk..."
          className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2 text-xs text-rose-200">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-[11px] text-slate-400">
          Chỉ mất khoảng 15 giây • Không yêu cầu đăng nhập
        </span>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110 disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" />
          <span>{submitting ? "Đang gửi đánh giá..." : "Gửi Đánh Giá Trải Nghiệm"}</span>
        </button>
      </div>
    </form>
  );
}

export function FeedbackSurveyCard() {
  return (
    <section
      id="khao-sat"
      className="scroll-mt-20 rounded-2xl border border-amber-400/35 bg-gradient-to-br from-slate-900/95 via-slate-950 to-slate-900/95 p-5 shadow-2xl sm:rounded-3xl sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5" /> Khảo sát trải nghiệm thực tế
          </span>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            Đánh Giá Trải Nghiệm Không Gian Hồn Việt 3D
          </h3>
          <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            Sau khi tham quan các vùng đất di sản và thử sức với trò chơi văn hóa, mời bạn dành 15 giây đánh giá để giúp nhóm nghiên cứu hoàn thiện sản phẩm.
          </p>
        </div>

        <div className="hidden items-center gap-1 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-amber-300 sm:flex">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
          ))}
        </div>
      </div>

      <SurveyFormBody />
    </section>
  );
}

export function FeedbackSurveyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="chat-pop max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-400/35 bg-slate-950 p-4 text-slate-100 shadow-2xl sm:rounded-3xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Đánh Giá Trải Nghiệm Hồn Việt 3D
              </h3>
              <p className="text-xs text-slate-400">
                Khảo sát nhanh phục vụ đề tài Khoa học Kỹ thuật – THPT Kon Tum
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ đánh giá"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <SurveyFormBody compact onSuccessClose={onClose} />
      </div>
    </div>
  );
}

