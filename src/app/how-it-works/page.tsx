import type { Metadata } from "next";
import IntroHero from "@/components/how-it-works/IntroHero";
import StepFlow from "@/components/how-it-works/StepFlow";
import ControlBand from "@/components/how-it-works/ControlBand";
import Boundaries from "@/components/how-it-works/Boundaries";
import CtaBand from "@/components/how-it-works/CtaBand";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how Ocula supports daily health routines — from goals and permissions to permissioned summaries — with you in control every step of the way.",
};

export default function HowItWorksPage() {
  return (
    <>
      <IntroHero />
      <StepFlow />
      <ControlBand />
      <Boundaries />
      <CtaBand />
    </>
  );
}
