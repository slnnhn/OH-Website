import type { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
import Hero from "@/components/home/Hero";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import ProblemSection from "@/components/home/ProblemSection";
import ProductOverview from "@/components/home/ProductOverview";
import HowItWorksTeaser from "@/components/home/HowItWorksTeaser";
import WhoItHelps from "@/components/home/WhoItHelps";
import BuyerOutcomes from "@/components/home/BuyerOutcomes";
import TrustPrivacy from "@/components/home/TrustPrivacy";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Ocula — Lifestyle Support Operating System for Daily Health Behavior",
  description:
    "Ocula helps people follow through on daily health routines in real-life moments — private by design, with permissioned summaries for care teams and organizations.",
};

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Android",
  description: SITE_DESCRIPTION,
};

export default function Home() {
  return (
    <>
      <StructuredData data={softwareApplicationJsonLd} />
      <Hero />
      <ProblemSection />
      <ProductOverview />
      <HowItWorksTeaser />
      <WhoItHelps />
      <BuyerOutcomes />
      <TrustPrivacy />
      <FinalCta />
    </>
  );
}
