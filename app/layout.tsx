import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 工程估價助手",
  description: "拍照 → AI分析 → 自動估價 → PDF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen bg-white text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
