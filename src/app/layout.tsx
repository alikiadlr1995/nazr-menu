import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "منوی نذورات",
  description: "سیستم مدیریت منوی نذورات",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-vazir">{children}</body>
    </html>
  );
}
