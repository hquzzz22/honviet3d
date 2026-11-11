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
  title: "HỒN VIỆT 3D – Hành trình khám phá Miền Trung và Tây Nguyên",
  description:
    "Hồn Việt 3D – nền tảng trải nghiệm và tương tác số giới thiệu lễ hội, phong tục và di sản văn hóa 11 địa phương miền Trung và Tây Nguyên. Dự án KHKT của Huỳnh Ngọc Duy và Phạm Nguyễn Bảo Hân – Trường THPT Kon Tum.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={beVietnamPro.variable}
    >
      <body className="font-sans antialiased">
        <HeritageProvider>
          {children}
          <HeritageChatbot />
        </HeritageProvider>
      </body>
    </html>
  );
}
