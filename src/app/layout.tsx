import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "منصة مسح المواقع الأثرية | وزارة الثقافة",
  description:
    "منصة وزارة الثقافة لإدارة مسح وتوثيق المواقع الأثرية عبر 26 فريقاً في 13 منطقة إدارية.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmArabic.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-ink-50 text-ink-800">{children}</body>
    </html>
  );
}
