import { connectMongoDB } from "@/lib/mongodb";
import { SystemSettingModel } from "@/models/HeritageModels";

export interface ResolvedOpenAIConfig {
  apiKey: string;
  model: string;
  baseUrl: string;
  source: "database" | "env" | "none";
}

export interface ChatTurnMessage {
  role: "user" | "assistant";
  content: string;
}

let cachedConfig: { data: ResolvedOpenAIConfig; at: number } | null = null;

export function invalidateOpenAIConfigCache() {
  cachedConfig = null;
}

export function maskApiKey(key?: string): string {
  const clean = (key || "").trim();
  if (!clean) return "";
  if (clean.length <= 10) return "********";
  return `${clean.slice(0, 7)}...${clean.slice(-4)}`;
}

export async function resolveOpenAIConfig(): Promise<ResolvedOpenAIConfig> {
  if (cachedConfig && Date.now() - cachedConfig.at < 30_000) {
    return cachedConfig.data;
  }

  let dbKey = "";
  let dbModel = "";
  let dbBaseUrl = "";

  try {
    await connectMongoDB();
    const doc = await SystemSettingModel.findOne({ key: "ai_config" }).lean();
    if (doc) {
      dbKey = (doc.openaiApiKey || "").trim();
      dbModel = (doc.openaiModel || "").trim();
      dbBaseUrl = (doc.openaiBaseUrl || "").trim();
    }
  } catch {
    // Bỏ qua nếu kết nối DB tạm thời gián đoạn, chuyển xuống biến môi trường
  }

  const envKey = (process.env.OPENAI_API_KEY || "").trim();
  const envModel = (process.env.OPENAI_MODEL || "").trim();
  const envBaseUrl = (process.env.OPENAI_BASE_URL || "").trim();

  const apiKey = dbKey || envKey;
  const model = dbModel || envModel || "gpt-4o-mini";
  const baseUrl = (dbBaseUrl || envBaseUrl || "https://api.openai.com/v1").replace(
    /\/+$/,
    ""
  );
  const source: ResolvedOpenAIConfig["source"] = dbKey
    ? "database"
    : envKey
      ? "env"
      : "none";

  const resolved: ResolvedOpenAIConfig = { apiKey, model, baseUrl, source };
  cachedConfig = { data: resolved, at: Date.now() };
  return resolved;
}

export async function askOpenAIChat(params: {
  apiKey: string;
  model: string;
  baseUrl?: string;
  systemPrompt: string;
  history: ChatTurnMessage[];
  maxTokens?: number;
}): Promise<{ ok: true; reply: string } | { ok: false; error: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  const cleanBase = (params.baseUrl || "https://api.openai.com/v1").replace(
    /\/+$/,
    ""
  );
  const endpoint = `${cleanBase}/chat/completions`;
  const model = (params.model || "gpt-4o-mini").trim();
  const isReasoningModel = /^(o1|o3|o4|gpt-5)/i.test(model);
  const isOfficialOpenAI = cleanBase.includes("api.openai.com");
  const tokenCap = params.maxTokens || 700;

  const payload: Record<string, unknown> = {
    model,
    messages: [
      { role: "system", content: params.systemPrompt },
      ...params.history.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ],
  };

  if (!isReasoningModel) {
    payload.temperature = 0.6;
  }

  if (isOfficialOpenAI || isReasoningModel) {
    payload.max_completion_tokens = tokenCap;
  } else {
    payload.max_tokens = tokenCap;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${params.apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error("[chat/openai] HTTP", res.status, errBody.slice(0, 280));
      if (res.status === 401) {
        return {
          ok: false,
          error: "Khóa OPENAI_API_KEY không hợp lệ hoặc đã bị thu hồi (401).",
        };
      }
      if (res.status === 429) {
        return {
          ok: false,
          error:
            "Tài khoản OpenAI đã hết tín dụng (quota/billing) hoặc vượt giới hạn tốc độ (429).",
        };
      }
      return {
        ok: false,
        error: `OpenAI trả về mã lỗi ${res.status}: ${errBody.slice(0, 140)}`,
      };
    }

    const data = await res.json();
    const rawContent = data?.choices?.[0]?.message?.content;
    const text =
      typeof rawContent === "string"
        ? rawContent.trim()
        : Array.isArray(rawContent)
          ? rawContent
              .map((part: { text?: string }) => part?.text || "")
              .join("")
              .trim()
          : "";

    if (!text) {
      return { ok: false, error: "OpenAI trả về phản hồi rỗng." };
    }

    return { ok: true, reply: text };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[chat/openai] Lỗi kết nối:", msg);
    return { ok: false, error: `Không kết nối được tới OpenAI: ${msg}` };
  } finally {
    clearTimeout(timeout);
  }
}

