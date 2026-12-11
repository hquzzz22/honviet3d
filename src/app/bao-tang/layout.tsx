import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bảo Tàng Hiện Vật Số & 6 Nhóm Giá Trị Di Sản",
  description:
    "Tham quan Bảo tàng hiện vật số Hồn Việt 3D: tìm hiểu nhạc cụ cồng chiêng, đàn T'rưng, nhà Rông, trang phục truyền thống, lễ hội và 6 nhóm giá trị di sản văn hóa Việt Nam.",
  alternates: {
    canonical: "/bao-tang",
  },
  openGraph: {
    url: "https://khamphahonviet.com/bao-tang",
    title: "Bảo Tàng Hiện Vật Số Di Sản Văn Hóa | HỒN VIỆT 3D",
    description:
      "Kho hiện vật số hóa và 6 nhóm giá trị di sản văn hóa tiêu biểu của 11 địa phương Miền Trung & Tây Nguyên.",
  },
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://khamphahonviet.com/" },
    { "@type": "ListItem", position: 2, name: "Bảo tàng hiện vật số", item: "https://khamphahonviet.com/bao-tang" },
  ],
};

export default function BaoTangLayout({ children }: { children: React.ReactNode }) {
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

