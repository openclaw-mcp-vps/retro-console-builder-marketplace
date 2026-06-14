import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetroForge — Marketplace for Custom Retro Console Parts & Builds",
  description: "Connect with retro console builders, parts suppliers, and custom build services. The premier marketplace for retro gaming enthusiasts and electronics hobbyists."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6013d59c-9d4d-4884-88d2-092105ad2720"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
