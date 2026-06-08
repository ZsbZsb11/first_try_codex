import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人主页",
  description: "一个简洁深色主题的个人主页",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
