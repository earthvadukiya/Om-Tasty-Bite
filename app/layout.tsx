import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Om Tasty Bites — Ramgarh Modh, Jaipur | Fresh Snacks & Sweets",
  description:
    "Om Tasty Bites at Ramgarh Modh, Jaipur — your neighbourhood convenience store for fresh samosas, kachori, namkeen, mithai & more. Open daily 7 AM – 10 PM.",
  keywords: ["Om Tasty Bites", "Ramgarh Modh", "Jaipur", "samosa", "kachori", "namkeen", "sweets", "convenience store", "snack shop"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
