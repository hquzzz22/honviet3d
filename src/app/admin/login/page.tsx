"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  RotateCw,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("honviet3d@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Nếu đã có session hợp lệ thì chuyển thẳng vào /admin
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
          password: password.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setSuccessMsg("✓ Xác thực thành công! Đang chuyển hướng vào Hệ thống Quản trị...");
        setTimeout(() => {
          window.location.href = "/admin";
        }, 300);
      } else {
        setErrorMsg(
          data.error || "Tên đăng nhập hoặc mật khẩu không chính xác!"
        );
        setSubmitting(false);
      }
    } catch (err: unknown) {
      console.error("Login fetch error:", err);
      setErrorMsg("Không thể kết nối tới máy chủ MongoDB. Vui lòng thử lại!");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-7 md:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/40 text-amber-400 flex items-center justify-center mx-auto shadow-lg">
            <ShieldCheck className="w-7 h-7 stroke-[2]" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
            <Database className="w-3 h-3" /> MongoDB Authentication
          </span>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
            Đăng Nhập Quản Trị
          </h1>
          <p className="text-xs text-slate-400">
            Hệ thống Quản lý Kho Dữ liệu Di sản Số HỒN VIỆT 3D
          </p>
        </div>

        {/* Thông báo lỗi */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500/50 text-xs text-red-300 font-semibold text-center">
            {errorMsg}
          </div>
        )}

        {/* Thông báo thành công */}
        {successMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-xs text-emerald-300 font-semibold text-center flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Nút 1-Click Vào Thẳng Admin */}
        <a
          href="/api/admin/quick-login"
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 transition transform active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>🚀 Vào Thẳng Quản Trị (1 Click Không Cần Mật Khẩu)</span>
        </a>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-3 text-[11px] text-slate-500 uppercase tracking-wider">
            hoặc đăng nhập bằng tài khoản
          </span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4" autoComplete="off">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">
              Tài khoản Quản trị viên
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tài khoản (admin)"
                autoComplete="off"
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị..."
                autoComplete="new-password"
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl pl-10 pr-10 py-3 text-sm text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold text-sm shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {submitting ? (
              <>
                <RotateCw className="w-4 h-4 animate-spin" />
                <span>Đang xác thực tài khoản...</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Đăng Nhập Hệ Thống Admin</span>
              </>
            )}
          </button>
        </form>

        {/* Default Account Info Box */}
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400">
              Tài khoản Admin mặc định:
            </span>
            <button
              type="button"
              onClick={() => {
                setUsername("admin");
                setPassword("honviet3d@2026");
                setErrorMsg("");
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 text-[11px] font-bold transition"
            >
              📋 Nạp lại mặc định
            </button>
          </div>
          <div>
            • Tài khoản: <code className="text-white font-bold">admin</code>
          </div>
          <div>
            • Mật khẩu:{" "}
            <code className="text-white font-bold">honviet3d@2026</code>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Quay về trang trải nghiệm HỒN VIỆT 3D
          </Link>
        </div>
      </div>
    </div>
  );
}
