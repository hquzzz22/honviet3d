import { NextRequest, NextResponse } from "next/server";
import { ensureMongoDBSeeded } from "@/lib/seed-mongodb";
import {
  CharacterModel,
  ProvinceModel,
  QuestBundleModel,
  SurveyResponseModel,
  SystemSettingModel,
  UserProgressModel,
  ValueGroupModel,
} from "@/models/HeritageModels";
import { ArtifactObject } from "@/types/heritage";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureMongoDBSeeded();

    const [
      provinces,
      characters,
      valueGroups,
      questBundle,
      surveyCount,
      progressCount,
      musicDoc,
    ] = await Promise.all([
      ProvinceModel.find({}, { _id: 0, __v: 0 }).sort({ order: 1 }).lean(),
      CharacterModel.find({}, { _id: 0, __v: 0 }).lean(),
      ValueGroupModel.find({}, { _id: 0, __v: 0 }).lean(),
      QuestBundleModel.findOne({ bundleKey: "main" }, { _id: 0, __v: 0 }).lean(),
      SurveyResponseModel.countDocuments(),
      UserProgressModel.countDocuments(),
      SystemSettingModel.findOne({ key: "music_config" }).lean(),
    ]);

    const artifactCount = provinces.reduce(
      (sum, p) => sum + (p.objects ? p.objects.length : 0),
      0
    );

    const savedUrl = (musicDoc?.bgMusicUrl || "").trim();
    const effectiveMode =
      musicDoc?.bgMusicMode === "custom" || (!musicDoc?.bgMusicMode && savedUrl)
        ? "custom"
        : "default";
    const musicSettings = {
      enabled: musicDoc ? musicDoc.bgMusicEnabled !== false : true,
      mode: effectiveMode,
      url: effectiveMode === "custom" ? savedUrl : "",
      title:
        effectiveMode === "custom" ? (musicDoc?.bgMusicTitle || "").trim() : "",
      volume:
        typeof musicDoc?.bgMusicVolume === "number" &&
        Number.isFinite(musicDoc.bgMusicVolume)
          ? Math.min(0.9, Math.max(0.05, musicDoc.bgMusicVolume))
          : 0.28,
    };

    return NextResponse.json(
      {
        ok: true,
        dbStatus: "connected",
        stats: {
          provinceCount: provinces.length,
          artifactCount,
          surveyCount,
          progressCount,
        },
        musicSettings,
        provinces,
        characters,
        valueGroups,
        quests: questBundle,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi kết nối MongoDB";
    return NextResponse.json(
      { ok: false, dbStatus: "error", error: message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/heritage
 * Cho phép bổ sung thêm Hiện vật mới vào một Địa phương trong MongoDB
 * (Đáp ứng tiêu chí mở rộng kho dữ liệu số Mục I.2 & Mục VII.4)
 */
export async function POST(req: NextRequest) {
  try {
    await ensureMongoDBSeeded();
    const body = await req.json();
    const { provinceId, artifact } = body as {
      provinceId: string;
      artifact: ArtifactObject;
    };

    if (!provinceId || !artifact || !artifact.name) {
      return NextResponse.json(
        { ok: false, error: "Thiếu thông tin tỉnh hoặc tên hiện vật" },
        { status: 400 }
      );
    }

    const updatedProvince = await ProvinceModel.findOneAndUpdate(
      { id: provinceId },
      { $push: { objects: artifact } },
      { new: true, projection: { _id: 0, __v: 0 } }
    ).lean();

    if (!updatedProvince) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy địa phương" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      province: updatedProvince,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi lưu hiện vật vào MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
