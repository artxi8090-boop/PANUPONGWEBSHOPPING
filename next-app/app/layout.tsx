import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Panupong Design | รับออกแบบงานระดับคุณภาพ",
  description: "สร้างสรรค์ไอเดียให้กลายเป็นงานดีไซน์ระดับคุณภาพ โดย PANUPONG KAMMUANGJAI",
  keywords: ["design", "freelance", "web design", "UI/UX", "graphic design", "panupong"],
  authors: [{ name: "PANUPONG KAMMUANGJAI" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
