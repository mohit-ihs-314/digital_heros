
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digital-heros-eta.vercel.app"),

  title: {
    default: "Digital Heroes | Custom Printing & Manufacturing Solutions",
    template: "%s | Digital Heroes",
  },

  description:
    "Digital Heroes provides custom labels, stickers, race and event numbers, MTB boards, custom stamps, trophies and precision laser-cut products. Turn your ideas into reality with quality custom printing and manufacturing solutions.",

  applicationName: "Digital Heroes",

  keywords: [
    "Digital Heroes",
    "custom printing services",
    "custom labels and stickers",
    "race numbers printing",
    "event numbers",
    "MTB number plates",
    "custom stamps",
    "custom trophies",
    "laser cutting services",
    "custom manufacturing",
    "printing solutions India",
  ],

  authors: [{ name: "Digital Heroes" }],
  creator: "Digital Heroes",
  publisher: "Digital Heroes",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://digital-heros-eta.vercel.app",
    siteName: "Digital Heroes",
    title: "Digital Heroes | Custom Printing & Manufacturing",
    description:
      "Explore custom labels, stickers, event numbers, MTB boards, stamps, trophies and laser-cut products. Quality printing and manufacturing solutions.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Digital Heroes - Custom Printing and Manufacturing Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Digital Heroes | Custom Printing & Manufacturing",
    description:
      "Custom printing and manufacturing solutions for businesses, events and individuals.",
    images: ["/og-image.png"],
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

  category: "business",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
