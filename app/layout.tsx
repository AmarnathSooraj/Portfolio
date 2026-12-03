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

const siteUrl = "https://amarnathps.dev";
const siteTitle = `${PROFILE.name} — Full-Stack Developer`;
const siteDescription =
  "Portfolio of Amarnath P S, a full-stack developer in Thrissur, Kerala building web apps, mobile apps, REST APIs, and authentication systems with React, Next.js, Node.js, and modern tooling.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s — ${PROFILE.name}`,
  },
  description: siteDescription,
  applicationName: PROFILE.name,
  keywords: [
    "Amarnath P S",
    "Amarnath P S portfolio",
    "Full-Stack Developer",
    "Full-Stack Developer Thrissur",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "React Native Developer",
    "MERN Stack Developer",
    "Web Developer Kerala",
    "Freelance Web Developer",
  ],
  authors: [{ name: PROFILE.name, url: siteUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  category: "technology",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: PROFILE.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/amarnath.png",
        width: 589,
        height: 670,
        alt: `Portrait of ${PROFILE.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/amarnath.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: PROFILE.name,
        description: siteDescription,
        inLanguage: "en-IN",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: PROFILE.name,
        url: siteUrl,
        image: `${siteUrl}/amarnath.png`,
        jobTitle: "Full-Stack Developer",
        description: PROFILE.summary,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thrissur",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        sameAs: [
          "https://github.com/AmarnathSooraj",
          "https://linkedin.com/in/amarnathps",
        ],
        knowsAbout: [
          "React",
          "Next.js",
          "Node.js",
          "React Native",
          "Express.js",
          "MongoDB",
          "MySQL",
          "REST APIs",
          "Authentication Systems",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${artavion.variable} ${artavionMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader />
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
