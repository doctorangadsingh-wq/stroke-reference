import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stroke Reference",
  description: "Mobile-first stroke ward reference for junior doctors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

