import type { Metadata } from "next";
import { Geist, Geist_Mono,IBM_Plex_Serif,Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Geist_Mono({
  variable: "--font-inter",
  subsets: ["latin"],
});

const IbmPlexSerif = IBM_Plex_Serif({
  weight:['400','700'],
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Horizon",
  description: "Horizon is a modern banking platform for everyone",
  icons:{
    icon:'/icons/logo.svg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${IbmPlexSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
