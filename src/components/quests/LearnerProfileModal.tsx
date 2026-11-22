"use client";

import React, { useEffect, useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import {
  CheckCircle2,
  KeyRound,
  LogIn,
  LogOut,
  ShieldCheck,
  UserCheck,
  UserPlus,
  X,
} from "lucide-react";

interface LearnerProfileModalProps {
  open: boolean;
  initialTab?: "save" | "login";
  onClose: () => void;
  onSuccess?: () => void;
}

export function LearnerProfileModal({
  open,
  initialTab = "save",
  onClose,
  onSuccess,
}: LearnerProfileModalProps) {
  const {
    learnerName,
    learnerUnit,
    saveLearnerProfile,
    loginLearnerProfile,
    logoutLearnerProfile,
    score,
    unlockedBadges,
    discoveredArtifacts,
  } = useHeritage();

  const [tab, setTab] = useState<"save" | "login">(initialTab);
  const [nameInput, setNameInput] = useState("");
  const [unitInput, setUnitInput] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setErrorMsg("");
    setSuccessMsg("");
    if (initialTab === "save") {
      setNameInput(learnerName || "");
      setUnitInput(learnerUnit || "");
    } else {
      setNameInput("");
    }
    setPinInput("");
  }, [open, initialTab, learnerName, learnerUnit]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const cleanName = nameInput.trim();
    const cleanPin = pinInput.trim();

    if (cleanName.length < 2) {
      setErrorMsg("Bạn vui lòng nhập Họ và tên đầy đủ (tối thiểu 2 ký tự).");
      return;
    }
    if (!/^\d{4,6}$/.test(cleanPin)) {
      setErrorMsg("Mã PIN cần gồm 4 chữ số (ví dụ: 1234 hoặc ngày sinh 0509).");
      return;
    }

    setSubmitting(true);
    try {
      if (tab === "save") {
        const res = await saveLearnerProfile({
          learnerName: cleanName,
          learnerUnit: unitInput.trim(),
          pin: cleanPin,
        });
        if (!res.ok) {
          setErrorMsg(res.error || "Không thể lưu hồ sơ.");
        } else {
          setSuccessMsg(
            "Đã lưu hồ sơ thành công! Bạn có thể dùng Họ tên + Mã PIN này trên mọi thiết bị."
          );
          onSuccess?.();
          setTimeout(() => onClose(), 900);
        }
      } else {
        const res = await loginLearnerProfile({
          learnerName: cleanName,
          pin: cleanPin,
        });
        if (!res.ok) {
          setErrorMsg(res.error || "Không tìm thấy hồ sơ hoặc sai mã PIN.");
        } else {
          setSuccessMsg("Đã khôi phục toàn bộ điểm số, huy hiệu và tiến độ học tập!");
          onSuccess?.();
          setTimeout(() => onClose(), 900);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-amber-400/35 bg-[#0f1722] p-5 sm:p-6 text-slate-100 shadow-2xl space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5" /> Hồ sơ học tập đám mây
            </span>
            <h3 className="font-display text-xl font-bold text-white mt-0.5">
              {learnerName ? "Quản Lý Hồ Sơ Người Chơi" : "Ghi Danh & Lưu Tiến Độ"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nếu đã có hồ sơ đang mở -> hiện thông tin tóm tắt & nút đổi người chơi */}
        {learnerName && (
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 flex items-center justify-between gap-3 text-xs">
            <div className="min-w-0">
              <div className="font-bold text-emerald-200 truncate flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 shrink-0 text-emerald-300" />
                <span className="truncate">{learnerName}</span>
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5 truncate">
                {learnerUnit ? `${learnerUnit} • ` : ""}
                {score} điểm • {unlockedBadges.length} huy hiệu •{" "}
                {discoveredArtifacts.length} hiện vật
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logoutLearnerProfile();
                onSuccess?.();
                onClose();
              }}
              className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-slate-900/90 hover:bg-rose-500/20 border border-white/15 hover:border-rose-400/40 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:text-rose-200 transition"
              title="Tạo phiên trắng cho người chơi tiếp theo trên máy này"
            >
              <LogOut className="w-3.5 h-3.5" /> Đổi người
            </button>
          </div>
        )}

        {/* Chuyển Tab: Lưu mới / Mở lại hồ sơ cũ */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => {
              setTab("save");
              setErrorMsg("");
              setNameInput(learnerName || "");
              setUnitInput(learnerUnit || "");
            }}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold transition ${
              tab === "save"
                ? "bg-amber-400 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{learnerName ? "Cập nhật hồ sơ" : "Tạo / Lưu hồ sơ"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setErrorMsg("");
              setNameInput("");
              setPinInput("");
            }}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold transition ${
              tab === "login"
                ? "bg-emerald-400 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Mở lại hồ sơ đã có</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {tab === "save" ? (
            <p className="text-slate-300 leading-relaxed">
              Lưu lại toàn bộ điểm số (<strong>{score} điểm</strong>) và huy hiệu hiện tại dưới tên của bạn để xuất hiện trên <strong>Bảng Vàng</strong> và mở lại trên mọi thiết bị.
            </p>
          ) : (
            <p className="text-slate-300 leading-relaxed">
              Nhập lại <strong>Họ và tên</strong> cùng <strong>Mã PIN 4 số</strong> bạn đã tạo trước đó để tải toàn bộ điểm, huy hiệu và câu đã giải về thiết bị này.
            </p>
          )}

          <div>
            <label className="block font-bold text-slate-200 mb-1">
              Họ và tên người chơi <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={60}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Ví dụ: Nguyễn Minh Anh"
              className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 outline-none px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          {tab === "save" && (
            <div>
              <label className="block font-bold text-slate-200 mb-1">
                Lớp / Trường / Đơn vị <span className="text-slate-500 font-normal">(Tùy chọn)</span>
              </label>
              <input
                type="text"
                maxLength={80}
                value={unitInput}
                onChange={(e) => setUnitInput(e.target.value)}
                placeholder="Ví dụ: Lớp 11A1 – THPT Kon Tum"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-200 mb-1 flex items-center justify-between">
              <span>
                Mã PIN bảo vệ (4 chữ số) <span className="text-rose-400">*</span>
              </span>
              <span className="text-[11px] font-normal text-amber-300 flex items-center gap-1">
                <KeyRound className="w-3 h-3" /> Dùng để mở trên máy khác
              </span>
            </label>
            <input
              type="password"
              inputMode="numeric"
              pattern="\d{4,6}"
              maxLength={6}
              required
              value={pinInput}
              onChange={(e) =>
                setPinInput(e.target.value.replace(/\D+/g, "").slice(0, 6))
              }
              placeholder="Nhập 4 chữ số dễ nhớ (VD: 1234)"
              className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 outline-none px-3.5 py-2.5 text-sm tracking-[0.25em] font-mono text-white"
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-3 py-2.5 text-rose-200 leading-relaxed">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2.5 text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-300" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold transition"
            >
              Đóng
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`px-5 py-2.5 rounded-xl font-bold text-slate-950 transition disabled:opacity-50 ${
                tab === "save"
                  ? "bg-amber-400 hover:bg-amber-300"
                  : "bg-emerald-400 hover:bg-emerald-300"
              }`}
            >
              {submitting
                ? "Đang xử lý..."
                : tab === "save"
                ? "Lưu Hồ Sơ & Ghi Danh"
                : "Khôi Phục Hồ Sơ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

