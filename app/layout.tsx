import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/theme-toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZNZ Facilities | Integrated Facilities Management in the UAE",
  description:
    "ZNZ Facilities delivers premium integrated facilities management, hard and soft services, energy optimization, and hospitality-grade support across the UAE.",
  metadataBase: new URL("https://znzfacilities.com"),
  alternates: {
    canonical: "https://znzfacilities.com",
  },
  openGraph: {
    title: "ZNZ Facilities | Integrated Facilities Management in the UAE",
    description:
      "Trusted partner delivering integrated FM, smart maintenance, and hospitality-led services to commercial, residential, retail, and hospitality assets.",
    url: "https://znzfacilities.com",
    siteName: "ZNZ Facilities",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZNZ Facilities",
    description:
      "Integrated facilities management partner combining technical excellence with hospitality-led experiences across the UAE.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ThemeToggle />
      </body>
    </html>
  );
}
