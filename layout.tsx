import "./globals.css";
import type { Metadata } from "next";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "Kodaflow",
  description: "TikTok-like video app — Kodaflow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">
        <main className="pb-14">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
