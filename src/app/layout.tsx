import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloudifoni — AI Recovery Ecosystems & Cloud Solutions",
  description:
    "Cloudifoni is an AI-powered cloud recovery ecosystem. 24/7 disaster recovery, managed cloud hosting, migration, DevOps, security, web development and digital growth — all under one calm sky.",
  keywords: [
    "Cloudifoni",
    "AI disaster recovery",
    "cloud backup",
    "cloud migration",
    "managed cloud hosting",
    "DevOps",
    "cloud security",
    "web development",
    "Bengaluru",
  ],
  authors: [{ name: "Cloudifoni" }],
  icons: {
    icon: "/cloudifoni-icon.svg",
  },
  openGraph: {
    title: "Cloudifoni — AI Recovery Ecosystems",
    description:
      "Calm skies for your cloud. AI-powered disaster recovery, managed cloud and digital growth services.",
    siteName: "Cloudifoni",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
