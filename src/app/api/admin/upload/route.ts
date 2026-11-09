import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import fs from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const admin = verifyAdminRequest(req);
    if (!admin) {
      return NextResponse.json(
        { ok: false, error: "Chưa đăng nhập tài khoản Quản trị viên" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy tệp tải lên" },
        { status: 400 }
      );
    }

    // Validate type (chỉ nhận ảnh hoặc video)
    const validMimes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "video/mp4",
      "video/webm",
    ];
    if (!validMimes.includes(file.type)) {
      return NextResponse.json(
        { ok: false, error: "Định dạng tệp không được hỗ trợ. Vui lòng tải file ảnh (JPG, PNG, WEBP, GIF, SVG) hoặc video MP4." },
        { status: 400 }
      );
    }

    // Giới hạn dung lượng 25MB
    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json(
        { ok: false, error: "Dung lượng tệp vượt quá 25MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    // Tạo tên tệp an toàn
    const ext = path.extname(file.name) || (file.type.startsWith("image/") ? ".jpg" : ".mp4");
    const safeBaseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .slice(0, 30);
    const fileName = `${safeBaseName}-${Date.now()}${ext}`;
    const filePath = path.join(uploadsDir, fileName);

    await fs.writeFile(filePath, buffer);

    const publicUrl = `/uploads/${fileName}`;

    return NextResponse.json({
      ok: true,
      url: publicUrl,
      fileName,
      size: file.size,
      mimeType: file.type,
      message: "Tải tệp lên thành công!",
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi xử lý tệp tải lên";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

