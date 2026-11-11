import crypto from "crypto";
import { NextRequest } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { AdminUserModel } from "@/models/HeritageModels";

export const ADMIN_COOKIE_NAME = "HONVIET3D_ADMIN_SESSION";

// Khóa ký phiên: bắt buộc lấy từ biến môi trường trên máy chủ; nếu thiếu thì sinh khóa ngẫu nhiên theo tiến trình (không dùng chuỗi tĩnh công khai)
const FALLBACK_RUNTIME_SECRET = crypto.randomBytes(32).toString("hex");
function getSecretKey(): string {
  return process.env.ADMIN_JWT_SECRET || FALLBACK_RUNTIME_SECRET;
}

export function hashPassword(password: string, salt?: string) {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .scryptSync(password, actualSalt, 64)
    .toString("hex");
  return { salt: actualSalt, passwordHash: hash };
}

export function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string
): boolean {
  const { passwordHash } = hashPassword(password, salt);
  const a = Buffer.from(passwordHash, "hex");
  const b = Buffer.from(expectedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface AdminTokenPayload {
  username: string;
  fullName: string;
  role: string;
  exp: number;
}

export function signAdminToken(payload: Omit<AdminTokenPayload, "exp">): string {
  const data: AdminTokenPayload = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24, // 24 giờ
  };
  const base64Payload = Buffer.from(JSON.stringify(data)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSecretKey())
    .update(base64Payload)
    .digest("base64url");
  return `${base64Payload}.${signature}`;
}

export function verifyAdminToken(token?: string): AdminTokenPayload | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [base64Payload, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSecretKey())
    .update(base64Payload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature, "utf-8");
  const expBuf = Buffer.from(expectedSig, "utf-8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(base64Payload, "base64url").toString("utf-8")
    ) as AdminTokenPayload;
    if (!parsed?.username || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function verifyAdminRequest(req: NextRequest): AdminTokenPayload | null {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export async function ensureDefaultAdminUser() {
  await connectMongoDB();
  const count = await AdminUserModel.countDocuments();
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD;
  if (count === 0 && initialPassword && initialPassword.length >= 8) {
    const username = (process.env.ADMIN_USERNAME || "quantri_honviet").trim().toLowerCase();
    const { salt, passwordHash } = hashPassword(initialPassword);
    await AdminUserModel.create({
      username,
      passwordHash,
      salt,
      fullName: "Ban Quản Trị Hồn Việt 3D",
      role: "super_admin",
    });
  }
}
