import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bản Đồ Hành Trình Di Sản 11 Địa Phương Miền Trung & Tây Nguyên",
  description:
    "Khám phá bản đồ tương tác 11 vùng đất di sản Miền Trung và Tây Nguyên từ Thanh Hóa, Nghệ An, Hà Tĩnh, Huế, Quảng Trị, Đà Nẵng, Khánh Hòa đến Quảng Ngãi, Gia Lai, Đắk Lắk và Lâm Đồng.",
  alternates: {
    canonical: "/ban-do",
  },
  openGraph: {
    url: "https://khamphahonviet.com/ban-do",
    title: "Bản Đồ Hành Trình Di Sản 11 Địa Phương | HỒN VIỆT 3D",
    description:
      "Bản đồ tương tác 11 địa phương Miền Trung & Tây Nguyên với không gian lễ hội, phong tục và di sản văn hóa đặc sắc.",
  },
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://khamphahonviet.com/" },
    { "@type": "ListItem", position: 2, name: "Bản đồ di sản", item: "https://khamphahonviet.com/ban-do" },
  ],
};

export default function BanDoLayout({ children }: { children: React.ReactNode }) {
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

