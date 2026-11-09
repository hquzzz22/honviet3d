import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ensureDefaultAdminUser,
  hashPassword,
  signAdminToken,
  verifyAdminRequest,
  verifyPassword,
} from "@/lib/admin-auth";
import { AdminUserModel } from "@/models/HeritageModels";

export async function GET(req: NextRequest) {
  try {
    await ensureDefaultAdminUser();
    const admin = verifyAdminRequest(req);
    if (!admin) {
      return NextResponse.json(
        { ok: false, authenticated: false },
        { status: 401 }
      );
    }
    return NextResponse.json({
      ok: true,
      authenticated: true,
      admin,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi kiểm tra phiên đăng nhập";
    return NextResponse.json(
      { ok: false, authenticated: false, error: message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDefaultAdminUser();
    const body = await req.json();
    const { action } = body;

    if (action === "login") {
      const { username, password } = body;
      if (!username || !password) {
        return NextResponse.json(
          { ok: false, error: "Vui lòng nhập đầy đủ tài khoản và mật khẩu" },
          { status: 400 }
        );
      }

      const userDoc = await AdminUserModel.findOne({
        username: String(username).trim().toLowerCase(),
      });

      if (
        !userDoc ||
        !verifyPassword(String(password), userDoc.salt, userDoc.passwordHash)
      ) {
        return NextResponse.json(
          {
            ok: false,
            error: "Tên đăng nhập hoặc mật khẩu không chính xác!",
          },
          { status: 401 }
        );
      }

      userDoc.lastLoginAt = new Date();
      await userDoc.save();

      const token = signAdminToken({
        username: userDoc.username,
        fullName: userDoc.fullName,
        role: userDoc.role,
      });

      const res = NextResponse.json({
        ok: true,
        admin: {
          username: userDoc.username,
          fullName: userDoc.fullName,
          role: userDoc.role,
        },
      });

      res.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });

      return res;
    }

    if (action === "logout") {
      const res = NextResponse.json({ ok: true });
      res.cookies.delete(ADMIN_COOKIE_NAME);
      return res;
    }

    if (action === "change_password") {
      const sessionAdmin = verifyAdminRequest(req);
      if (!sessionAdmin) {
        return NextResponse.json(
          { ok: false, error: "Phiên đăng nhập không hợp lệ" },
          { status: 401 }
        );
      }

      const { currentPassword, newPassword } = body;
      if (!currentPassword || !newPassword || String(newPassword).length < 6) {
        return NextResponse.json(
          { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự" },
          { status: 400 }
        );
      }

      const userDoc = await AdminUserModel.findOne({
        username: sessionAdmin.username,
      });
      if (
        !userDoc ||
        !verifyPassword(
          String(currentPassword),
          userDoc.salt,
          userDoc.passwordHash
        )
      ) {
        return NextResponse.json(
          { ok: false, error: "Mật khẩu hiện tại không đúng" },
          { status: 400 }
        );
      }

      const { salt, passwordHash } = hashPassword(String(newPassword));
      userDoc.salt = salt;
      userDoc.passwordHash = passwordHash;
      await userDoc.save();

      return NextResponse.json({
        ok: true,
        message: "Đã đổi mật khẩu Quản trị viên thành công trong MongoDB!",
      });
    }

    return NextResponse.json(
      { ok: false, error: "Action không hợp lệ" },
      { status: 400 }
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi xác thực tài khoản Admin";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
