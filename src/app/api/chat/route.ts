import { NextRequest, NextResponse } from "next/server";
import { ensureMongoDBSeeded } from "@/lib/seed-mongodb";
import { ProvinceModel } from "@/models/HeritageModels";
import { PROVINCES } from "@/data/provinces";
import type { ProvinceSpace } from "@/types/heritage";
import { answerLocally, buildSystemPrompt } from "@/lib/chat-knowledge";
import {
  askOpenAIChat,
  type ChatTurnMessage,
  resolveOpenAIConfig,
} from "@/lib/openai-config";

/**
 * POST /api/chat – Chatbot Hướng dẫn viên Di sản Hồn Việt 3D.
 * - Khi có khóa OpenAI (cấu hình trong /admin hoặc OPENAI_API_KEY trong .env) → trả lời bằng OpenAI ChatGPT.
 * - Khi chưa điền khóa hoặc OpenAI tạm thời lỗi → tự động chuyển mượt sang kho tri thức nội bộ.
 */

const MAX_QUESTION_LENGTH = 500;
const MAX_HISTORY = 10;
const RATE_LIMIT = 14; // câu hỏi / phút / IP
const RATE_WINDOW_MS = 60_000;

const rateMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (rateMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_LIMIT) {
    rateMap.set(ip, list);
    return true;
  }
  list.push(now);
  rateMap.set(ip, list);
  if (rateMap.size > 5000) rateMap.clear();
  return false;
}

let cachedProvinces: { data: ProvinceSpace[]; at: number } | null = null;

async function loadProvinces(): Promise<ProvinceSpace[]> {
  if (cachedProvinces && Date.now() - cachedProvinces.at < 30_000) {
    return cachedProvinces.data;
  }
  try {
    await ensureMongoDBSeeded();
    const data = (await ProvinceModel.find({}, { _id: 0, __v: 0 })
      .sort({ order: 1 })
      .lean()) as unknown as ProvinceSpace[];
    if (data.length > 0) {
      cachedProvinces = { data, at: Date.now() };
      return data;
    }
  } catch {
    /* dùng dữ liệu tĩnh dự phòng */
  }
  return PROVINCES;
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
          error: "Bạn hỏi hơi nhanh rồi, hãy đợi một chút rồi hỏi tiếp nhé!",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const provinceId =
      typeof body.provinceId === "string" ? body.provinceId.slice(0, 60) : null;
    const rawMessages: unknown[] = Array.isArray(body.messages)
      ? body.messages
      : [];

    const history: ChatTurnMessage[] = rawMessages
      .filter(
        (m): m is ChatTurnMessage =>
          !!m &&
          typeof m === "object" &&
          ((m as ChatTurnMessage).role === "user" ||
            (m as ChatTurnMessage).role === "assistant") &&
          typeof (m as ChatTurnMessage).content === "string"
      )
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, MAX_QUESTION_LENGTH * 4),
      }))
      .slice(-MAX_HISTORY);

    while (history.length > 0 && history[0].role !== "user") {
      history.shift();
    }

    const last = history[history.length - 1];
    if (!last || last.role !== "user" || !last.content.trim()) {
      return NextResponse.json(
        { ok: false, error: "Bạn chưa nhập câu hỏi." },
        { status: 400 }
      );
    }
    last.content = last.content.slice(0, MAX_QUESTION_LENGTH);

    const [provinces, aiConfig] = await Promise.all([
      loadProvinces(),
      resolveOpenAIConfig(),
    ]);

    if (aiConfig.apiKey) {
      const result = await askOpenAIChat({
        apiKey: aiConfig.apiKey,
        model: aiConfig.model,
        baseUrl: aiConfig.baseUrl,
        systemPrompt: buildSystemPrompt(provinces, provinceId),
        history,
        maxTokens: 700,
      });

      if (result.ok) {
        return NextResponse.json({
          ok: true,
          reply: result.reply,
          source: "openai",
          model: aiConfig.model,
        });
      }
    }

    const reply = answerLocally(last.content, provinces, provinceId);
    return NextResponse.json({ ok: true, reply, source: "local" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Lỗi chatbot";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
