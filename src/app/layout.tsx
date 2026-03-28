import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

import CookieBanner from "@/components/CookieBanner";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CarTrust — Jämför bilverkstäder och spara tusenlappar",
  description:
    "Jämför priser från 2 400+ verifierade verkstäder i Sverige. Bindande fastpris, AI-diagnos och realtidsspårning. Spara upp till 60%.",
  openGraph: {
    title: "CarTrust — Jämför bilverkstäder och spara tusenlappar",
    description:
      "Jämför priser från 2 400+ verifierade verkstäder i Sverige. Bindande fastpris, AI-diagnos och realtidsspårning. Spara upp till 60%.",
    type: "website",
    siteName: "CarTrust",
    locale: "sv_SE",
    url: "https://cartrust.se",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${inter.variable} antialiased`}>
      <body className="bg-background text-foreground">
        <AuthProvider>
          {children}
        </AuthProvider>
        <CookieBanner />
        <ChatWidget />
      </body>
    </html>
  );
}
