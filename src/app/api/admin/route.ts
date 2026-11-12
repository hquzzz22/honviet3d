import { NextRequest, NextResponse } from "next/server";
import { ensureMongoDBSeeded } from "@/lib/seed-mongodb";
import { verifyAdminRequest } from "@/lib/admin-auth";
import {
  CharacterModel,
  ProvinceModel,
  QuestBundleModel,
  SurveyResponseModel,
  SystemSettingModel,
  UserProgressModel,
  ValueGroupModel,
} from "@/models/HeritageModels";
import { PROVINCES } from "@/data/provinces";
import { withDefaultNodeInteractions } from "@/lib/default-interactions";
import {
  askOpenAIChat,
  invalidateOpenAIConfigCache,
  maskApiKey,
  resolveOpenAIConfig,
} from "@/lib/openai-config";
import { CHARACTERS, SIX_VALUE_GROUPS } from "@/data/characters";
import {
  BADGES,
  BAI_CHOI_ROUNDS,
  QUIZ_QUESTIONS,
  SEQUENCE_CHALLENGES,
  VI_GIAM_ROUNDS,
} from "@/data/quests";

export async function GET(req: NextRequest) {
  try {
    const admin = verifyAdminRequest(req);
    if (!admin) {
      return NextResponse.json(
        { ok: false, unauthorized: true, error: "Chưa đăng nhập tài khoản Quản trị viên" },
        { status: 401 }
      );
    }

    await ensureMongoDBSeeded();

    const [
      provinces,
      characters,
      valueGroups,
      quests,
      surveys,
      userProgress,
      aiResolved,
      musicDoc,
    ] = await Promise.all([
      ProvinceModel.find({}, { _id: 0, __v: 0 }).sort({ order: 1 }).lean(),
      CharacterModel.find({}, { _id: 0, __v: 0 }).lean(),
      ValueGroupModel.find({}, { _id: 0, __v: 0 }).lean(),
      QuestBundleModel.findOne({ bundleKey: "main" }, { _id: 0, __v: 0 }).lean(),
      SurveyResponseModel.find({}, { __v: 0 }).sort({ createdAt: -1 }).lean(),
      UserProgressModel.find({}, { _id: 0, __v: 0 })
        .sort({ updatedAt: -1 })
        .lean(),
      resolveOpenAIConfig(),
      SystemSettingModel.findOne({ key: "music_config" }).lean(),
    ]);

    const savedMusicUrl = (musicDoc?.bgMusicUrl || "").trim();
    const savedMusicMode: "default" | "custom" =
      musicDoc?.bgMusicMode === "custom" ||
      (!musicDoc?.bgMusicMode && Boolean(savedMusicUrl))
        ? "custom"
        : "default";

    return NextResponse.json({
      ok: true,
      admin,
      provinces,
      characters,
      valueGroups,
      quests,
      surveys,
      userProgress,
      aiSettings: {
        configured: Boolean(aiResolved.apiKey),
        source: aiResolved.source,
        maskedKey: maskApiKey(aiResolved.apiKey),
        model: aiResolved.model,
        baseUrl: aiResolved.baseUrl,
      },
      musicSettings: {
        enabled: musicDoc ? musicDoc.bgMusicEnabled !== false : true,
        mode: savedMusicMode,
        url: savedMusicUrl,
        title: (musicDoc?.bgMusicTitle || "").trim(),
        volume:
          typeof musicDoc?.bgMusicVolume === "number" &&
          Number.isFinite(musicDoc.bgMusicVolume)
            ? Math.min(0.9, Math.max(0.05, musicDoc.bgMusicVolume))
            : 0.28,
      },
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải dữ liệu Admin MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = verifyAdminRequest(req);
    if (!admin) {
      return NextResponse.json(
        { ok: false, unauthorized: true, error: "Chưa đăng nhập tài khoản Quản trị viên" },
        { status: 401 }
      );
    }

    await ensureMongoDBSeeded();
    const body = await req.json();
    const { action, payload } = body;

    switch (action) {
      // 1. CẬP NHẬT THÔNG TIN ĐỊA PHƯƠNG
      case "update_province": {
        const { id, updates } = payload;
        const updated = await ProvinceModel.findOneAndUpdate(
          { id },
          {
            $set: {
              name: updates.name,
              order: Number(updates.order) || 1,
              isPilot: Boolean(updates.isPilot),
              subRegion: updates.subRegion,
              filterGroup: updates.filterGroup,
              spaceTitle: updates.spaceTitle,
              communityNote: updates.communityNote,
              architectureType: updates.architectureType,
              coreValues: Array.isArray(updates.coreValues)
                ? updates.coreValues
                : String(updates.coreValues || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
              summary: updates.summary,
              questHint: updates.questHint,
              heroImage: updates.heroImage,
              thumbImage: updates.thumbImage,
              overviewVideoUrl: updates.overviewVideoUrl,
              overviewPosterUrl: updates.overviewPosterUrl,
            },
          },
          { new: true, projection: { _id: 0, __v: 0 } }
        ).lean();

        return NextResponse.json({ ok: true, province: updated });
      }

      // 2. THÊM ĐỊA PHƯƠNG MỚI
      case "create_province": {
        const { province } = payload;
        const exists = await ProvinceModel.findOne({ id: province.id }).lean();
        if (exists) {
          return NextResponse.json(
            { ok: false, error: "Mã ID địa phương đã tồn tại trong MongoDB" },
            { status: 400 }
          );
        }
        const created = await ProvinceModel.create(province);
        return NextResponse.json({ ok: true, province: created });
      }

      // 3. XÓA ĐỊA PHƯƠNG
      case "delete_province": {
        const { id } = payload;
        await ProvinceModel.deleteOne({ id });
        return NextResponse.json({ ok: true });
      }

      // 4. THÊM HIỆN VẬT MỚI VÀO ĐỊA PHƯƠNG
      case "create_artifact": {
        const { provinceId, artifact } = payload;
        const updated = await ProvinceModel.findOneAndUpdate(
          { id: provinceId },
          { $push: { objects: artifact } },
          { new: true, projection: { _id: 0, __v: 0 } }
        ).lean();
        return NextResponse.json({ ok: true, province: updated });
      }

      // 5. CẬP NHẬT HIỆN VẬT TRONG ĐỊA PHƯƠNG
      case "update_artifact": {
        const { provinceId, artifact } = payload;
        const prov = await ProvinceModel.findOne({ id: provinceId });
        if (!prov) {
          return NextResponse.json(
            { ok: false, error: "Không tìm thấy địa phương" },
            { status: 404 }
          );
        }
        const idx = prov.objects.findIndex((o) => o.id === artifact.id);
        if (idx === -1) {
          return NextResponse.json(
            { ok: false, error: "Không tìm thấy hiện vật cần sửa" },
            { status: 404 }
          );
        }
        prov.objects[idx] = artifact;
        prov.markModified("objects");
        await prov.save();

        return NextResponse.json({ ok: true, artifact });
      }

      // 6. XÓA HIỆN VẬT KHỎI ĐỊA PHƯƠNG
      case "delete_artifact": {
        const { provinceId, artifactId } = payload;
        await ProvinceModel.findOneAndUpdate(
          { id: provinceId },
          { $pull: { objects: { id: artifactId } } }
        );
        return NextResponse.json({ ok: true });
      }

      // 7. LƯU / CẬP NHẬT NHÂN VẬT NHẬP VAI
      case "save_character": {
        const { character } = payload;
        const updated = await CharacterModel.findOneAndUpdate(
          { id: character.id },
          { $set: character },
          { upsert: true, new: true, projection: { _id: 0, __v: 0 } }
        ).lean();
        return NextResponse.json({ ok: true, character: updated });
      }

      // 8. XÓA NHÂN VẬT NHẬP VAI
      case "delete_character": {
        const { id } = payload;
        await CharacterModel.deleteOne({ id });
        return NextResponse.json({ ok: true });
      }

      // 9. THÊM / SỬA CÂU HỎI TRẮC NGHIỆM KHKT
      case "save_quiz": {
        const { quiz } = payload;
        const bundle = await QuestBundleModel.findOne({ bundleKey: "main" });
        if (!bundle) {
          return NextResponse.json(
            { ok: false, error: "Không tìm thấy bộ câu hỏi" },
            { status: 404 }
          );
        }
        const list = Array.isArray(bundle.quizBank) ? [...bundle.quizBank] : [];
        const existingIdx = list.findIndex((q) => q.id === quiz.id);
        if (existingIdx >= 0) {
          list[existingIdx] = quiz;
        } else {
          list.push(quiz);
        }
        bundle.quizBank = list;
        bundle.markModified("quizBank");
        await bundle.save();
        return NextResponse.json({ ok: true, quizBank: bundle.quizBank });
      }

      // 10. XÓA CÂU HỎI TRẮC NGHIỆM
      case "delete_quiz": {
        const { id } = payload;
        const bundle = await QuestBundleModel.findOne({ bundleKey: "main" });
        if (bundle && Array.isArray(bundle.quizBank)) {
          bundle.quizBank = bundle.quizBank.filter((q) => q.id !== id);
          bundle.markModified("quizBank");
          await bundle.save();
        }
        return NextResponse.json({ ok: true });
      }

      // 11. XÓA PHIẾU KHẢO SÁT
      case "delete_survey": {
        const { id } = payload;
        await SurveyResponseModel.findByIdAndDelete(id);
        return NextResponse.json({ ok: true });
      }

      // 12. XÓA HỒ SƠ TIẾN TRÌNH NGƯỜI HỌC
      case "delete_progress": {
        const { sessionId } = payload;
        await UserProgressModel.deleteOne({ sessionId });
        return NextResponse.json({ ok: true });
      }

      // 13. KHÔI PHỤC DỮ LIỆU GỐC KHKT (RESET SEED)
      case "reset_seed": {
        await Promise.all([
          ProvinceModel.deleteMany({}),
          CharacterModel.deleteMany({}),
          ValueGroupModel.deleteMany({}),
          QuestBundleModel.deleteMany({}),
        ]);
        await ProvinceModel.insertMany(withDefaultNodeInteractions(PROVINCES));
        await CharacterModel.insertMany(CHARACTERS);
        await ValueGroupModel.insertMany(SIX_VALUE_GROUPS);
        await QuestBundleModel.create({
          bundleKey: "main",
          badges: BADGES,
          quizBank: QUIZ_QUESTIONS,
          baiChoiRounds: BAI_CHOI_ROUNDS,
          viGiamRounds: VI_GIAM_ROUNDS,
          sequenceChallenges: SEQUENCE_CHALLENGES,
        });
        return NextResponse.json({ ok: true });
      }

      // 14. CẬP NHẬT CẤU HÌNH OPENAI CHATGPT CHO CHATBOT
      case "save_ai_settings": {
        const { openaiApiKey, openaiModel, openaiBaseUrl, clearKey } =
          (payload || {}) as {
            openaiApiKey?: string;
            openaiModel?: string;
            openaiBaseUrl?: string;
            clearKey?: boolean;
          };

        const existing = await SystemSettingModel.findOne({
          key: "ai_config",
        }).lean();

        const nextKey = clearKey
          ? ""
          : typeof openaiApiKey === "string" && openaiApiKey.trim().length > 0
            ? openaiApiKey.trim()
            : existing?.openaiApiKey || "";

        const nextModel = (openaiModel || existing?.openaiModel || "gpt-4o-mini").trim();
        const nextBaseUrl = (
          openaiBaseUrl ||
          existing?.openaiBaseUrl ||
          "https://api.openai.com/v1"
        )
          .trim()
          .replace(/\/+$/, "");

        await SystemSettingModel.findOneAndUpdate(
          { key: "ai_config" },
          {
            $set: {
              key: "ai_config",
              openaiApiKey: nextKey,
              openaiModel: nextModel,
              openaiBaseUrl: nextBaseUrl,
            },
          },
          { upsert: true, new: true }
        );

        invalidateOpenAIConfigCache();
        const resolved = await resolveOpenAIConfig();

        return NextResponse.json({
          ok: true,
          aiSettings: {
            configured: Boolean(resolved.apiKey),
            source: resolved.source,
            maskedKey: maskApiKey(resolved.apiKey),
            model: resolved.model,
            baseUrl: resolved.baseUrl,
          },
        });
      }

      // 15. KIỂM TRA KẾT NỐI OPENAI CHATGPT TRỰC TIẾP TRONG ADMIN
      case "test_ai_settings": {
        const { openaiApiKey, openaiModel, openaiBaseUrl } = (payload || {}) as {
          openaiApiKey?: string;
          openaiModel?: string;
          openaiBaseUrl?: string;
        };

        const resolved = await resolveOpenAIConfig();
        const testKey =
          typeof openaiApiKey === "string" && openaiApiKey.trim().length > 0
            ? openaiApiKey.trim()
            : resolved.apiKey;
        const testModel = (openaiModel || resolved.model || "gpt-4o-mini").trim();
        const testBaseUrl = (
          openaiBaseUrl ||
          resolved.baseUrl ||
          "https://api.openai.com/v1"
        ).trim();

        if (!testKey) {
          return NextResponse.json(
            {
              ok: false,
              error:
                "Chưa có khóa OPENAI_API_KEY. Hãy dán khóa sk-... vào ô trên hoặc trong file .env trước khi kiểm tra.",
            },
            { status: 400 }
          );
        }

        const result = await askOpenAIChat({
          apiKey: testKey,
          model: testModel,
          baseUrl: testBaseUrl,
          systemPrompt:
            "Bạn là Hướng dẫn viên Hồn Việt 3D. Hãy trả lời đúng 1 câu tiếng Việt ngắn gọn xác nhận kết nối OpenAI thành công.",
          history: [{ role: "user", content: "Kiểm tra kết nối hệ thống." }],
          maxTokens: 120,
        });

        if (!result.ok) {
          return NextResponse.json(
            { ok: false, error: result.error },
            { status: 400 }
          );
        }

        return NextResponse.json({
          ok: true,
          reply: result.reply,
          model: testModel,
        });
      }

      // 16. CẬP NHẬT CẤU HÌNH NHẠC NỀN TOÀN TRANG (BẬT/TẮT & TẢI NHẠC LẶP LẠI)
      case "save_music_settings": {
        const { enabled, mode, url, title, volume } = (payload || {}) as {
          enabled?: boolean;
          mode?: "default" | "custom";
          url?: string;
          title?: string;
          volume?: number;
        };

        const nextEnabled = enabled !== false;
        const nextUrl = typeof url === "string" ? url.trim() : "";
        const nextTitle = typeof title === "string" ? title.trim() : "";
        const nextMode: "default" | "custom" =
          mode === "custom" && nextUrl.length > 0 ? "custom" : "default";
        const rawVol = Number(volume);
        const nextVolume = Number.isFinite(rawVol)
          ? Math.min(0.9, Math.max(0.05, Number(rawVol.toFixed(2))))
          : 0.28;

        await SystemSettingModel.findOneAndUpdate(
          { key: "music_config" },
          {
            $set: {
              key: "music_config",
              bgMusicEnabled: nextEnabled,
              bgMusicMode: nextMode,
              bgMusicUrl: nextUrl,
              bgMusicTitle: nextTitle,
              bgMusicVolume: nextVolume,
            },
          },
          { upsert: true, new: true }
        );

        return NextResponse.json({
          ok: true,
          musicSettings: {
            enabled: nextEnabled,
            mode: nextMode,
            url: nextUrl,
            title: nextTitle,
            volume: nextVolume,
          },
        });
      }

      default:
        return NextResponse.json(
          { ok: false, error: `Action không hợp lệ: ${action}` },
          { status: 400 }
        );
    }
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi xử lý Admin MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
