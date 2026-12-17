import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PWAInstallBanner from "@/components/PWAInstallBanner";
import MobileNav from "@/components/MobileNav";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vectorcodes.com.ng"),
  alternates: { canonical: "/" },
  title: {
    default: "Vector Codes | Software Development & Business Systems in Nigeria",
    template: "%s | Vector Codes",
  },
  description:
    "Vector Codes is a Nigerian software engineering company building custom business software, web applications, management systems, dashboards, e-commerce platforms and professional websites for organisations across Nigeria and Africa.",
  keywords: [
    "software development company in Nigeria",
    "custom software development Nigeria",
    "business management software Nigeria",
    "web application development Nigeria",
    "CRM and business systems",
    "custom dashboards and portals",
    "ecommerce website development Nigeria",
    "digital solutions company Nigeria",
    "software engineering Africa",
  ],
  other: {
    "business-profile-verification":
      "y2QVTgpPPwjwMciNV-E_VStx8tiSR653OHCAGsawpoc",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Vector Codes",
    url: "https://www.vectorcodes.com.ng",
    title: "Vector Codes | Software Development & Business Systems in Nigeria",
    description:
      "We design and develop practical software, web applications and digital business systems that help organisations work better.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vector Codes | Software Development & Business Systems",
    description:
      "Custom software, web applications, business systems and digital platforms for organisations in Nigeria and Africa.",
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
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Vector Codes",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={inter.variable}>
      <body className="min-h-screen bg-bg text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <div className="h-16 md:hidden" aria-hidden="true" />
        <MobileNav />
        <PWAInstallBanner />
        <Analytics />
      </body>
    </html>
  );
}
