/**
 * Kho hình ảnh địa danh & di sản văn hóa thực tế (Độ phân giải cao, WebP trên Cloudflare R2 CDN)
 * Phục vụ giao diện Smart Tourism & Bảo tàng Số HỒN VIỆT 3D
 */

const CDN_LANDMARKS_BASE = "https://cdn.khamphahonviet.com/honviet3d/images/landmarks";

export const OVERVIEW_HERO_IMAGE = `${CDN_LANDMARKS_BASE}/overview.webp`;

function normalizeLandmarkUrl(url?: string): string | undefined {
  const trimmed = url?.trim();
  if (!trimmed) return undefined;
  const legacyMatch = trimmed.match(/^\/images\/landmarks\/([^/?#]+)\.(jpg|jpeg|png|webp)$/i);
  if (legacyMatch) {
    return `${CDN_LANDMARKS_BASE}/${legacyMatch[1]}.webp`;
  }
  return trimmed;
}

export const PROVINCE_LANDMARK_IMAGES: Record<
  string,
  {
    hero: string;
    thumb: string;
    caption: string;
  }
> = {
  "quang-ngai": {
    hero: "https://cdn.khamphahonviet.com/Video_/Qu%E1%BA%A3ng%20Ng%C3%A3i/H%C3%ACnh%20%E1%BA%A3nh%20QU%E1%BA%A3ng%20Ng%C3%A3i%20trong%20l%E1%BB%85%20h%E1%BB%99i%20L%C3%BAa%20M%E1%BB%9Bi.jpg",
    thumb: "https://cdn.khamphahonviet.com/Video_/Qu%E1%BA%A3ng%20Ng%C3%A3i/H%C3%ACnh%20%E1%BA%A3nh%20QU%E1%BA%A3ng%20Ng%C3%A3i%20trong%20l%E1%BB%85%20h%E1%BB%99i%20L%C3%BAa%20M%E1%BB%9Bi.jpg",
    caption: "Không gian Nhà Rông & Lễ mừng lúa mới của người Xơ Đăng (Quảng Ngãi)",
  },
  "gia-lai": {
    hero: "https://cdn.khamphahonviet.com/honviet3d/images/chua-ong-nui-gia-lai.jpg",
    thumb: "https://cdn.khamphahonviet.com/honviet3d/images/chua-ong-nui-gia-lai.jpg",
    caption: "Không gian văn hóa tâm linh Lễ hội Chùa Ông Núi – Chùa Linh Phong (Gia Lai)",
  },
  "dak-lak": {
    hero: `${CDN_LANDMARKS_BASE}/dak-lak.webp`,
    thumb: `${CDN_LANDMARKS_BASE}/dak-lak.webp`,
    caption: "Không gian Nhà dài truyền thống & Bến nước buôn làng Ê Đê (Đắk Lắk)",
  },
  "lam-dong": {
    hero: `${CDN_LANDMARKS_BASE}/lam-dong.webp`,
    thumb: `${CDN_LANDMARKS_BASE}/lam-dong.webp`,
    caption: "Không gian văn hóa K’Ho, Mạ, Churu trên cao nguyên Lâm Đồng",
  },
  "thanh-hoa": {
    hero: "https://cdn.khamphahonviet.com/Video_/Thanh%20H%C3%B3a/H%C3%ACnh%20%E1%BA%A3nh%20Thanh%20H%C3%B3a.jpg",
    thumb: "https://cdn.khamphahonviet.com/Video_/Thanh%20H%C3%B3a/H%C3%ACnh%20%E1%BA%A3nh%20Thanh%20H%C3%B3a.jpg",
    caption: "Khu di tích Quốc gia Đặc biệt Lam Kinh & Khởi nghĩa Lam Sơn (Thanh Hóa)",
  },
  "nghe-an": {
    hero: "https://cdn.khamphahonviet.com/Video_/Ngh%E1%BB%87%20An/H%C3%ACnh%20%E1%BA%A3nh%20Ngh%E1%BB%87%20An.jpg",
    thumb: "https://cdn.khamphahonviet.com/Video_/Ngh%E1%BB%87%20An/H%C3%ACnh%20%E1%BA%A3nh%20Ngh%E1%BB%87%20An.jpg",
    caption: "Không gian Làng Sen & Dân ca Ví, Giặm Nghệ Tĩnh (Nghệ An)",
  },
  "ha-tinh": {
    hero: "https://cdn.khamphahonviet.com/Video_/H%C3%A0%20T%C4%A9nh/%E1%BA%A3nh%20d%C3%A2n%20ca%20di%E1%BB%85n%20x%C6%B0%E1%BB%9Bng%20d%C3%A2n%20gian%20h%C3%A0%20t%C4%A9n.png",
    thumb: "https://cdn.khamphahonviet.com/Video_/H%C3%A0%20T%C4%A9nh/%E1%BA%A3nh%20d%C3%A2n%20ca%20di%E1%BB%85n%20x%C6%B0%E1%BB%9Bng%20d%C3%A2n%20gian%20h%C3%A0%20t%C4%A9n.png",
    caption: "Không gian văn hóa Hồng La & Diễn xướng dân gian (Hà Tĩnh)",
  },
  "thanh-pho-hue": {
    hero: "https://cdn.khamphahonviet.com/Video_/Th%C3%A0nh%20ph%E1%BB%91%20Hu%E1%BA%BF/%E1%BA%A3nh%20nh%C3%A3%20nh%E1%BA%A1c%20v%C3%A0%20l%E1%BB%85%20h%E1%BB%99i%20cung%20%C4%91%C3%ACnh%20hu%E1%BA%BF.jpg",
    thumb: "https://cdn.khamphahonviet.com/Video_/Th%C3%A0nh%20ph%E1%BB%91%20Hu%E1%BA%BF/%E1%BA%A3nh%20nh%C3%A3%20nh%E1%BA%A1c%20v%C3%A0%20l%E1%BB%85%20h%E1%BB%99i%20cung%20%C4%91%C3%ACnh%20hu%E1%BA%BF.jpg",
    caption: "Cổng Ngọ Môn – Đại Nội Huế & Không gian Nhã nhạc Cung đình",
  },
  "quang-tri": {
    hero: "https://cdn.khamphahonviet.com/Video_/Qu%E1%BA%A3ng%20Tr%E1%BB%8B/%E1%BA%A3nh%20kh%C3%B4ng%20gian%20v%C4%83n%20h%C3%B3a%20v%C3%A0%20l%E1%BB%85%20h%E1%BB%99i%20c%E1%BA%A7u%20ng%C6%B0.jpg",
    thumb: "https://cdn.khamphahonviet.com/Video_/Qu%E1%BA%A3ng%20Tr%E1%BB%8B/%E1%BA%A3nh%20kh%C3%B4ng%20gian%20v%C4%83n%20h%C3%B3a%20v%C3%A0%20l%E1%BB%85%20h%E1%BB%99i%20c%E1%BA%A7u%20ng%C6%B0.jpg",
    caption: "Không gian Làng biển Cửa Tùng – Cửa Việt & Lễ hội Cầu ngư (Quảng Trị)",
  },
  "da-nang": {
    hero: "https://cdn.khamphahonviet.com/Video_/Th%C3%A0nh%20ph%E1%BB%91%20%C4%90%C3%A0%20N%E1%BA%B5ng/%E1%BA%A3nh%20kh%C3%B4ng%20gian%20ngh%E1%BB%87%20thu%E1%BA%ADt%20b%C3%A0i%20ch%C3%B2i%20Trung%20B%E1%BB%99.jpg",
    thumb: "https://cdn.khamphahonviet.com/Video_/Th%C3%A0nh%20ph%E1%BB%91%20%C4%90%C3%A0%20N%E1%BA%B5ng/%E1%BA%A3nh%20kh%C3%B4ng%20gian%20ngh%E1%BB%87%20thu%E1%BA%ADt%20b%C3%A0i%20ch%C3%B2i%20Trung%20B%E1%BB%99.jpg",
    caption: "Không gian Hội Bài Chòi dân gian bên bờ sông Hàn (TP. Đà Nẵng)",
  },
  "khanh-hoa": {
    hero: "https://cdn.khamphahonviet.com/Video_/Kh%C3%A1nh%20H%C3%B2a/%E1%BA%A3nh%20l%E1%BB%85%20h%E1%BB%99i%20th%C3%A1p%20b%C3%A0%20Ponagar.webp",
    thumb: "https://cdn.khamphahonviet.com/Video_/Kh%C3%A1nh%20H%C3%B2a/%E1%BA%A3nh%20l%E1%BB%85%20h%E1%BB%99i%20th%C3%A1p%20b%C3%A0%20Ponagar.webp",
    caption: "Quần thể Di tích Quốc gia Đặc biệt Tháp Bà Ponagar (Khánh Hòa)",
  },
};

export function getProvinceImage(provinceId: string, customHeroImage?: string): string {
  const normalized = normalizeLandmarkUrl(customHeroImage);
  if (normalized) {
    return normalized;
  }
  return PROVINCE_LANDMARK_IMAGES[provinceId]?.hero || OVERVIEW_HERO_IMAGE;
}

export function getProvinceThumb(
  provinceId: string,
  customThumbImage?: string,
  customHeroImage?: string
): string {
  const normalizedThumb = normalizeLandmarkUrl(customThumbImage);
  if (normalizedThumb) {
    return normalizedThumb;
  }
  const normalizedHero = normalizeLandmarkUrl(customHeroImage);
  if (normalizedHero) {
    return normalizedHero;
  }
  return (
    PROVINCE_LANDMARK_IMAGES[provinceId]?.thumb ||
    PROVINCE_LANDMARK_IMAGES[provinceId]?.hero ||
    OVERVIEW_HERO_IMAGE
  );
}

export function getArtifactPhoto(
  artifactId: string,
  visualType: string,
  provinceId: string,
  customImageUrl?: string
): string {
  const normalized = normalizeLandmarkUrl(customImageUrl);
  if (normalized) {
    return normalized;
  }
  if (
    artifactId.includes("trang-phuc") &&
    provinceId === "quang-ngai"
  ) {
    return `${CDN_LANDMARKS_BASE}/xodang-costume.webp`;
  }
  if (visualType === "nha-rong") return `${CDN_LANDMARKS_BASE}/quang-ngai.webp`;
  if (visualType === "nha-dai" || visualType === "kpan-bench")
    return `${CDN_LANDMARKS_BASE}/dak-lak.webp`;
  if (visualType === "wine-jar") return `${CDN_LANDMARKS_BASE}/ruou-can.webp`;
  if (visualType === "rice-sheaf") return `${CDN_LANDMARKS_BASE}/lua-chin.webp`;
  if (visualType === "bamboo-basket" || visualType === "cay-neu")
    return `${CDN_LANDMARKS_BASE}/tre-vietnam.webp`;
  if (visualType === "zither-instrument")
    return `${CDN_LANDMARKS_BASE}/dan-tranh.webp`;
  if (visualType === "baichoi-cards") return `${CDN_LANDMARKS_BASE}/da-nang.webp`;
  if (visualType === "cham-tower") return `${CDN_LANDMARKS_BASE}/khanh-hoa.webp`;
  if (provinceId === "khanh-hoa" && visualType === "dance-circle")
    return `${CDN_LANDMARKS_BASE}/cham-dance.webp`;
  if (provinceId === "thanh-pho-hue") return `${CDN_LANDMARKS_BASE}/ngo-mon.webp`;
  if (provinceId === "thanh-hoa" && visualType === "historical-relic")
    return `${CDN_LANDMARKS_BASE}/lam-kinh-relic.webp`;
  if (visualType === "dugout-canoe" && provinceId === "dak-lak")
    return `${CDN_LANDMARKS_BASE}/lak-lake.webp`;

  return getProvinceImage(provinceId);
}
