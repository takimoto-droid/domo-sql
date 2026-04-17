import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SQL × DOMO道場 - SQLの基礎からDOMO ETLまで",
  description:
    "SQLの基礎を最短で学びながら、DOMOのMagic ETLの便利さを体験できるハンズオン学習サイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-gray-950 text-gray-100 antialiased">{children}</body>
    </html>
  );
}
