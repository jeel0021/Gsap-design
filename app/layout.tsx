import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StageSignal - px-2",
  description: "A cinematic talent-show platform for creative discovery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
