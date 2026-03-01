import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _inter = Inter({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ishit's Sketchbook | A Story in Code",
  description:
    "A storytelling portfolio by Ishit Agarwal. Undergraduate CS student specializing in AI/ML, blockchain, and cybersecurity. Explore my sketchbook.",
  keywords: [
    "Ishit Agarwal",
    "AI/ML Developer",
    "Blockchain Developer",
    "Cybersecurity",
    "Full Stack Developer",
    "Portfolio",
    "Software Engineer",
    "Sketchbook",
  ],
  authors: [{ name: "Ishit Agarwal" }],
  creator: "Ishit Agarwal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ishitagarwal.dev",
    title: "Ishit's Sketchbook | A Story in Code",
    description:
      "A storytelling portfolio. AI/ML, blockchain, and cybersecurity.",
    siteName: "Ishit Agarwal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ishit's Sketchbook | A Story in Code",
    description:
      "A storytelling portfolio. AI/ML, blockchain, and cybersecurity.",
    creator: "@ishitagarwal",
  },
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a120c",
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
      <body className="font-sans antialiased overflow-x-hidden" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
