import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giới Thiệu Dự Án KHKT Hồn Việt 3D – Trường THPT Kon Tum",
  description:
    "Tìm hiểu mục tiêu, phương pháp nghiên cứu và đội ngũ thực hiện dự án Khoa học Kỹ thuật HỒN VIỆT 3D của Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân – Trường THPT Kon Tum.",
  alternates: {
    canonical: "/gioi-thieu",
  },
  openGraph: {
    url: "https://khamphahonviet.com/gioi-thieu",
    title: "Giới Thiệu Dự Án KHKT Hồn Việt 3D | HỒN VIỆT 3D",
    description:
      "Thông tin dự án KHKT bảo tồn và phát huy giá trị di sản văn hóa Việt Nam qua không gian số 360°.",
  },
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://khamphahonviet.com/" },
    { "@type": "ListItem", position: 2, name: "Giới thiệu dự án", item: "https://khamphahonviet.com/gioi-thieu" },
  ],
};

export default function GioiThieuLayout({ children }: { children: React.ReactNode }) {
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

