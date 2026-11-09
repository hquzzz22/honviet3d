import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { UserProgressModel } from "@/models/HeritageModels";

export async function GET(req: NextRequest) {
  try {
    await connectMongoDB();
    const sessionId =
      req.nextUrl.searchParams.get("sessionId") || "default-student-session";
    if (sessionId.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Mã phiên không hợp lệ" },
        { status: 400 }
      );
    }

    const doc = await UserProgressModel.findOne(
      { sessionId },
      { _id: 0, __v: 0 }
    ).lean();

    return NextResponse.json({
      ok: true,
      progress: doc || null,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi đọc tiến trình từ MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectMongoDB();
    const body = await req.json();
    const {
      sessionId = "default-student-session",
      selectedCharacterId,
      visitedProvinces,
      discoveredArtifacts,
      unlockedBadges,
      score,
    } = body;

    if (
      typeof sessionId !== "string" ||
      sessionId.length < 6 ||
      sessionId.length > 120 ||
      typeof selectedCharacterId !== "string" ||
      selectedCharacterId.length > 100 ||
      !Array.isArray(visitedProvinces) ||
      !Array.isArray(discoveredArtifacts) ||
      !Array.isArray(unlockedBadges) ||
      [visitedProvinces, discoveredArtifacts, unlockedBadges].some(
        (items) =>
          items.length > 2000 ||
          items.some((item) => typeof item !== "string" || item.length > 120)
      ) ||
      typeof score !== "number" ||
      !Number.isFinite(score) ||
      score < 0 ||
      score > 10000000
    ) {
      return NextResponse.json(
        { ok: false, error: "Dữ liệu tiến trình không hợp lệ" },
        { status: 400 }
      );
    }

    const updated = await UserProgressModel.findOneAndUpdate(
      { sessionId },
      {
        $set: {
          selectedCharacterId,
          visitedProvinces,
          discoveredArtifacts,
          unlockedBadges,
          score,
        },
      },
      { upsert: true, new: true, projection: { _id: 0, __v: 0 } }
    ).lean();

    return NextResponse.json({
      ok: true,
      progress: updated,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi lưu tiến trình vào MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
