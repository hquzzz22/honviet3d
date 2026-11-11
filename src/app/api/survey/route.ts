import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { SurveyResponseModel } from "@/models/HeritageModels";

export const dynamic = "force-dynamic";

// Giới hạn rộng rãi (60 phiếu/phút/IP) để cả lớp học dùng chung 1 mạng Wi-Fi trường vẫn gửi cùng lúc mượt mà
const RATE_LIMIT = 60;
const RATE_WINDOW_MS = 60_000;
const ipLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipLog.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    ipLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipLog.set(ip, recent);
  if (ipLog.size > 5000) ipLog.clear();
  return false;
}

export async function GET() {
  try {
    await connectMongoDB();
    const surveys = await SurveyResponseModel.find({}, { __v: 0 })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    const totalCount = await SurveyResponseModel.countDocuments();

    return NextResponse.json({
      ok: true,
      totalCount,
      surveys,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi đọc khảo sát từ MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Hệ thống đang nhận nhiều phản hồi cùng lúc, bạn vui lòng thử lại sau vài giây nhé!",
        },
        { status: 429 }
      );
    }

    await connectMongoDB();
    const body = await req.json();
    const cleanText = (val: unknown, maxLen: number, fallback: string) => {
      if (typeof val !== "string") return fallback;
      const trimmed = val.trim().slice(0, maxLen);
      return trimmed || fallback;
    };

    const created = await SurveyResponseModel.create({
      interestLevel: cleanText(
        body.interestLevel,
        160,
        "5/5 - Rất hứng thú & sinh động"
      ),
      retentionLevel: cleanText(
        body.retentionLevel,
        160,
        "Nhớ rõ 6 nhóm di sản & đặc trưng địa phương"
      ),
      usabilityLevel: cleanText(
        body.usabilityLevel,
        160,
        "5/5 - Dễ di chuyển trên cả máy tính & ĐT"
      ),
      participantRole: cleanText(
        body.participantRole,
        120,
        "Học sinh THPT / THCS"
      ),
      comment:
        typeof body.comment === "string" ? body.comment.trim().slice(0, 600) : "",
    });

    const totalCount = await SurveyResponseModel.countDocuments();

    return NextResponse.json({
      ok: true,
      totalCount,
      survey: created,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi lưu khảo sát vào MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
