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
  title: {
    default: "Vector Codes Nigeria | Custom Software & Web Application Development",
    template: "%s | Vector Codes Nigeria",
  },
  description:
    "Vector Codes Nigeria is a software development company building custom software, web applications, multi-vendor e-commerce marketplaces, business management systems and digital platforms for businesses in Nigeria and beyond.",
  keywords: [
    "software development company in Nigeria",
    "custom software development Nigeria",
    "business management software Nigeria",
    "web application development Nigeria",
    "CRM and business systems",
    "custom dashboards and portals",
    "ecommerce website development Nigeria",
    "multi-vendor marketplace development Nigeria",
    "e-commerce marketplace development",
    "seller management systems",
    "Paystack payment integration",
    "custom web application developers Nigeria",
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
    siteName: "Vector Codes Nigeria",
    title: "Vector Codes Nigeria | Custom Software & Web Application Development",
    description:
      "Custom software, web applications, e-commerce marketplaces and business systems engineered for growing organisations in Nigeria.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vector Codes Nigeria | Custom Software & Web Applications",
    description:
      "Custom software, marketplace platforms, web applications and business systems for organisations in Nigeria and beyond.",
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
    statusBarStyle: "default",
    title: "Vector Codes Nigeria",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.vectorcodes.com.ng/#organization",
  "name": "Vector Codes Nigeria",
  "alternateName": "Vector Codes",
  "url": "https://www.vectorcodes.com.ng/",
  "logo": "https://www.vectorcodes.com.ng/logo.svg",
  "description": "Vector Codes Nigeria is a Nigerian software company based in Abia State that builds custom web applications, business control panels, e-commerce platforms, and business websites for Nigerian organisations.",
  "founder": {
    "@type": "Person",
    "name": "Prince Eric"
  },
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Abia State",
    "addressCountry": "NG"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Nigeria"
  },
  "email": "hello@vectorcodes.com.ng",
  "telephone": "+2347084547988",
  "sameAs": [
    "https://www.linkedin.com/in/vector-codes-0a540141a/",
    "https://www.instagram.com/vectorcodes15/",
    "https://wa.me/2347084547988",
    "https://www.reddit.com/u/Vector_Codes_Nigeria/"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={inter.variable} data-theme="light">
      <head>
        <script dangerouslySetInnerHTML={{ __html: '(function(){try{var t=localStorage.getItem("vc-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})();' }} />
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-W5TD2744');",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body className="min-h-screen bg-bg antialiased">
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W5TD2744" height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-gold focus:bg-card focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <div className="h-16 md:hidden" aria-hidden="true" />
        <MobileNav />
        <PWAInstallBanner />
        <Analytics />
      </body>
    </html>
  );
}
