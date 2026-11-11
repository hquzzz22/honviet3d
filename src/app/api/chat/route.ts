import { NextRequest, NextResponse } from "next/server";
import { ensureMongoDBSeeded } from "@/lib/seed-mongodb";
import { ProvinceModel } from "@/models/HeritageModels";
import { PROVINCES } from "@/data/provinces";
import type { ProvinceSpace } from "@/types/heritage";
import { answerLocally, buildSystemPrompt } from "@/lib/chat-knowledge";

/**
 * POST /api/chat – Chatbot Hướng dẫn viên Di sản.
 * - Có GEMINI_API_KEY trong .env  → trả lời bằng Google Gemini.
 * - Chưa có key / Gemini lỗi      → chatbot nội bộ dựa trên dữ liệu website.
 */

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const MAX_QUESTION_LENGTH = 500;
const MAX_HISTORY = 10;
const RATE_LIMIT = 12; // câu hỏi / phút / IP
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
  if (cachedProvinces && Date.now() - cachedProvinces.at < 60_000) return cachedProvinces.data;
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
    /* dùng dữ liệu tĩnh */
  }
  return PROVINCES;
}

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

async function askGemini(apiKey: string, system: string, history: ChatTurn[]): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
      {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: history.map((t) => ({
            role: t.role === "assistant" ? "model" : "user",
            parts: [{ text: t.content }],
          })),
          generationConfig: { temperature: 0.6, maxOutputTokens: 700 },
        }),
      }
    );
    if (!res.ok) {
      console.error("[chat] Gemini lỗi", res.status, (await res.text()).slice(0, 300));
      return null;
    }
    const data = await res.json();
    const text: string | undefined = data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text || "")
      .join("")
      .trim();
    return text || null;
  } catch (err) {
    console.error("[chat] Không gọi được Gemini:", err instanceof Error ? err.message : err);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Bạn hỏi hơi nhanh rồi, hãy đợi một chút rồi hỏi tiếp nhé!" },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const provinceId = typeof body.provinceId === "string" ? body.provinceId.slice(0, 60) : null;
    const rawMessages: unknown[] = Array.isArray(body.messages) ? body.messages : [];

    const history: ChatTurn[] = rawMessages
      .filter(
        (m): m is ChatTurn =>
          !!m &&
          typeof m === "object" &&
          ((m as ChatTurn).role === "user" || (m as ChatTurn).role === "assistant") &&
          typeof (m as ChatTurn).content === "string"
      )
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_QUESTION_LENGTH * 4) }))
      .slice(-MAX_HISTORY);

    // Gemini yêu cầu lượt đầu là của người dùng
    while (history.length > 0 && history[0].role !== "user") history.shift();

    const last = history[history.length - 1];
    if (!last || last.role !== "user" || !last.content.trim()) {
      return NextResponse.json({ ok: false, error: "Bạn chưa nhập câu hỏi." }, { status: 400 });
    }
    last.content = last.content.slice(0, MAX_QUESTION_LENGTH);

    const provinces = await loadProvinces();
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      const reply = await askGemini(apiKey, buildSystemPrompt(provinces, provinceId), history);
      if (reply) return NextResponse.json({ ok: true, reply, source: "gemini" });
    }

    const reply = answerLocally(last.content, provinces, provinceId);
    return NextResponse.json({ ok: true, reply, source: "local" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Lỗi chatbot";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

