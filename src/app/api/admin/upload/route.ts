import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { isR2Configured, uploadBufferToR2 } from "@/lib/r2-storage";
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

type MediaFolder = "images" | "audio" | "videos";

const IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const AUDIO_MIMES = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/ogg",
  "audio/mp4",
  "audio/x-m4a",
  "audio/m4a",
  "audio/aac",
  "audio/webm",
]);

const VIDEO_MIMES = new Set(["video/mp4", "video/webm"]);

const EXT_TO_MEDIA: Record<string, { folder: MediaFolder; mime: string }> = {
  ".jpg": { folder: "images", mime: "image/jpeg" },
  ".jpeg": { folder: "images", mime: "image/jpeg" },
  ".png": { folder: "images", mime: "image/png" },
  ".webp": { folder: "images", mime: "image/webp" },
  ".gif": { folder: "images", mime: "image/gif" },
  ".svg": { folder: "images", mime: "image/svg+xml" },
  ".mp3": { folder: "audio", mime: "audio/mpeg" },
  ".wav": { folder: "audio", mime: "audio/wav" },
  ".ogg": { folder: "audio", mime: "audio/ogg" },
  ".m4a": { folder: "audio", mime: "audio/mp4" },
  ".aac": { folder: "audio", mime: "audio/aac" },
  ".mp4": { folder: "videos", mime: "video/mp4" },
  ".webm": { folder: "videos", mime: "video/webm" },
};

function classifyFile(file: File): {
  folder: MediaFolder;
  contentType: string;
  ext: string;
  maxBytes: number;
} | null {
  const rawExt = path.extname(file.name || "").toLowerCase();
  const mime = (file.type || "").toLowerCase();

  if (IMAGE_MIMES.has(mime)) {
    const ext = rawExt || (mime === "image/png" ? ".png" : mime === "image/webp" ? ".webp" : mime === "image/svg+xml" ? ".svg" : ".jpg");
    return { folder: "images", contentType: mime, ext, maxBytes: 15 * 1024 * 1024 };
  }
  if (AUDIO_MIMES.has(mime)) {
    const ext = rawExt || (mime.includes("wav") ? ".wav" : mime.includes("ogg") ? ".ogg" : mime.includes("m4a") || mime.includes("mp4") ? ".m4a" : ".mp3");
    return { folder: "audio", contentType: mime === "audio/mp3" ? "audio/mpeg" : mime, ext, maxBytes: 30 * 1024 * 1024 };
  }
  if (VIDEO_MIMES.has(mime)) {
    const ext = rawExt || (mime === "video/webm" ? ".webm" : ".mp4");
    return { folder: "videos", contentType: mime, ext, maxBytes: 30 * 1024 * 1024 };
  }

  // Dự phòng khi trình duyệt gửi application/octet-stream cho file .mp3/.m4a/.wav
  const fallback = EXT_TO_MEDIA[rawExt];
  if (fallback) {
    const maxBytes =
      fallback.folder === "images"
        ? 15 * 1024 * 1024
        : 30 * 1024 * 1024;
    return {
      folder: fallback.folder,
      contentType: fallback.mime,
      ext: rawExt,
      maxBytes,
    };
  }

  return null;
}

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

    const meta = classifyFile(file);
    if (!meta) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Định dạng chưa hỗ trợ. Vui lòng chọn Ảnh (JPG, PNG, WEBP, SVG), Âm thanh (MP3, WAV, OGG, M4A) hoặc Video (MP4, WEBM).",
        },
        { status: 400 }
      );
    }

    if (file.size > meta.maxBytes) {
      const limitMb = Math.round(meta.maxBytes / (1024 * 1024));
      return NextResponse.json(
        { ok: false, error: `Dung lượng tệp vượt quá giới hạn ${limitMb}MB.` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    let buffer: Buffer = Buffer.from(bytes);
    let finalExt = meta.ext;
    let finalContentType = meta.contentType;

    // Tự động tối ưu & chuyển ảnh tải lên (JPG/PNG/WEBP) sang WebP nhẹ trước khi đẩy lên R2 CDN
    const shouldConvertToWebp =
      meta.folder === "images" &&
      meta.contentType !== "image/svg+xml" &&
      meta.contentType !== "image/gif";

    if (shouldConvertToWebp) {
      buffer = await sharp(buffer)
        .rotate()
        .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toBuffer();
      finalExt = ".webp";
      finalContentType = "image/webp";
    }

    const safeBaseName =
      path
        .basename(file.name, path.extname(file.name))
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/gi, "d")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 36) || "media";

    const fileName = `${safeBaseName}-${Date.now()}${finalExt}`;

    // Ưu tiên đẩy thẳng lên Cloudflare R2 (không ghi vào ổ cứng máy chủ)
    if (isR2Configured()) {
      const r2 = await uploadBufferToR2({
        buffer,
        folder: meta.folder,
        fileName,
        contentType: finalContentType,
      });

      return NextResponse.json({
        ok: true,
        url: r2.url,
        key: r2.key,
        storage: "r2",
        folder: meta.folder,
        fileName,
        size: buffer.byteLength,
        mimeType: finalContentType,
        message: "Đã tối ưu và tải tệp lên Cloudflare R2 thành công!",
      });
    }

    // Dự phòng lưu cục bộ khi chạy máy cá nhân chưa cấu hình R2
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(path.join(uploadsDir, fileName), buffer);

    return NextResponse.json({
      ok: true,
      url: `/uploads/${fileName}`,
      storage: "local",
      folder: meta.folder,
      fileName,
      size: buffer.byteLength,
      mimeType: finalContentType,
      message: "Tải tệp lên thành công!",
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi xử lý tệp tải lên";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
