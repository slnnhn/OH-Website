import type { Metadata } from "next";
import {
  AudienceHero,
  Section,
  SectionIntro,
  FeatureGrid,
  PillGrid,
  CtaBand,
} from "@/components/audience";

export const metadata: Metadata = {
  title: "For Organizations",
  description:
    "Ocula helps organizations scale lifestyle support with aggregated, permissioned insight — without exposing individual behavior.",
};

const PROGRAM_ITEMS = [
  { title: "Engagement", description: "See how your population is engaging, in aggregate." },
  { title: "Cohort activity", description: "Understand activity across cohorts and programs." },
  { title: "Workflows", description: "Keep coordination running smoothly across your team." },
  { title: "Roles", description: "Assign the right access to the right people." },
  { title: "Permissions", description: "Control exactly what each role can see." },
  { title: "Program performance", description: "A clear view of how your program is doing overall." },
];

const CAPABILITIES = [
  {
    title: "Cohort insights",
    description: "Aggregated, permissioned insight across your population — never individual surveillance.",
  },
  {
    title: "Admin controls",
    description: "Configure roles, permissions, and program settings centrally.",
  },
  {
    title: "Workflow automation",
    description: "Reduce manual coordination work across your team.",
  },
  {
    title: "Privacy & compliance support",
    description: "Built with privacy and consent controls at the core.",
  },
  {
    title: "Multi-population support",
    description: "Run distinct programs and populations side by side.",
  },
  {
    title: "Device & workflow integration",
    description: "Connect the devices and tools your program already uses.",
  },
  {
    title: "Reporting & program visibility",
    description: "Program-level reporting to track how things are going.",
  },
];

const OUTCOMES = [
  {
    title: "Improve engagement",
    description: "Helps improve engagement with lifestyle support over time.",
  },
  {
    title: "Reduce operational burden",
    description: "Helps reduce the operational burden of coordinating support at scale.",
  },
  {
    title: "Coordinate your team",
    description: "Helps coordinate care teams, coaches, and support staff.",
  },
  {
    title: "Track program signals",
    description: "Track engagement, task completion, and device connection across your program.",
  },
  {
    title: "Understand performance",
    description: "Helps you understand how your program is performing overall.",
  },
];

const BUYER_SEGMENTS = [
  "Clinics",
  "Provider groups",
  "Concierge practices",
  "Health plans",
  "Employers",
  "Risk-bearing organizations",
  "Lifestyle medicine programs",
  "Chronic-care programs",
  "Coaching organizations",
  "Community health programs",
];

export default function ForOrganizationsPage() {
  return (
    <>
      <AudienceHero
        eyebrow="For organizations"
        title="Scale lifestyle support without scaling noise."
        subline="Ocula helps organizations extend lifestyle support to more people, with aggregated, permissioned insight into engagement and program performance."
        primaryCta={{ label: "Request a demo", href: "/request-demo" }}
        secondaryCta={{ label: "Partner with us", href: "/request-demo" }}
      />

      <Section tone="mist" aria-label="Program management">
        <SectionIntro
          eyebrow="One dashboard"
          title="Manage your whole program in one place"
          lead="Engagement, cohort activity, workflows, roles, permissions, and program performance — together in a single organization dashboard."
        />
        <div className="mt-14">
          <FeatureGrid items={PROGRAM_ITEMS} columns={3} />
        </div>
      </Section>

      <Section tone="porcelain" aria-label="Capabilities">
        <SectionIntro
          eyebrow="Built for scale"
          title="Capabilities built for programs, not individuals"
        />
        <div className="mt-14">
          <FeatureGrid items={CAPABILITIES} columns={4} />
        </div>
      </Section>

      <Section tone="dark" aria-label="Outcomes">
        <SectionIntro
          eyebrow="What programs see"
          title="Support that scales with your program"
          lead="Ocula helps improve engagement, reduce operational burden, and coordinate care teams, coaches, and support staff — without guaranteeing specific outcomes or savings."
          tone="dark"
        />
        <div className="mt-14">
          <FeatureGrid items={OUTCOMES} columns={3} tone="dark" />
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-porcelain/80">
          Individual behavior is never exposed to employers or insurers.
          Organizations see aggregated, permissioned program insight only.
        </p>
      </Section>

      <Section tone="mist" aria-label="Who it's for">
        <SectionIntro eyebrow="Built for" title="Who Ocula is built for" />
        <div className="mt-10">
          <PillGrid items={BUYER_SEGMENTS} />
        </div>
      </Section>

      <Section tone="porcelain">
        <CtaBand
          title="Ready to bring lifestyle support to your program?"
          subline="Let's talk about how Ocula fits your population and workflows."
          primaryCta={{ label: "Request a demo", href: "/request-demo" }}
          secondaryCta={{ label: "Partner with us", href: "/request-demo" }}
          tone="light"
        />
      </Section>
    </>
  );
}
