import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thử Thách Người Giữ Hồn Di Sản & Nhiệm Vụ Khám Phá",
  description:
    "Tham gia thử thách tương tác, trắc nghiệm kiến thức di sản văn hóa Miền Trung & Tây Nguyên và sưu tầm huy hiệu Người Giữ Hồn Di Sản trên Hồn Việt 3D.",
  alternates: {
    canonical: "/nhiem-vu",
  },
  openGraph: {
    url: "https://khamphahonviet.com/nhiem-vu",
    title: "Thử Thách Người Giữ Hồn Di Sản | HỒN VIỆT 3D",
    description:
      "Hoạt động khám phá tương tác, nhiệm vụ học tập di sản và sưu tầm huy hiệu văn hóa Việt Nam.",
  },
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://khamphahonviet.com/" },
    { "@type": "ListItem", position: 2, name: "Nhiệm vụ khám phá", item: "https://khamphahonviet.com/nhiem-vu" },
  ],
};

export default function NhiemVuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      {children}
    </>
  );
}

