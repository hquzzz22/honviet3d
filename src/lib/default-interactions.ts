import type {
  ArtifactInteraction,
  ArtifactObject,
  InteractionGlyph,
  InteractionMotion,
  ProvinceSpace,
} from "@/types/heritage";

export const INTERACTION_GLYPH_OPTIONS: {
  value: InteractionGlyph;
  label: string;
  defaultMotion: InteractionMotion;
  defaultHint: string;
}[] = [
  { value: "gong", label: "Cồng chiêng (giá gỗ)", defaultMotion: "strike", defaultHint: "Chạm để gõ chiêng" },
  { value: "drum", label: "Trống hội / Trống chầu", defaultMotion: "strike", defaultHint: "Chạm để đánh trống" },
  { value: "incense", label: "Bát hương tưởng niệm", defaultMotion: "light", defaultHint: "Chạm để dâng hương" },
  { value: "zither", label: "Đàn Tranh / Đàn dây", defaultMotion: "pluck", defaultHint: "Chạm để gảy đàn" },
  { value: "bell", label: "Chuông đồng / Biên chung", defaultMotion: "strike", defaultHint: "Chạm để thỉnh chuông" },
  { value: "lantern", label: "Đèn hoa đăng", defaultMotion: "light", defaultHint: "Chạm để thắp hoa đăng" },
  { value: "bonfire", label: "Lửa hội / Đêm xoang", defaultMotion: "light", defaultHint: "Chạm để thắp lửa hội" },
  { value: "flute", label: "Sáo trúc / Kèn / T'rưng", defaultMotion: "pluck", defaultHint: "Chạm để tấu nhạc" },
  { value: "clapper", label: "Phách tre / Song loan", defaultMotion: "strike", defaultHint: "Chạm để gõ phách" },
  { value: "cards", label: "Ống thẻ Bài Chòi", defaultMotion: "shake", defaultHint: "Chạm để rút thẻ" },
  { value: "loom", label: "Khung cửi / Thổ cẩm", defaultMotion: "pluck", defaultHint: "Chạm để đưa thoi dệt" },
  { value: "winejar", label: "Ché rượu cần lễ hội", defaultMotion: "shake", defaultHint: "Chạm để mở hội rượu cần" },
];

export const INTERACTION_MOTION_OPTIONS: {
  value: InteractionMotion;
  label: string;
}[] = [
  { value: "strike", label: "Gõ rung & tỏa vòng sóng âm" },
  { value: "pluck", label: "Ngân giai điệu & bay nốt nhạc" },
  { value: "light", label: "Thắp sáng lửa / khói hương (20 giây)" },
  { value: "shake", label: "Lắc nhẹ & bật thông điệp lễ hội" },
];

/**
 * Cấu hình tương tác mặc định cho các Node tiêu biểu của 11 địa phương
 * (có thể bật/tắt hoặc sửa hoàn toàn trong trang Quản trị /admin).
 */
export const DEFAULT_NODE_INTERACTIONS: Record<string, ArtifactInteraction> = {
  // 1. Quảng Ngãi
  "qn-cong-chieng": {
    enabled: true,
    shortLabel: "Cồng chiêng Xơ Đăng",
    actionHint: "Chạm để gõ chiêng",
    motion: "strike",
    glyph: "gong",
  },
  "qn-che-ruou-can": {
    enabled: true,
    shortLabel: "Ché rượu cần",
    actionHint: "Chạm để mở hội",
    motion: "shake",
    glyph: "winejar",
    interactMessage: "Men rượu cần nồng ấm gắn kết buôn làng trong lễ mừng lúa mới của người Xơ Đăng.",
  },
  "qn-cay-neu": {
    enabled: true,
    shortLabel: "Lửa hội Cây nêu",
    actionHint: "Chạm để thắp lửa hội",
    motion: "light",
    glyph: "bonfire",
    interactMessage: "Ánh lửa đêm hội bập bùng dưới chân cây nêu truyền thống của đồng bào Tây Nguyên.",
  },

  // 2. Gia Lai – Lễ hội Chùa Ông Núi (Chùa Linh Phong)
  "gl-tin-nguong-phat-giao": {
    enabled: true,
    shortLabel: "Chuông chùa Linh Phong",
    actionHint: "Chạm để thỉnh chuông",
    motion: "strike",
    glyph: "bell",
    interactMessage:
      "Tiếng chuông chùa Linh Phong ngân vang giữa sườn núi Bà, gửi gắm ước nguyện bình an và hướng thiện.",
  },
  "gl-nghi-le-dang-huong": {
    enabled: true,
    shortLabel: "Dâng hương Hang Tổ",
    actionHint: "Chạm để dâng hương",
    motion: "light",
    glyph: "incense",
    interactMessage:
      "Nén tâm hương thành kính tưởng niệm Tổ sư – Thiền sư Lê Ban và các bậc tiền nhân khai sơn chùa Linh Phong.",
  },
  "gl-hanh-huong-dau-xuan": {
    enabled: true,
    shortLabel: "Hoa đăng đầu xuân",
    actionHint: "Chạm để thắp đèn cầu an",
    motion: "light",
    glyph: "lantern",
    interactMessage:
      "Ánh đèn ước nguyện mùa lễ hội 24 – 25 tháng Giêng âm lịch cầu mong năm mới bình an, tốt đẹp.",
  },

  // 3. Đắk Lắk
  "dl-cong-chieng": {
    enabled: true,
    shortLabel: "Chiêng Knah Ê Đê",
    actionHint: "Chạm để gõ chiêng",
    motion: "strike",
    glyph: "gong",
  },
  "dl-khung-det": {
    enabled: true,
    shortLabel: "Khung dệt Ktung Mniê",
    actionHint: "Chạm để đưa thoi dệt",
    motion: "pluck",
    glyph: "loom",
  },
  "dl-che": {
    enabled: true,
    shortLabel: "Ché cổ Ê Đê",
    actionHint: "Chạm để chung vui",
    motion: "shake",
    glyph: "winejar",
  },

  // 4. Lâm Đồng
  "ld-cong-chieng": {
    enabled: true,
    shortLabel: "Chiêng 6 chiếc K'Ho",
    actionHint: "Chạm để gõ chiêng",
    motion: "strike",
    glyph: "gong",
  },
  "ld-nhac-cu-dan-gian": {
    enabled: true,
    shortLabel: "Kèn bầu & T'rưng",
    actionHint: "Chạm để tấu nhạc",
    motion: "pluck",
    glyph: "flute",
  },
  "ld-khung-det": {
    enabled: true,
    shortLabel: "Khung dệt K'Ho",
    actionHint: "Chạm để dệt thổ cẩm",
    motion: "pluck",
    glyph: "loom",
  },

  // 5. Thanh Hóa
  "th-trong-hoi": {
    enabled: true,
    shortLabel: "Trống hội Lam Kinh",
    actionHint: "Chạm để gióng trống",
    motion: "strike",
    glyph: "drum",
  },
  "th-chinh-dien": {
    enabled: true,
    shortLabel: "Dâng hương Lam Kinh",
    actionHint: "Chạm để dâng hương",
    motion: "light",
    glyph: "incense",
    interactMessage: "Kính dâng nén tâm hương tưởng nhớ Anh hùng dân tộc Lê Lợi và các nghĩa sĩ khởi nghĩa Lam Sơn.",
  },

  // 6. Nghệ An
  "na-khung-cui": {
    enabled: true,
    shortLabel: "Khung cửi Phường Vải",
    actionHint: "Chạm để đưa thoi hát Ví",
    motion: "pluck",
    glyph: "loom",
  },
  "na-so-loi-ca": {
    enabled: true,
    shortLabel: "Đối đáp Ví, Giặm",
    actionHint: "Chạm để ngân câu Ví",
    motion: "pluck",
    glyph: "zither",
  },

  // 7. Hà Tĩnh
  "ht-nhac-cu": {
    enabled: true,
    shortLabel: "Đàn Nhị & Sáo trúc",
    actionHint: "Chạm để hòa tấu",
    motion: "pluck",
    glyph: "flute",
  },
  "ht-ban-loi-ca": {
    enabled: true,
    shortLabel: "Phách tre Hát Giặm",
    actionHint: "Chạm để gõ phách",
    motion: "strike",
    glyph: "clapper",
  },

  // 8. Thành phố Huế
  "hue-dan-tranh": {
    enabled: true,
    shortLabel: "Đàn Tranh cung đình",
    actionHint: "Chạm để gảy đàn tranh",
    motion: "pluck",
    glyph: "zither",
  },
  "hue-dan-ty-ba": {
    enabled: true,
    shortLabel: "Đàn Tỳ Bà cung đình",
    actionHint: "Chạm để khảy đàn tỳ bà",
    motion: "pluck",
    glyph: "zither",
  },
  "hue-trong-cung-dinh": {
    enabled: true,
    shortLabel: "Trống Cung đình",
    actionHint: "Chạm để điểm trống",
    motion: "strike",
    glyph: "drum",
  },
  "hue-chuong-khanh": {
    enabled: true,
    shortLabel: "Biên Chung & Khánh",
    actionHint: "Chạm để thỉnh chuông",
    motion: "strike",
    glyph: "bell",
  },
  "hue-mua-cung-dinh": {
    enabled: true,
    shortLabel: "Lục Cúng Hoa Đăng",
    actionHint: "Chạm để thắp hoa đăng",
    motion: "light",
    glyph: "lantern",
    interactMessage: "Ánh hoa đăng lung linh theo nhịp vũ khúc cung đình Huế, gửi ước nguyện quốc thái dân an.",
  },

  // 9. Quảng Trị
  "qt-trong-le-hoi": {
    enabled: true,
    shortLabel: "Trống hội Cầu ngư",
    actionHint: "Chạm để gióng trống",
    motion: "strike",
    glyph: "drum",
  },
  "qt-ca-ong": {
    enabled: true,
    shortLabel: "Dâng hương Cầu ngư",
    actionHint: "Chạm để dâng hương",
    motion: "light",
    glyph: "incense",
    interactMessage: "Thành kính dâng nén tâm hương cầu mong biển lặng sóng êm, an lành cho ngư dân Quảng Trị.",
  },

  // 10. Thành phố Đà Nẵng
  "dn-ong-the": {
    enabled: true,
    shortLabel: "Ống thẻ Bài Chòi",
    actionHint: "Chạm để rút thẻ",
    motion: "shake",
    glyph: "cards",
    interactMessage: "Lắng nghe câu hô thai dí dỏm của anh Hiệu khi rút thẻ tre giữa sân hội Bài Chòi.",
  },
  "dn-trong-phach": {
    enabled: true,
    shortLabel: "Trống chiến & Song loan",
    actionHint: "Chạm để gõ nhịp",
    motion: "strike",
    glyph: "clapper",
  },

  // 11. Khánh Hòa
  "kh-trong-ghinang": {
    enabled: true,
    shortLabel: "Trống đôi Ghi-năng",
    actionHint: "Chạm để vỗ trống",
    motion: "strike",
    glyph: "drum",
  },
  "kh-ken-saranai": {
    enabled: true,
    shortLabel: "Kèn Saranai Chăm",
    actionHint: "Chạm để ngân tiếng kèn",
    motion: "pluck",
    glyph: "flute",
  },
  "kh-tin-nguong-ponagar": {
    enabled: true,
    shortLabel: "Dâng hương Tháp Bà",
    actionHint: "Chạm để dâng hương",
    motion: "light",
    glyph: "incense",
    interactMessage: "Thành kính dâng nén tâm hương trước Thánh Mẫu Thiên Y A Na – Tháp Bà Ponagar, cầu bình an.",
  },
};

/** Lấy cấu hình tương tác hiệu lực của một Node (ưu tiên cấu hình Admin trong MongoDB). */
export function resolveArtifactInteraction(
  artifact: ArtifactObject
): ArtifactInteraction | null {
  if (artifact.interaction && typeof artifact.interaction.enabled === "boolean") {
    return artifact.interaction.enabled ? artifact.interaction : null;
  }
  return DEFAULT_NODE_INTERACTIONS[artifact.id] || null;
}

/** Gắn sẵn cấu hình tương tác mặc định cho danh sách địa phương khi khởi tạo/reset MongoDB. */
export function withDefaultNodeInteractions(
  provinces: ProvinceSpace[]
): ProvinceSpace[] {
  return provinces.map((prov) => ({
    ...prov,
    objects: (prov.objects || []).map((obj) => {
      if (obj.interaction) return obj;
      const preset = DEFAULT_NODE_INTERACTIONS[obj.id];
      return preset ? { ...obj, interaction: { ...preset } } : obj;
    }),
  }));
}

/** Chọn nguồn âm thanh tối ưu khi chạm vào vật phẩm tương tác. */
export function resolveInteractionSound(
  artifact: ArtifactObject,
  interaction: ArtifactInteraction
): string {
  if (interaction.customAudioUrl?.trim()) {
    return interaction.customAudioUrl.trim();
  }
  if (artifact.audioUrl?.trim()) {
    return artifact.audioUrl.trim();
  }
  switch (interaction.glyph) {
    case "gong":
      return "gong-strike";
    case "drum":
      return "drum-hit";
    case "incense":
    case "bell":
      return "temple-bell";
    case "clapper":
      return "clapper-hit";
    case "zither":
      return artifact.soundPreset === "vigiam-song" ? "vigiam-song" : "dan-tranh-hue";
    case "lantern":
      return "imperial-bell";
    case "bonfire":
      return "fire-crackle";
    case "flute":
      return artifact.soundPreset === "cham-music" ? "cham-music" : "pentatonic-flute";
    case "cards":
      return "baichoi-chant";
    case "loom":
      return "loom-weave";
    case "winejar":
      return "festive-cheer";
    default:
      return artifact.soundPreset || "gong-strike";
  }
}

/** Gợi ý cấu hình mặc định thông minh khi Admin mới bật công tắc tương tác cho 1 Node. */
export function buildDefaultInteractionForArtifact(
  artifact: ArtifactObject
): ArtifactInteraction {
  const preset = DEFAULT_NODE_INTERACTIONS[artifact.id];
  if (preset) {
    return { ...preset, enabled: true };
  }
  let glyph: InteractionGlyph = "gong";
  if (artifact.visualType === "drum-ceremonial") glyph = "drum";
  else if (artifact.visualType === "zither-instrument") glyph = "zither";
  else if (artifact.visualType === "flute-bamboo") glyph = "flute";
  else if (artifact.visualType === "loom-frame") glyph = "loom";
  else if (artifact.visualType === "baichoi-cards") glyph = "cards";
  else if (artifact.visualType === "wine-jar") glyph = "winejar";
  else if (artifact.visualType === "imperial-palace" || artifact.visualType === "cham-tower" || artifact.visualType === "stone-stele") glyph = "incense";
  else if (artifact.visualType === "dance-circle" || artifact.visualType === "cay-neu") glyph = "bonfire";

  const meta =
    INTERACTION_GLYPH_OPTIONS.find((g) => g.value === glyph) ||
    INTERACTION_GLYPH_OPTIONS[0];

  const compactName = artifact.name.replace(/\s*\([^)]*\)\s*/g, "").trim();

  return {
    enabled: true,
    shortLabel: compactName.slice(0, 26) || meta.label,
    actionHint: meta.defaultHint,
    motion: meta.defaultMotion,
    glyph,
  };
}
