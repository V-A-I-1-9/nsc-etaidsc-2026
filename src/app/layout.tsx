import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CardGlassFilter } from "@/components/ui/liquid-glass-card";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NSC-ETAIDSC 2026",
  description: "National Level Student Conference at MIT Mysore",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CardGlassFilter />
        {children}
      </body>
    </html>
  );
}
