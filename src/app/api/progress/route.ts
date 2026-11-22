import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { UserProgressModel } from "@/models/HeritageModels";
import { QuestAttemptsMap, SolvedQuestMap } from "@/types/heritage";

export const dynamic = "force-dynamic";

function normalizeVietnameseKey(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function hashPin(nameKey: string, pin: string): string {
  return crypto
    .createHash("sha256")
    .update(`honviet3d-pin-v1:${nameKey}:${pin}`)
    .digest("hex");
}

function toPublicId(sessionId: string): string {
  return crypto
    .createHash("sha256")
    .update(`honviet3d-pub-v1:${sessionId}`)
    .digest("hex")
    .slice(0, 12);
}

function sanitizeStringArray(val: unknown, maxLen = 2000): string[] {
  if (!Array.isArray(val)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of val) {
    if (typeof item === "string" && item.length > 0 && item.length <= 120) {
      if (!seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
      if (out.length >= maxLen) break;
    }
  }
  return out;
}

function sanitizeSolvedQuests(raw: unknown): SolvedQuestMap | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Record<string, unknown>;
  return {
    quiz: sanitizeStringArray(obj.quiz, 500),
    baichoi: sanitizeStringArray(obj.baichoi, 200),
    vigiam: sanitizeStringArray(obj.vigiam, 200),
    sequence: sanitizeStringArray(obj.sequence, 200),
    soundguess: sanitizeStringArray(obj.soundguess, 200),
  };
}

function mergeSolvedQuests(
  a?: SolvedQuestMap,
  b?: SolvedQuestMap
): SolvedQuestMap {
  const union = (x?: string[], y?: string[]) =>
    Array.from(new Set([...(x || []), ...(y || [])]));
  return {
    quiz: union(a?.quiz, b?.quiz),
    baichoi: union(a?.baichoi, b?.baichoi),
    vigiam: union(a?.vigiam, b?.vigiam),
    sequence: union(a?.sequence, b?.sequence),
    soundguess: union(a?.soundguess, b?.soundguess),
  };
}

function sanitizeQuestAttempts(raw: unknown): QuestAttemptsMap | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Record<string, unknown>;

  const pickNumMap = (src: unknown): Record<string, number> => {
    if (!src || typeof src !== "object") return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(src as Record<string, unknown>).slice(0, 500)) {
      if (k.length <= 120 && typeof v === "number" && Number.isInteger(v) && v >= 0 && v < 20) {
        out[k] = v;
      }
    }
    return out;
  };

  const pickStrMap = (src: unknown): Record<string, string> => {
    if (!src || typeof src !== "object") return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(src as Record<string, unknown>).slice(0, 300)) {
      if (k.length <= 120 && typeof v === "string" && v.length <= 300) {
        out[k] = v;
      }
    }
    return out;
  };

  const pickSeqMap = (src: unknown): Record<string, number[]> => {
    if (!src || typeof src !== "object") return {};
    const out: Record<string, number[]> = {};
    for (const [k, v] of Object.entries(src as Record<string, unknown>).slice(0, 200)) {
      if (
        k.length <= 120 &&
        Array.isArray(v) &&
        v.length <= 20 &&
        v.every((n) => typeof n === "number" && Number.isInteger(n) && n >= 0 && n < 20)
      ) {
        out[k] = v;
      }
    }
    return out;
  };

  return {
    quiz: pickNumMap(obj.quiz),
    baichoi: pickStrMap(obj.baichoi),
    vigiam: pickNumMap(obj.vigiam),
    sequence: pickSeqMap(obj.sequence),
    soundguess: pickStrMap(obj.soundguess),
  };
}

function mergeQuestAttempts(
  primary?: unknown,
  secondary?: unknown
): QuestAttemptsMap {
  const a = sanitizeQuestAttempts(primary) || {
    quiz: {},
    baichoi: {},
    vigiam: {},
    sequence: {},
    soundguess: {},
  };
  const b = sanitizeQuestAttempts(secondary) || {
    quiz: {},
    baichoi: {},
    vigiam: {},
    sequence: {},
    soundguess: {},
  };
  return {
    quiz: { ...b.quiz, ...a.quiz },
    baichoi: { ...b.baichoi, ...a.baichoi },
    vigiam: { ...b.vigiam, ...a.vigiam },
    sequence: { ...b.sequence, ...a.sequence },
    soundguess: { ...b.soundguess, ...a.soundguess },
  };
}

function mergeUniqueStrings(a?: string[], b?: string[]): string[] {
  return Array.from(new Set([...(a || []), ...(b || [])]));
}

export async function GET(req: NextRequest) {
  try {
    await connectMongoDB();

    // 1. Chế độ lấy Bảng Vàng Xếp Hạng công khai
    if (req.nextUrl.searchParams.get("leaderboard") === "1") {
      const docs = await UserProgressModel.find(
        {
          $or: [
            { learnerName: { $exists: true, $ne: "" } },
            { score: { $gte: 10 } },
          ],
        },
        {
          _id: 0,
          sessionId: 1,
          learnerName: 1,
          learnerUnit: 1,
          score: 1,
          unlockedBadges: 1,
          discoveredArtifacts: 1,
          visitedProvinces: 1,
          updatedAt: 1,
        }
      ).lean();

      const sorted = docs
        .map((d) => {
          const cleanName = (d.learnerName || "").trim();
          return {
            publicId: toPublicId(d.sessionId),
            learnerName: cleanName || "Người học chưa ghi danh",
            learnerUnit: (d.learnerUnit || "").trim(),
            isNamed: Boolean(cleanName),
            score: d.score || 0,
            badgeCount: Array.isArray(d.unlockedBadges)
              ? d.unlockedBadges.length
              : 0,
            artifactCount: Array.isArray(d.discoveredArtifacts)
              ? d.discoveredArtifacts.length
              : 0,
            provinceCount: Array.isArray(d.visitedProvinces)
              ? d.visitedProvinces.length
              : 0,
            updatedAt: d.updatedAt
              ? new Date(d.updatedAt).toISOString()
              : undefined,
          };
        })
        .sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          if (b.badgeCount !== a.badgeCount) return b.badgeCount - a.badgeCount;
          if (b.artifactCount !== a.artifactCount)
            return b.artifactCount - a.artifactCount;
          if (a.isNamed !== b.isNamed) return a.isNamed ? -1 : 1;
          return 0;
        })
        .slice(0, 15);

      return NextResponse.json(
        { ok: true, leaderboard: sorted },
        {
          headers: {
            "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
          },
        }
      );
    }

    // 2. Chế độ lấy tiến trình theo sessionId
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
      { _id: 0, __v: 0, pinHash: 0 }
    ).lean();

    return NextResponse.json({
      ok: true,
      progress: doc
        ? {
            ...doc,
            publicId: toPublicId(doc.sessionId),
          }
        : null,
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
    const action = typeof body.action === "string" ? body.action : "sync";

    // =========================================================================
    // A. ĐĂNG KÝ / CẬP NHẬT HỒ SƠ NHANH (HỌ TÊN + LỚP/ĐƠN VỊ + MÃ PIN 4 SỐ)
    // =========================================================================
    if (action === "save_profile") {
      const sessionId =
        typeof body.sessionId === "string" ? body.sessionId.trim() : "";
      const learnerName =
        typeof body.learnerName === "string"
          ? body.learnerName.trim().replace(/\s+/g, " ")
          : "";
      const learnerUnit =
        typeof body.learnerUnit === "string"
          ? body.learnerUnit.trim().replace(/\s+/g, " ")
          : "";
      const pin = typeof body.pin === "string" ? body.pin.trim() : "";

      if (sessionId.length < 6 || sessionId.length > 120) {
        return NextResponse.json(
          { ok: false, error: "Mã phiên không hợp lệ." },
          { status: 400 }
        );
      }
      if (learnerName.length < 2 || learnerName.length > 60) {
        return NextResponse.json(
          { ok: false, error: "Vui lòng nhập Họ và tên từ 2 đến 60 ký tự." },
          { status: 400 }
        );
      }
      if (learnerUnit.length > 80) {
        return NextResponse.json(
          { ok: false, error: "Tên Lớp / Đơn vị tối đa 80 ký tự." },
          { status: 400 }
        );
      }
      if (!/^\d{4,6}$/.test(pin)) {
        return NextResponse.json(
          { ok: false, error: "Mã PIN phải gồm 4 chữ số (từ 0-9) để dễ nhớ." },
          { status: 400 }
        );
      }

      const nameKey = normalizeVietnameseKey(learnerName);
      if (!nameKey) {
        return NextResponse.json(
          { ok: false, error: "Họ và tên không hợp lệ." },
          { status: 400 }
        );
      }
      const pinHash = hashPin(nameKey, pin);
      const unitKey = normalizeVietnameseKey(learnerUnit);

      const visitedProvinces = sanitizeStringArray(body.visitedProvinces);
      const discoveredArtifacts = sanitizeStringArray(body.discoveredArtifacts);
      const unlockedBadges = sanitizeStringArray(body.unlockedBadges);
      const solvedQuests = sanitizeSolvedQuests(body.solvedQuests);
      const questAttempts = sanitizeQuestAttempts(body.questAttempts);
      const rewardedItems = sanitizeStringArray(body.rewardedItems, 2000);
      const selectedCharacterId =
        typeof body.selectedCharacterId === "string" &&
        body.selectedCharacterId.length <= 100
          ? body.selectedCharacterId
          : "char-taynguyen";
      const score =
        typeof body.score === "number" &&
        Number.isFinite(body.score) &&
        body.score >= 0 &&
        body.score <= 10000000
          ? body.score
          : 0;

      // Kiểm tra xem đã có hồ sơ cùng tên chưa
      const sameNameDocs = await UserProgressModel.find({ nameKey })
        .select("+pinHash")
        .lean();

      const exactPinMatch = sameNameDocs.find(
        (d) => d.sessionId !== sessionId && d.pinHash === pinHash
      );

      // Nếu trùng cả Họ tên + Mã PIN với hồ sơ cũ của chính bạn -> Gộp tiến độ thông minh
      if (exactPinMatch) {
        const mergedVisited = mergeUniqueStrings(
          exactPinMatch.visitedProvinces,
          visitedProvinces
        );
        const mergedDiscovered = mergeUniqueStrings(
          exactPinMatch.discoveredArtifacts,
          discoveredArtifacts
        );
        const mergedBadges = mergeUniqueStrings(
          exactPinMatch.unlockedBadges,
          unlockedBadges
        );
        const mergedSolved = mergeSolvedQuests(
          exactPinMatch.solvedQuests,
          solvedQuests
        );
        const mergedScore = Math.max(exactPinMatch.score || 0, score);

        const updated = await UserProgressModel.findOneAndUpdate(
          { sessionId: exactPinMatch.sessionId },
          {
            $set: {
              learnerName,
              learnerUnit: learnerUnit || exactPinMatch.learnerUnit || "",
              nameKey,
              pinHash,
              selectedCharacterId,
              visitedProvinces: mergedVisited,
              discoveredArtifacts: mergedDiscovered,
              unlockedBadges: mergedBadges,
              solvedQuests: mergedSolved,
              questAttempts: mergeQuestAttempts(
                exactPinMatch.questAttempts,
                questAttempts
              ),
              rewardedItems: mergeUniqueStrings(
                exactPinMatch.rewardedItems,
                rewardedItems
              ),
              score: mergedScore,
            },
          },
          { new: true, projection: { _id: 0, __v: 0, pinHash: 0 } }
        ).lean();

        // Xóa bản ghi khách tạm nếu khác sessionId và chưa định danh
        await UserProgressModel.deleteOne({
          sessionId,
          $or: [{ learnerName: "" }, { learnerName: { $exists: false } }],
        });

        return NextResponse.json({
          ok: true,
          merged: true,
          progress: updated
            ? { ...updated, publicId: toPublicId(updated.sessionId) }
            : null,
        });
      }

      // Nếu trùng cả Họ tên + cùng Lớp/Đơn vị nhưng khác mã PIN (ở phiên khác) -> nhắc đăng nhập hoặc ghi rõ lớp
      const conflictingDoc = sameNameDocs.find((d) => {
        if (d.sessionId === sessionId) return false;
        const existingUnitKey = normalizeVietnameseKey(d.learnerUnit || "");
        return existingUnitKey === unitKey;
      });

      if (conflictingDoc) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Họ tên này đã được đăng ký trước đó. Nếu là hồ sơ của bạn, hãy chuyển sang tab 'Mở lại hồ sơ' và nhập đúng mã PIN; nếu trùng tên với bạn khác, hãy ghi rõ thêm Lớp/Đơn vị nhé!",
          },
          { status: 409 }
        );
      }

      const saved = await UserProgressModel.findOneAndUpdate(
        { sessionId },
        {
          $set: {
            learnerName,
            learnerUnit,
            nameKey,
            pinHash,
            selectedCharacterId,
            visitedProvinces,
            discoveredArtifacts,
            unlockedBadges,
            ...(solvedQuests ? { solvedQuests } : {}),
            ...(questAttempts ? { questAttempts } : {}),
            rewardedItems,
            score,
          },
        },
        { upsert: true, new: true, projection: { _id: 0, __v: 0, pinHash: 0 } }
      ).lean();

      return NextResponse.json({
        ok: true,
        progress: saved
          ? { ...saved, publicId: toPublicId(saved.sessionId) }
          : null,
      });
    }

    // =========================================================================
    // B. MỞ LẠI HỒ SƠ ĐÃ LƯU TRÊN THIẾT BỊ KHÁC (ĐĂNG NHẬP BẰNG TÊN + PIN)
    // =========================================================================
    if (action === "login_profile") {
      const learnerName =
        typeof body.learnerName === "string"
          ? body.learnerName.trim().replace(/\s+/g, " ")
          : "";
      const pin = typeof body.pin === "string" ? body.pin.trim() : "";
      const guestSessionId =
        typeof body.guestSessionId === "string"
          ? body.guestSessionId.trim()
          : "";

      if (learnerName.length < 2 || !/^\d{4,6}$/.test(pin)) {
        return NextResponse.json(
          {
            ok: false,
            error: "Vui lòng nhập đúng Họ tên và Mã PIN (4 chữ số).",
          },
          { status: 400 }
        );
      }

      const nameKey = normalizeVietnameseKey(learnerName);
      const pinHash = hashPin(nameKey, pin);

      const candidates = await UserProgressModel.find({ nameKey })
        .select("+pinHash")
        .sort({ score: -1, updatedAt: -1 })
        .lean();

      if (candidates.length === 0) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Chưa tìm thấy hồ sơ mang tên này. Bạn hãy kiểm tra lại Họ tên hoặc chọn tab 'Lưu Hồ Sơ Mới' nhé!",
          },
          { status: 404 }
        );
      }

      const matched = candidates.find((c) => c.pinHash === pinHash);
      if (!matched) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Mã PIN không chính xác! Vui lòng nhập đúng 4 chữ số PIN bạn đã tạo.",
          },
          { status: 401 }
        );
      }

      // Nếu người dùng vừa làm thử vài câu ở phiên khách chưa đặt tên thì gộp thêm vào hồ sơ chính
      let finalDoc = matched;
      if (guestSessionId && guestSessionId !== matched.sessionId) {
        const guestVisited = sanitizeStringArray(body.visitedProvinces);
        const guestDiscovered = sanitizeStringArray(body.discoveredArtifacts);
        const guestBadges = sanitizeStringArray(body.unlockedBadges);
        const guestSolved = sanitizeSolvedQuests(body.solvedQuests);
        const guestAttempts = sanitizeQuestAttempts(body.questAttempts);
        const guestRewarded = sanitizeStringArray(body.rewardedItems, 2000);
        const guestScore =
          typeof body.score === "number" && Number.isFinite(body.score)
            ? body.score
            : 0;
        const isCurrentAnonymous = Boolean(body.isCurrentAnonymous);

        if (
          isCurrentAnonymous &&
          (guestDiscovered.length > 0 ||
            guestBadges.length > 0 ||
            guestScore > 0)
        ) {
          const updated = await UserProgressModel.findOneAndUpdate(
            { sessionId: matched.sessionId },
            {
              $set: {
                visitedProvinces: mergeUniqueStrings(
                  matched.visitedProvinces,
                  guestVisited
                ),
                discoveredArtifacts: mergeUniqueStrings(
                  matched.discoveredArtifacts,
                  guestDiscovered
                ),
                unlockedBadges: mergeUniqueStrings(
                  matched.unlockedBadges,
                  guestBadges
                ),
                solvedQuests: mergeSolvedQuests(
                  matched.solvedQuests,
                  guestSolved
                ),
                questAttempts: mergeQuestAttempts(
                  matched.questAttempts,
                  guestAttempts
                ),
                rewardedItems: mergeUniqueStrings(
                  matched.rewardedItems,
                  guestRewarded
                ),
                score: Math.max(matched.score || 0, guestScore),
              },
            },
            { new: true }
          ).lean();

          if (updated) finalDoc = updated;

          await UserProgressModel.deleteOne({
            sessionId: guestSessionId,
            $or: [{ learnerName: "" }, { learnerName: { $exists: false } }],
          });
        }
      }

      // Loại bỏ pinHash trước khi trả về client
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { pinHash: _omitPin, _id: _omitId, __v: _omitV, ...safeDoc } =
        finalDoc as unknown as Record<string, unknown>;

      return NextResponse.json({
        ok: true,
        progress: {
          ...safeDoc,
          publicId: toPublicId(matched.sessionId),
        },
      });
    }

    // =========================================================================
    // C. ĐỒNG BỘ TIẾN TRÌNH TỰ ĐỘNG (MẶC ĐỊNH)
    // =========================================================================
    const {
      sessionId = "default-student-session",
      selectedCharacterId,
      visitedProvinces,
      discoveredArtifacts,
      unlockedBadges,
      solvedQuests,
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

    const cleanSolved = sanitizeSolvedQuests(solvedQuests);
    const cleanAttempts = sanitizeQuestAttempts(body.questAttempts);
    const cleanRewarded = Array.isArray(body.rewardedItems)
      ? sanitizeStringArray(body.rewardedItems, 2000)
      : undefined;

    const updated = await UserProgressModel.findOneAndUpdate(
      { sessionId },
      {
        $set: {
          selectedCharacterId,
          visitedProvinces,
          discoveredArtifacts,
          unlockedBadges,
          ...(cleanSolved ? { solvedQuests: cleanSolved } : {}),
          ...(cleanAttempts ? { questAttempts: cleanAttempts } : {}),
          ...(cleanRewarded ? { rewardedItems: cleanRewarded } : {}),
          score,
        },
      },
      { upsert: true, new: true, projection: { _id: 0, __v: 0, pinHash: 0 } }
    ).lean();

    return NextResponse.json({
      ok: true,
      progress: updated
        ? { ...updated, publicId: toPublicId(updated.sessionId) }
        : null,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi lưu tiến trình vào MongoDB";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
