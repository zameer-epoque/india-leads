import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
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
  metadataBase: new URL("https://indialeads.in"),

  title: {
    default:
      "Buy Verified Real Estate Leads in India | Residential, Commercial & Open Plot Leads",
    template: "%s | India Leads",
  },

  description:
    "India Leads is a trusted real estate lead generation company in India providing verified residential, commercial, and open plot property buyer leads. Increase conversions, reduce cost per lead (CPL), and grow your real estate business with high-intent verified leads.",

  keywords: [
    "Buy Real Estate Leads India",
    "Verified Real Estate Leads",
    "Residential Property Leads",
    "Commercial Property Leads",
    "Open Plot Leads India",
    "Property Buyer Leads India",
    "Real Estate Lead Generation Company",
    "High Intent Property Leads",
    "Real Estate Leads Hyderabad",
    "Real Estate Leads Bangalore",
    "Real Estate Leads Pune",
  ],

  authors: [{ name: "India Leads" }],
  creator: "India Leads",
  publisher: "India Leads",

  openGraph: {
    title:
      "Buy Verified Real Estate Leads in India | India Leads",
    description:
      "Get verified residential, commercial, and open plot real estate leads across India. High-intent property buyer inquiries delivered in real-time.",
    url: "https://indialeads.in",
    siteName: "India Leads",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "India Leads - Verified Real Estate Leads",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Buy Verified Real Estate Leads in India | India Leads",
    description:
      "Premium residential, commercial, and open plot property leads across India.",
    images: ["/og-image.jpg"],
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

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "India Leads",
    url: "https://indialeads.in",
    logo: "https://indialeads.in/logo.png",
    description:
      "India Leads is a verified real estate lead generation company in India providing residential, commercial, and open plot property buyer leads.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [],
  };

  return (
    <html lang="en">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
