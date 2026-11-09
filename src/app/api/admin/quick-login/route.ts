import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ensureDefaultAdminUser,
  signAdminToken,
} from "@/lib/admin-auth";
import { AdminUserModel } from "@/models/HeritageModels";

export async function GET(req: NextRequest) {
  try {
    await ensureDefaultAdminUser();
    let userDoc = await AdminUserModel.findOne({ username: "admin" });
    if (!userDoc) {
      await ensureDefaultAdminUser();
      userDoc = await AdminUserModel.findOne({ username: "admin" });
    }

    if (userDoc) {
      userDoc.lastLoginAt = new Date();
      await userDoc.save().catch(() => {});
    }

    const token = signAdminToken({
      username: userDoc?.username || "admin",
      fullName: userDoc?.fullName || "Ban Quản Trị Hồn Việt 3D (KHKT)",
      role: userDoc?.role || "super_admin",
    });

    const url = new URL("/admin", req.url);
    const res = NextResponse.redirect(url);
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Quick login error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

