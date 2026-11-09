import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { SurveyResponseModel } from "@/models/HeritageModels";

export async function GET() {
  try {
    await connectMongoDB();
    const surveys = await SurveyResponseModel.find({}, { __v: 0 })
      .sort({ createdAt: -1 })
      .limit(20)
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
    await connectMongoDB();
    const body = await req.json();
    const {
      interestLevel,
      retentionLevel,
      usabilityLevel,
      participantRole,
      comment,
    } = body;

    const created = await SurveyResponseModel.create({
      interestLevel: interestLevel || "5/5 - Rất hứng thú & sinh động",
      retentionLevel:
        retentionLevel || "Nhớ rõ 6 nhóm di sản & đặc trưng địa phương",
      usabilityLevel: usabilityLevel || "5/5 - Dễ di chuyển trên cả máy tính & ĐT",
      participantRole: participantRole || "Học sinh THPT / THCS",
      comment: comment || "",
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
