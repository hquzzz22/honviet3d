"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function KhamPhaPage() {
  const router = useRouter();

  useEffect(() => {
    // Chuyển hướng người dùng về Trang chủ Không gian Địa phương thực tế
    router.replace("/");
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-300 text-sm">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
        <span>Đang đưa bạn về không gian di sản địa phương...</span>
      </div>
    </div>
  );
}
