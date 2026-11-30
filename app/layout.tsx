import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["300", "400", "600"] });
const instrument = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument", weight: "400", style: "italic" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://kaushikranjan.com"),
  title: "Kaushik Ranjan — Developer & Creative Technologist",
  description:
    "Developer & creative technologist crafting digital worlds, websites, apps, and interactive 3D experiences. Official portfolio launching January 2027.",
  keywords: [
    "Kaushik Ranjan",
    "Creative Technologist",
    "Frontend Developer",
    "Interactive 3D",
    "Motion Design",
    "Portfolio",
    "Web Developer India",
    "Next.js Developer",
  ],
  authors: [{ name: "Kaushik Ranjan", url: "https://kaushikranjan.com" }],
  creator: "Kaushik Ranjan",
  publisher: "Kaushik Ranjan",
  alternates: {
    canonical: "https://kaushikranjan.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Kaushik Ranjan — Developer & Creative Technologist",
    description:
      "Developer & creative technologist crafting digital worlds, websites, apps, and interactive 3D experiences. Official portfolio launching January 2027.",
    url: "https://kaushikranjan.com",
    siteName: "Kaushik Ranjan",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://kaushikranjan.com/og.png",
        width: 1200,
        height: 630,
        alt: "Kaushik Ranjan — Developer & Creative Technologist",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaushik Ranjan — Developer & Creative Technologist",
    description:
      "Developer & creative technologist crafting digital worlds, websites, apps, and interactive 3D experiences. Launching January 2027.",
    images: ["https://kaushikranjan.com/og.png"],
    creator: "@mekaushikranjan",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: ["/icon.svg"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#02060f",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://kaushikranjan.com/#person",
      name: "Kaushik Ranjan",
      url: "https://kaushikranjan.com",
      image: "https://kaushikranjan.com/og.png",
      jobTitle: "Developer & Creative Technologist",
      description:
        "Developer and creative technologist based in India, building digital worlds, interactive websites, apps, and 3D experiences.",
      sameAs: [
        "https://github.com/mekaushikranjan",
        "https://www.linkedin.com/in/mekaushikranjan/",
      ],
      knowsAbout: [
        "Web Development",
        "Creative Technology",
        "3D Web Experiences",
        "Interactive Design",
        "Frontend Development",
        "Motion Design",
        "Next.js",
        "React",
        "TypeScript",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://kaushikranjan.com/#website",
      url: "https://kaushikranjan.com",
      name: "Kaushik Ranjan",
      description:
        "Official portfolio of Kaushik Ranjan — Developer & Creative Technologist. Launching January 2027.",
      publisher: {
        "@id": "https://kaushikranjan.com/#person",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${instrument.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased">{children}</body>
    </html>
  );
}
