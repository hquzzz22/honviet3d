import crypto from "crypto";
import { NextRequest } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { AdminUserModel } from "@/models/HeritageModels";

export const ADMIN_COOKIE_NAME = "HONVIET3D_ADMIN_SESSION";
const SECRET_KEY =
  process.env.ADMIN_JWT_SECRET || "honviet3d-khkt-secret-key-2026-mongodb";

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
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const base64Payload = Buffer.from(JSON.stringify(data)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(base64Payload)
    .digest("base64url");
  return `${base64Payload}.${signature}`;
}

export function verifyAdminToken(token?: string): AdminTokenPayload | null {
  if (!token || !token.includes(".")) return null;
  const [base64Payload, signature] = token.split(".");
  const expectedSig = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(base64Payload)
    .digest("base64url");

  if (signature !== expectedSig) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(base64Payload, "base64url").toString("utf-8")
    ) as AdminTokenPayload;
    if (Date.now() > parsed.exp) return null;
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
  if (count === 0) {
    const { salt, passwordHash } = hashPassword("honviet3d@2026");
    await AdminUserModel.create({
      username: "admin",
      passwordHash,
      salt,
      fullName: "Ban Quản Trị Hồn Việt 3D (KHKT)",
      role: "super_admin",
    });
  }
}
