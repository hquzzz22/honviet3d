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

// Chống dò mật khẩu (brute-force): tối đa 5 lần sai trong 15 phút trên mỗi địa chỉ IP
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function isHttpsRequest(req: NextRequest): boolean {
  return (
    req.nextUrl.protocol === "https:" ||
    req.headers.get("x-forwarded-proto") === "https"
  );
}

function checkRateLimit(ip: string): { blocked: boolean; retryMinutes: number } {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    if (entry) failedAttempts.delete(ip);
    return { blocked: false, retryMinutes: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    const retryMinutes = Math.max(1, Math.ceil((entry.resetAt - now) / 60000));
    return { blocked: true, retryMinutes };
  }
  return { blocked: false, retryMinutes: 0 };
}

function recordFailure(ip: string) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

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

    // Đối chiếu tài khoản còn tồn tại trong MongoDB
    const exists = await AdminUserModel.exists({ username: admin.username });
    if (!exists) {
      const res = NextResponse.json(
        { ok: false, authenticated: false },
        { status: 401 }
      );
      res.cookies.delete(ADMIN_COOKIE_NAME);
      return res;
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
      const ip = getClientIp(req);
      const limit = checkRateLimit(ip);
      if (limit.blocked) {
        return NextResponse.json(
          {
            ok: false,
            error: `Nhập sai quá nhiều lần. Vui lòng thử lại sau ${limit.retryMinutes} phút.`,
          },
          { status: 429 }
        );
      }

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
        recordFailure(ip);
        return NextResponse.json(
          {
            ok: false,
            error: "Tên đăng nhập hoặc mật khẩu không chính xác!",
          },
          { status: 401 }
        );
      }

      failedAttempts.delete(ip);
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
        sameSite: "strict",
        secure: isHttpsRequest(req),
        path: "/",
        maxAge: 60 * 60 * 24,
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
      if (!currentPassword || !newPassword || String(newPassword).length < 8) {
        return NextResponse.json(
          { ok: false, error: "Mật khẩu mới phải có ít nhất 8 ký tự" },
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

      const freshToken = signAdminToken({
        username: userDoc.username,
        fullName: userDoc.fullName,
        role: userDoc.role,
      });

      const res = NextResponse.json({
        ok: true,
        message: "Đã đổi mật khẩu Quản trị viên thành công!",
      });

      res.cookies.set(ADMIN_COOKIE_NAME, freshToken, {
        httpOnly: true,
        sameSite: "strict",
        secure: isHttpsRequest(req),
        path: "/",
        maxAge: 60 * 60 * 24,
      });

      return res;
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
