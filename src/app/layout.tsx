import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { HeritageProvider } from "@/context/HeritageContext";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: "HỒN VIỆT 3D – Hành trình Đánh thức Di sản Văn hóa Việt Nam",
  description:
    "Không gian trải nghiệm tương tác nhằm bảo tồn và phát huy giá trị di sản văn hóa Việt Nam tại 11 địa phương – Dự án Nghiên cứu Khoa học Kỹ thuật (KHKT).",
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
        <HeritageProvider>{children}</HeritageProvider>
      </body>
    </html>
  );
}
