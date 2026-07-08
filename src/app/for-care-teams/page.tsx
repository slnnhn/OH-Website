import type { Metadata } from "next";
import {
  AudienceHero,
  Section,
  SectionIntro,
  FeatureGrid,
  BulletList,
  CtaBand,
} from "@/components/audience";

export const metadata: Metadata = {
  title: "For Care Teams",
  description:
    "Ocula gives care teams permissioned, between-visit context through reviewed summaries — without adding to clinical workload.",
};

const PROBLEMS = [
  {
    title: "Limited visibility",
    description: "Most of what happens between visits goes unseen.",
  },
  {
    title: "Noisy remote data",
    description:
      "Remote-monitoring feeds are often too raw and too noisy to act on quickly.",
  },
  {
    title: "Documentation burden",
    description: "Capturing context takes time your team doesn't have.",
  },
  {
    title: "Alert fatigue",
    description: "Constant alerts make it harder to spot who truly needs attention.",
  },
  {
    title: "Repeated intake questions",
    description:
      "Patients re-explain the same context visit after visit.",
  },
];

const WORKFLOW_FEATURES = [
  {
    title: "Priority queue",
    description: "See who may need attention first, based on permissioned summaries.",
  },
  {
    title: "User timeline",
    description: "A clear, chronological view of context between visits.",
  },
  {
    title: "Task coordination",
    description: "Coordinate follow-up across everyone on the care team.",
  },
  {
    title: "Visit prep",
    description: "Walk into every visit with relevant context already in hand.",
  },
  {
    title: "Draft notes & summaries",
    description: "Structured summaries drafted for your review — never final on their own.",
  },
  {
    title: "Explainability",
    description: "Understand why something was flagged, in plain language.",
  },
  {
    title: "Role-based access",
    description: "Team members see only what's relevant to their role.",
  },
  {
    title: "Human review",
    description: "Sensitive outputs are routed for human review before use.",
  },
];

const BOUNDARIES = [
  "Does not make autonomous clinical decisions",
  "Documentation is drafted for review, never final on its own",
  "No raw data streams to review — only permissioned summaries",
  "Alerts are triaged, not constant",
  "Does not replace the EHR",
];

export default function ForCareTeamsPage() {
  return (
    <>
      <AudienceHero
        eyebrow="For care teams"
        title="See what happens between visits — without the noise."
        subline="Ocula turns everyday routines into permissioned summaries your team can act on, without adding to your workload."
        primaryCta={{ label: "Request a demo", href: "/request-demo" }}
        secondaryCta={{ label: "Talk to sales", href: "/request-demo" }}
      />

      <Section tone="mist" aria-label="The problem">
        <SectionIntro
          eyebrow="The gap between visits"
          title="Between visits, most context disappears"
          lead="Limited visibility, noisy remote-monitoring data, documentation burden, alert fatigue, and repeated intake questions all make between-visit care harder than it should be."
        />
        <div className="mt-14">
          <FeatureGrid items={PROBLEMS} columns={3} />
        </div>
      </Section>

      <Section tone="porcelain" aria-label="Permissioned summaries">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionIntro
            eyebrow="Reviewed, not raw"
            title="Review summaries, not raw data"
            lead="Ocula turns device and behavior signals into permissioned summaries — never a raw data feed. Users control what's shared with your team."
            className="max-w-none"
          />
          <BulletList
            columns={1}
            items={[
              "Summaries are structured for quick review, not raw logs",
              "Every summary reflects what the user has agreed to share",
              "Nothing reaches your queue without permission",
            ]}
          />
        </div>
      </Section>

      <Section tone="mist" aria-label="Workflow features">
        <SectionIntro
          eyebrow="Built for the workflow"
          title="A workflow layer for care coordination"
        />
        <div className="mt-14">
          <FeatureGrid items={WORKFLOW_FEATURES} columns={4} />
        </div>
      </Section>

      <Section tone="porcelain" aria-label="Boundaries">
        <SectionIntro eyebrow="Plainly put" title="Where Ocula draws the line" />
        <div className="mt-14">
          <BulletList items={BOUNDARIES} />
        </div>
      </Section>

      <Section tone="dark">
        <CtaBand
          title="See it working with your team's workflow."
          subline="Talk to us about how Ocula fits into visit prep, documentation, and care coordination."
          primaryCta={{ label: "Request a demo", href: "/request-demo" }}
          secondaryCta={{ label: "Talk to sales", href: "/request-demo" }}
        />
      </Section>
    </>
  );
}
