import type { ProvinceSpace } from "@/types/heritage";
import { resolveArtifactInteraction } from "@/lib/default-interactions";

/**
 * Kiến thức cho chatbot Hướng dẫn viên Di sản.
 * - buildSystemPrompt(): nạp dữ liệu web từ MongoDB cho OpenAI ChatGPT.
 * - answerLocally(): chatbot nội bộ dự phòng (khi chưa điền khóa API hoặc mất mạng).
 */

export const PROJECT_INTRO =
  "Hồn Việt 3D là nền tảng trải nghiệm và tương tác số do Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân, học sinh Trường THPT Kon Tum, xây dựng với mong muốn đưa những giá trị văn hóa truyền thống đến gần hơn với thế hệ trẻ. Dự án mở ra hành trình tìm hiểu lễ hội, phong tục và nét đẹp văn hóa đặc sắc của 11 địa phương miền Trung và Tây Nguyên.";

export function normalizeVi(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function trimText(text: string, max = 420): string {
  if (!text) return "";
  return text.length > max ? `${text.slice(0, max).trim()}…` : text;
}

/* ============================ PROMPT CHO OPENAI CHATGPT ============================ */
export function buildSystemPrompt(provinces: ProvinceSpace[], currentId: string | null): string {
  const current = currentId ? provinces.find((p) => p.id === currentId) : undefined;

  const overview = provinces
    .map((p) => {
      const interactiveLabels = (p.objects || [])
        .map((o) => resolveArtifactInteraction(o))
        .filter(Boolean)
        .map((inter) => inter!.shortLabel)
        .filter(Boolean);
      const interNote =
        interactiveLabels.length > 0
          ? ` | Góc trải nghiệm tương tác: ${interactiveLabels.join(", ")}.`
          : "";
      return `- ${p.order}. ${p.name} (${p.subRegion}): ${p.spaceTitle}. Giá trị trọng tâm: ${p.coreValues.join(", ")}. Hiện vật: ${p.objects
        .map((o) => o.name)
        .join(", ")}.${interNote}`;
    })
    .join("\n");

  const detail = current
    ? `\n\nNGƯỜI DÙNG ĐANG XEM: ${current.name} – ${current.spaceTitle}\nTóm tắt: ${current.summary}\nCộng đồng: ${current.communityNote}\nKiến trúc: ${current.architectureType}\nGợi ý khám phá: ${current.questHint}\nHiện vật chi tiết:\n${current.objects
        .map((o) => {
          const inter = resolveArtifactInteraction(o);
          const interTag = inter
            ? ` | Trải nghiệm trực tiếp: "${inter.shortLabel}" (${inter.actionHint || "chạm để tương tác"})`
            : "";
          return `* ${o.name}: Nguồn gốc: ${trimText(o.origin, 260)} | Lịch sử & công dụng: ${trimText(o.historyAndUse, 260)} | Ý nghĩa: ${trimText(o.culturalMeaning, 260)} | Trong lễ hội: ${trimText(o.festivalRole, 220)} | Nguồn: ${trimText(o.sourceNote, 160)}${interTag}`;
        })
        .join("\n")}`
    : "\n\nNGƯỜI DÙNG ĐANG XEM: Toàn cảnh 11 địa phương miền Trung & Tây Nguyên.";

  return `Bạn là "Hướng dẫn viên Hồn Việt" – trợ lý AI thân thiện của website HỒN VIỆT 3D (https://khamphahonviet.com).
${PROJECT_INTRO}

QUY TẮC:
1. Trả lời bằng tiếng Việt chuẩn mực, giọng ấm áp như hướng dẫn viên bảo tàng, súc tích (khoảng 90–150 từ), dễ hiểu với học sinh và khách tham quan.
2. Ưu tiên dùng DỮ LIỆU WEBSITE bên dưới. Nếu so sánh hoặc mở rộng bằng kiến thức văn hóa phổ thông đã kiểm chứng, hãy trình bày chính xác, thận trọng; tuyệt đối không bịa số liệu, năm tháng hay tên nhân vật.
3. Không tự nhận một nội dung là di sản UNESCO hay di sản quốc gia nếu dữ liệu không nêu rõ.
4. Tôn trọng tín ngưỡng, nghi lễ thiêng và tên gọi tự nhận của các cộng đồng dân tộc (Xơ Đăng, Ba Na, Gia Rai, Ê Đê, K'Ho, Mạ, Churu, Chăm...). Không gộp lẫn phong tục của các dân tộc khác nhau.
5. Khi phù hợp, khéo léo gợi ý người dùng bấm vào "Góc trải nghiệm" hoặc các ghim hiện vật trên màn hình để nghe âm thanh thực tế (gõ chiêng, gảy đàn tranh, đánh trống hội, dâng hương, rút thẻ Bài Chòi...).
6. Chỉ trò chuyện về văn hóa, lịch sử, di sản, địa phương và cách khám phá website. Câu hỏi lạc đề thì nhẹ nhàng mời người dùng quay lại hành trình di sản.
7. Không dùng tiêu đề markdown (#); có thể dùng **in đậm** và gạch đầu dòng "- " khi liệt kê để dễ đọc.
8. Website gồm: Trang chủ không gian 360° (chọn 11 tỉnh, Góc trải nghiệm tương tác theo từng tỉnh & từng Node), Bản đồ hành trình, Bảo tàng hiện vật số, Hoạt động & Trò chơi (trắc nghiệm, Bài Chòi, Ví Giặm, sắp xếp quy trình).

DỮ LIỆU WEBSITE – 11 ĐỊA PHƯƠNG:
${overview}${detail}`;
}

/* ============================ GỢI Ý CÂU HỎI ============================ */
export function suggestedQuestions(province: ProvinceSpace | null): string[] {
  if (!province) {
    return [
      "Giới thiệu dự án Hồn Việt 3D",
      "Có những địa phương nào?",
      "Cồng chiêng Tây Nguyên có gì đặc biệt?",
    ];
  }
  const first = province.objects[0]?.name;
  return [
    `Giới thiệu nhanh về ${province.name}`,
    "Lễ hội tiêu biểu ở đây là gì?",
    first ? `${first} có ý nghĩa gì?` : "Nên khám phá gì trước?",
  ];
}

/* ============================ CHATBOT NỘI BỘ ============================ */
function provinceIntro(p: ProvinceSpace): string {
  const items = p.objects.slice(0, 6).map((o) => `- ${o.name}`).join("\n");
  return `**${p.name} – ${p.spaceTitle}**\n${trimText(p.summary, 380)}\n\nGiá trị trọng tâm: ${p.coreValues.join(", ")}.\n\nMột số hiện vật nên khám phá:\n${items}`;
}

function findProvince(q: string, provinces: ProvinceSpace[]): ProvinceSpace | undefined {
  const aliases: Record<string, string[]> = {
    "thanh-pho-hue": ["hue", "co do", "dai noi", "nha nhac"],
    "da-nang": ["da nang", "bai choi"],
    "khanh-hoa": ["khanh hoa", "ponagar", "thap ba", "nha trang", "cham"],
    "quang-ngai": ["quang ngai", "xo dang", "kon tum", "lua moi"],
    "gia-lai": ["gia lai", "chua ong nui", "ong nui", "linh phong", "nui ba", "le ban", "hang to", "thich ca"],
    "dak-lak": ["dak lak", "dac lac", "e de", "nha dai", "buon ma thuot"],
    "lam-dong": ["lam dong", "k ho", "da lat", "churu"],
    "thanh-hoa": ["thanh hoa", "lam kinh", "lam son", "le loi"],
    "nghe-an": ["nghe an", "xu nghe", "vi giam", "lang sen"],
    "ha-tinh": ["ha tinh", "hong lam"],
    "quang-tri": ["quang tri", "cau ngu", "ca ong"],
  };
  for (const p of provinces) {
    const keys = [normalizeVi(p.name), ...(aliases[p.id] || [])];
    if (keys.some((k) => k && q.includes(k))) return p;
  }
  return undefined;
}

function findArtifact(q: string, provinces: ProvinceSpace[], prefer?: ProvinceSpace) {
  // Từ quá chung chung, không dùng để nhận diện hiện vật
  const generic = new Set([
    "co", "y", "nghia", "gi", "la", "cua", "va", "the", "nao", "ve", "cho", "toi", "biet", "hay",
    "gioi", "thieu", "le", "hoi", "khong", "gian", "tieu", "bieu", "day", "nay", "o", "nhu", "lam", "mot",
    "cac", "nhung", "di", "san", "van", "hoa", "truyen", "thong", "dan", "toc", "dong", "nguoi",
    "dinh", "thuc", "nha", "ban", "kham", "pha", "nen", "truoc", "dac", "biet", "noi", "bat",
  ]);
  const qWords = new Set(q.split(" ").filter((w) => w.length > 1 && !generic.has(w)));
  let best: { score: number; obj: ProvinceSpace["objects"][number]; prov: ProvinceSpace } | null = null;
  for (const prov of provinces) {
    for (const obj of prov.objects) {
      const name = normalizeVi(obj.name.replace(/\(.*?\)/g, ""));
      const keyWords = Array.from(new Set(name.split(" ").filter((w) => w.length > 1 && !generic.has(w))));
      if (keyWords.length === 0) continue;
      const matched = keyWords.filter((w) => qWords.has(w)).length;
      const ratio = matched / keyWords.length;
      let score = 0;
      if (name.length > 4 && q.includes(name)) score = 10;
      // Khớp từ 2 từ đặc trưng trở lên; hoặc 1 từ đặc trưng (≥4 ký tự) với hiện vật của tỉnh đang xem
      else if (matched >= 2) score = matched + ratio * 2;
      else if (
        matched === 1 &&
        (keyWords.length === 1 ||
          (prefer && prov.id === prefer.id && keyWords.some((w) => w.length >= 4 && qWords.has(w))))
      )
        score = 1 + ratio;
      if (score > 0 && prefer && prov.id === prefer.id) score += 0.5;
      if (score > 0 && (!best || score > best.score)) best = { score, obj, prov };
    }
  }
  return best;
}

export function answerLocally(
  question: string,
  provinces: ProvinceSpace[],
  currentId: string | null
): string {
  const q = normalizeVi(question);
  const current = currentId ? provinces.find((p) => p.id === currentId) : undefined;

  if (!q) return "Bạn hãy nhập câu hỏi về di sản, lễ hội hoặc hiện vật nhé!";

  if (/^(xin chao|chao|hello|hi|alo)\b/.test(q) && q.split(" ").length <= 4) {
    return current
      ? `Xin chào! Bạn đang ở **${current.name} – ${current.spaceTitle}**. Bạn muốn tìm hiểu lễ hội, hiện vật hay nét văn hóa nào ở đây?`
      : "Xin chào! Mình là Hướng dẫn viên Hồn Việt. Bạn muốn khám phá địa phương nào trong 11 vùng đất miền Trung & Tây Nguyên?";
  }

  if (/(hon viet|du an|tac gia|ai lam|nhom|website nay|trang web)/.test(q)) {
    return `${PROJECT_INTRO}\n\n**Hồn Việt 3D – Chạm vào di sản, kết nối những giá trị trường tồn!**`;
  }

  if (/(nhung dia phuong|bao nhieu tinh|tinh nao|dia phuong nao|11 dia phuong|danh sach)/.test(q)) {
    return `Hành trình gồm 11 địa phương:\n${provinces
      .map((p) => `- **${p.name}**: ${p.spaceTitle}`)
      .join("\n")}`;
  }

  const artifact = findArtifact(q, provinces, current);
  const mentioned = findProvince(q, provinces);

  if (artifact && (!mentioned || mentioned.id === artifact.prov.id)) {
    const { obj, prov } = artifact;
    return `**${obj.name}** (${prov.name})\n- Nguồn gốc: ${trimText(obj.origin, 240)}\n- Ý nghĩa văn hóa: ${trimText(obj.culturalMeaning, 260)}\n- Trong lễ hội & đời sống: ${trimText(obj.festivalRole, 220)}\n\nBạn có thể mở hiện vật này trong Bảo tàng để xem ảnh và nghe âm thanh nhé!`;
  }

  const target = mentioned || current;

  if (target && /(le hoi|khong gian|tieu bieu|dac sac|noi bat)/.test(q)) {
    const festivalItems = target.objects
      .filter((o) => o.category === "festival" || o.category === "music")
      .slice(0, 4)
      .map((o) => `- **${o.name}**: ${trimText(o.festivalRole, 150)}`)
      .join("\n");
    return `Không gian tiêu biểu của **${target.name}** là **${target.spaceTitle}**.\n${trimText(target.summary, 260)}${festivalItems ? `\n\n${festivalItems}` : ""}`;
  }

  if (target && /(o dau|nam o|vi tri|cong dong|dan toc)/.test(q)) {
    return `**${target.name}** thuộc ${target.subRegion}.\n${trimText(target.communityNote, 400)}`;
  }

  if (target && /(nen kham pha|bat dau|di dau|goi y)/.test(q)) {
    return `Gợi ý khám phá **${target.name}**: ${target.questHint}\n\nHãy chạm vào các ghim hiện vật trên ảnh để mở thông tin, ảnh và âm thanh nhé!`;
  }

  if (target && (mentioned || /(gioi thieu|tong quan|co gi|o day|noi day|vung dat|van hoa)/.test(q))) {
    return provinceIntro(target);
  }

  if (current) {
    return `Mình là hướng dẫn viên di sản nên chỉ trả lời được các câu hỏi về văn hóa, lễ hội và hiện vật. Bạn đang ở **${current.name}** – thử hỏi "Giới thiệu nhanh về ${current.name}" hoặc hỏi về một hiện vật như **${current.objects[0]?.name ?? "cồng chiêng"}** nhé!`;
  }

  return "Mình chưa tìm thấy thông tin phù hợp. Bạn thử hỏi về một địa phương (ví dụ: Gia Lai, Huế, Đà Nẵng) hoặc một hiện vật (cồng chiêng, nhà rông, Bài Chòi...) nhé!";
}

