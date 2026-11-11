"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  RotateCw,
  ShieldCheck,
  User,
} from "lucide-react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Nếu đã có phiên đăng nhập hợp lệ thì chuyển thẳng vào /admin
  useEffect(() => {
    fetch("/api/admin/auth", { cache: "no-store", credentials: "include" })
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) {
          window.location.href = "/admin";
        }
      })
      .catch(() => {});
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          action: "login",
          username: username.trim(),
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setSuccessMsg("Xác thực thành công! Đang chuyển vào trang Quản trị...");
        setTimeout(() => {
          window.location.href = "/admin";
        }, 250);
      } else {
        setErrorMsg(
          data.error || "Tên đăng nhập hoặc mật khẩu không chính xác!"
        );
        setSubmitting(false);
      }
    } catch {
      setErrorMsg("Không thể kết nối tới máy chủ. Vui lòng thử lại!");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-4 text-slate-100">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-slate-800 bg-slate-900 p-7 shadow-2xl md:p-8">
        {/* Header */}
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/15 text-amber-400 shadow-lg">
            <ShieldCheck className="h-7 w-7 stroke-[2]" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-300">
            Khu vực dành riêng cho Ban Quản Trị
          </span>
          <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
            Đăng Nhập Quản Trị
          </h1>
          <p className="text-xs text-slate-400">
            Hệ thống Quản lý Kho Dữ liệu Di sản Số HỒN VIỆT 3D
          </p>
        </div>

        {/* Thông báo lỗi */}
        {errorMsg && (
          <div className="rounded-xl border border-red-500/50 bg-red-950/80 p-3.5 text-center text-xs font-semibold text-red-300">
            {errorMsg}
          </div>
        )}

        {/* Thông báo thành công */}
        {successMsg && (
          <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-950/80 p-3.5 text-center text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-username" className="block text-xs font-bold text-slate-300">
              Tài khoản Quản trị viên
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-username"
                name="username"
                type="text"
                required
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tên tài khoản..."
                autoComplete="username"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-bold text-slate-300">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị..."
                autoComplete="current-password"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg transition-colors hover:bg-amber-300 disabled:opacity-50"
          >
            {submitting ? (
              <>
                <RotateCw className="h-4 w-4 animate-spin" />
                <span>Đang xác thực...</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>Đăng Nhập Hệ Thống</span>
              </>
            )}
          </button>
        </form>

        <div className="border-t border-slate-800 pt-3 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition-colors hover:text-amber-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Quay về trang trải nghiệm HỒN VIỆT 3D
          </Link>
        </div>
      </div>
    </div>
  );
}
