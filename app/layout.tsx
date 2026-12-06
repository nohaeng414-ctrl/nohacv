import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const arabicFont = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "نهى الزيبق | مطورة ويب وهندسة نظم معلومات",
    template: "%s | نهى الزيبق",
  },
  description: "السيرة الذاتية ومعرض الأعمال التقنية - تطوير الويب وهندسة نظم المعلومات.",
  openGraph: {
    title: "نهى الزيبق | مطورة ويب وهندسة نظم معلومات",
    description: "السيرة الذاتية ومعرض الأعمال التقنية",
    url: "https://nohacv.vercel.app",
    siteName: "نهى الزيبق - CV",
    locale: "ar_SA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} ${arabicFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
