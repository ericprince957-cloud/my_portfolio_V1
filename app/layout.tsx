import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PWAInstallBanner from "@/components/PWAInstallBanner";
import MobileNav from "@/components/MobileNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vectorcodes.com.ng"),
  alternates: { canonical: "/" },
  title: {
    default: "Software Engineering & Digital Business Solutions | Vector Codes",
    template: "%s | Vector Codes",
  },
  description:
    "Vector Codes delivers software engineering and digital business solutions, including custom software, web applications, business systems and digital platforms for organisations.",
  keywords: [
    "software development company Nigeria",
    "custom software development Nigeria",
    "business management systems",
    "web application development",
    "digital business solutions",
    "business website development",
    "ecommerce platform development",
    "technology solutions for organisations",
  ],
  openGraph: {
    type: "website",
    siteName: "Vector Codes",
    url: "https://www.vectorcodes.com.ng",
    title: "Software Engineering & Digital Business Solutions | Vector Codes",
    description:
      "Software, digital platforms and business systems designed around real organisational needs.",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Vector Codes",
  },
  twitter: {
    card: "summary",
    title: "Vector Codes — Software Engineering & Digital Business Solutions",
    description:
      "Custom software, web applications and digital business solutions for organisations.",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <div className="h-16 md:hidden" aria-hidden="true" />
        <MobileNav />
        <PWAInstallBanner />
      </body>
    </html>
  );
}
