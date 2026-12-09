import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raven-arms.vercel.app"),

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",

  title: {
    default: "Raven Arms | Precision CNC Components",
    template: "%s | Raven Arms",
  },

  description:
    "Raven Arms designs and manufactures premium CNC-machined firearm components and accessories. Engineered for performance, precision and reliability. Designed and made in Poland.",

  keywords: [
    "Raven Arms",
    "CNC components",
    "CNC firearm accessories",
    "precision machining",
    "magwell",
    "charging handle",
    "RIS rail",
    "firearm accessories",
    "competition accessories",
    "precision engineering",
    "Made in Poland",
    "AR accessories",
    "premium firearm components",
  ],

  authors: [
    {
      name: "Raven Arms",
      url: "https://raven-arms.vercel.app",
    },
  ],

  creator: "Raven Arms",
  publisher: "Raven Arms",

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
    title: "Raven Arms | Precision CNC Components",
    description:
      "Premium CNC-machined firearm components and accessories designed for performance, reliability and precision.",

    url: "https://raven-arms.vercel.app",

    siteName: "Raven Arms",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/branding/og-image.png",
        width: 1200,
        height: 630,
        alt: "Raven Arms",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Raven Arms | Precision CNC Components",

    description:
      "Premium CNC-machined firearm components and accessories.",

    images: ["/branding/og-image.png"],
  },

  alternates: {
    canonical: "https://raven-arms.vercel.app",
  },

  category: "Manufacturing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}