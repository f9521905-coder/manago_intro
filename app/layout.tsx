import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sansTC = Noto_Sans_TC({
  variable: "--font-sans-tc",
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const serifTC = Noto_Serif_TC({
  variable: "--font-serif-tc",
  weight: ["400", "600", "900"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "寶島果園｜台灣水果誌",
  description: "介紹台灣四季的特色水果、產地與產季。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${geistSans.variable} ${geistMono.variable} ${sansTC.variable} ${serifTC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
