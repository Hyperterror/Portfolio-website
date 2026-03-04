import type { Metadata, Viewport } from "next";
import { Caveat, Patrick_Hand, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });
const _patrickHand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-patrick-hand",
});
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ishit Agarwal | Portfolio",
  description:
    "Undergraduate CS student specializing in AI/ML, blockchain, and cybersecurity. Building scalable, secure systems and creative tools.",
  keywords: [
    "Ishit Agarwal",
    "AI/ML Developer",
    "Blockchain Developer",
    "Cybersecurity",
    "Full Stack Developer",
    "Computer Science Student",
    "JK Lakshmipat University",
    "Portfolio",
    "Software Engineer",
  ],
  authors: [{ name: "Ishit Agarwal" }],
  creator: "Ishit Agarwal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ishitagarwal.dev",
    title: "Ishit Agarwal | Portfolio",
    description:
      "Undergraduate CS student specializing in AI/ML, blockchain, and cybersecurity. Building scalable, secure systems and creative tools.",
    siteName: "Ishit Agarwal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ishit Agarwal | Portfolio",
    description:
      "Undergraduate CS student specializing in AI/ML, blockchain, and cybersecurity.",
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
  themeColor: "#241810",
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
        <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js" async></script>
      </body>
    </html>
  );
}
