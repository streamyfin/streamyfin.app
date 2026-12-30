import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Console from "@/components/Console";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  preload: false,
});

const title = "Streamyfin | A free and open source Jellyfin client";

const description =
  "A free and open source Jellyfin client for iPhone, iPad, Android, Apple TV and Android TV. Stream from your own server, or download and watch offline.";

export const metadata: Metadata = {
  metadataBase: new URL("https://streamyfin.app"),
  title,
  description,
  applicationName: "Streamyfin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Streamyfin",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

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
        <main>{children}</main>
        <Analytics />
        <Console />
      </body>
    </html>
  );
}
