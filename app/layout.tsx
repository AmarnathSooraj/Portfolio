import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PROFILE } from "@/data/profile";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";

const artavion = localFont({
  src: [
    { path: "./fonts/Artavion-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Artavion-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Artavion-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/Artavion-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-artavion",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const artavionMono = localFont({
  src: [
    { path: "./fonts/ArtavionMono-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/ArtavionMono-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/ArtavionMono-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/ArtavionMono-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/ArtavionMono-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-artavion-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amarnathps.dev"),
  title: {
    default: `${PROFILE.name} — Full-Stack Developer`,
    template: `%s — ${PROFILE.name}`,
  },
  description: PROFILE.tagline,
  keywords: [
    "Amarnath P S",
    "Full-Stack Developer",
    "Next.js Developer",
    "MERN Stack",
    "React Developer",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — Full-Stack Developer`,
    description: PROFILE.tagline,
    url: "https://amarnathps.dev",
    siteName: PROFILE.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Full-Stack Developer`,
    description: PROFILE.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#bffe03",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${artavion.variable} ${artavionMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-paper text-ink antialiased">
        <Preloader />
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
