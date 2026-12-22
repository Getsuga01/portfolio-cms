import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { GSAPProvider } from "@/components/GSAPProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Getsuga01 — Senior Backend Engineer",
    template: "%s | Getsuga01",
  },
  description: "Senior Backend Engineer specializing in distributed systems, platform engineering, and AI/ML production systems. 11 production-grade projects.",
  keywords: ["backend engineer", "distributed systems", "platform engineering", "AI/ML", "portfolio", "Java", "Go", "TypeScript"],
  authors: [{ name: "Getsuga01" }],
  creator: "Getsuga01",
  publisher: "Getsuga01",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://getsuga01.dev",
    siteName: "Getsuga01",
    title: "Getsuga01 — Senior Backend Engineer",
    description: "Senior Backend Engineer specializing in distributed systems, platform engineering, and AI/ML production systems.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Getsuga01 Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Getsuga01 — Senior Backend Engineer",
    description: "Senior Backend Engineer specializing in distributed systems, platform engineering, and AI/ML production systems.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f2ed" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1814" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <GSAPProvider>
          <Providers>{children}</Providers>
        </GSAPProvider>
      </body>
    </html>
  );
}