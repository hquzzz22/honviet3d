import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { HeritageProvider } from "@/context/HeritageContext";
import { HeritageChatbot } from "@/components/chatbot/HeritageChatbot";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khamphahonviet.com"),
  title: {
    default: "HỒN VIỆT 3D – Hành trình khám phá Miền Trung và Tây Nguyên",
    template: "%s | HỒN VIỆT 3D",
  },
  description:
    "Nền tảng trải nghiệm và tương tác số giới thiệu lễ hội, phong tục và di sản văn hóa 11 địa phương miền Trung và Tây Nguyên. Dự án KHKT của Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân – Trường THPT Kon Tum.",
  applicationName: "Hồn Việt 3D",
  verification: {
    google: "JEK7EYmkm9mhNxcR5jV6OGrmQbHY2wDY-D1InGsap_g",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Hồn Việt 3D",
    "Khám phá Hồn Việt",
    "di sản văn hóa",
    "Miền Trung",
    "Tây Nguyên",
    "cồng chiêng Tây Nguyên",
    "nhã nhạc cung đình Huế",
    "bảo tàng số",
    "THPT Kon Tum",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://khamphahonviet.com",
    siteName: "Hồn Việt 3D",
    title: "HỒN VIỆT 3D – Hành trình khám phá Miền Trung và Tây Nguyên",
    description:
      "Khám phá 11 không gian văn hóa 360°, Bảo tàng hiện vật số, Góc trải nghiệm nhạc cụ truyền thống và Hướng dẫn viên AI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HỒN VIỆT 3D – Hành trình khám phá Miền Trung và Tây Nguyên",
    description:
      "Khám phá 11 không gian văn hóa 360°, Bảo tàng hiện vật số, Góc trải nghiệm nhạc cụ truyền thống và Hướng dẫn viên AI.",
  },
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://khamphahonviet.com/#website",
      url: "https://khamphahonviet.com/",
      name: "HỒN VIỆT 3D – Khám Phá Hồn Việt",
      inLanguage: "vi-VN",
      description:
        "Không gian trải nghiệm tương tác 360° và bảo tàng hiện vật số giới thiệu lễ hội, phong tục và di sản văn hóa 11 địa phương miền Trung và Tây Nguyên.",
      publisher: { "@id": "https://khamphahonviet.com/#project" },
    },
    {
      "@type": "CreativeWork",
      "@id": "https://khamphahonviet.com/#project",
      name: "HỒN VIỆT 3D – Hành trình khám phá Miền Trung và Tây Nguyên",
      url: "https://khamphahonviet.com/",
      inLanguage: "vi-VN",
      educationalUse: "Bảo tồn và giáo dục di sản văn hóa Việt Nam",
      creator: [
        { "@type": "Person", name: "Huỳnh Ngọc Duy" },
        { "@type": "Person", name: "Phạm Nguyễn Bảo Hân" },
      ],
      sourceOrganization: {
        "@type": "EducationalOrganization",
        name: "Trường THPT Kon Tum",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        <HeritageProvider>
          {children}
          <HeritageChatbot />
        </HeritageProvider>
      </body>
    </html>
  );
}
