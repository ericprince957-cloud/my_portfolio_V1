import type { Metadata } from "next";
import IndustryLanding from "@/components/IndustryLanding";

export const metadata: Metadata = {
  alternates: { canonical: "/real-estate-platforms" },
  title: "Real Estate Platform Development",
  description:
    "Real estate platforms with property listings, secure agent portals and verification workflows for Nigerian businesses.",
};

export default function RealEstatePlatformsPage() {
  return (
    <IndustryLanding
      badge="Real Estate Platforms"
      title="Property Listings Built Around Verification."
      titleAccent="Designed for Better Oversight."
      subtitle="Fraudulent listings damage markets and reputations. We build real estate platforms with verification at the core — secure agent portals, approval workflows and mobile-first experiences designed for local networks and WhatsApp-first buyers."
      industryLabel="Real Estate"
      refPath="/real-estate-platforms"
      showcaseSlug="safekey-pro"
      showcaseTitle="SafeKey Pro — Property Verification Platform"
      showcaseText="The platform we built for Techlaza — live at safekeypro.com.ng — includes listing review states, secure agent access and administrator-led approval workflows."
      pains={[
        "Fraudulent listings erode buyer trust and put your brand at risk.",
        "Agents and property owners submit listings with no accountability or oversight.",
        "Generic themes cannot handle verification workflows or secure agent access.",
        "Buyers on local networks abandon slow, heavy listing sites.",
        "Enquiries are scattered across calls and chats with no single source of truth.",
      ]}
      solutions={[
        "Verification workflows: every listing passes through approval states before going live.",
        "Secure agent portals with role-based access — agents submit, only admins approve.",
        "Custom design systems that make your platform look premium, not templated.",
        "Mobile-first builds optimised for 3G networks and WhatsApp-centric buyers.",
        "WhatsApp enquiry flows, Google Maps integration and Naira-formatted pricing.",
      ]}
    />
  );
}
