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
  title: "For Users",
  description:
    "Ocula helps you follow through on daily routines in real-life moments — private, optional, and fully in your control.",
};

const HELPS_WITH = [
  {
    title: "Meals",
    description:
      "Gentle reminders and reflection to help you keep meals on track.",
  },
  {
    title: "Movement",
    description: "Small nudges that help movement fit into your day.",
  },
  {
    title: "Medication routines",
    description:
      "Support for remembering and following through on routines you've set with your care team.",
  },
  {
    title: "Sleep",
    description:
      "Simple reflection and reminders to support steadier sleep habits.",
  },
  {
    title: "Stress",
    description: "A calm space to check in and reset during stressful moments.",
  },
  {
    title: "Social connection",
    description:
      "Encouragement to stay connected with the people who support you.",
  },
  {
    title: "Family support",
    description:
      "Tools that make it easier to loop in the people helping you.",
  },
];

const DASHBOARD_ITEMS = [
  { title: "Routines", description: "Your daily routines, always visible." },
  { title: "Goals", description: "The things you're working toward." },
  { title: "Reminders", description: "Gentle nudges, set on your terms." },
  { title: "Progress", description: "A clear view of how things are going." },
  { title: "Memory", description: "Context Ocula remembers, so you don't have to repeat yourself." },
  { title: "Devices", description: "The connected devices you've chosen to use." },
  { title: "Reports", description: "Simple summaries you can look back on." },
  { title: "Support circle", description: "The people you've chosen to share with." },
  { title: "Permissions", description: "Exactly what's shared, and with whom." },
];

const LESS_LOGGING = [
  {
    title: "Connected devices",
    description:
      "Link the devices you already use so Ocula can help reduce manual entry — you decide what connects.",
  },
  {
    title: "Optional wearables",
    description:
      "Optional wearables, including smart glasses, can help capture moments hands-free. Never required.",
  },
  {
    title: "Phone-first",
    description:
      "Ocula works fully from your phone. No extra hardware required, ever.",
  },
];

const CONTROL_ITEMS = [
  "Manage exactly what's shared, and with whom",
  "Restrict or pause sharing at any time",
  "Review and correct summaries before they're shared",
  "Choose which devices connect to Ocula",
  "Invite family, caregivers, coaches, or care teams into your support circle — only with your permission",
];

const NOT_DOES = [
  "Doesn't diagnose or treat any condition",
  "Doesn't watch or record you",
  "Doesn't share anything without your permission",
  "Doesn't require you to log everything",
  "Doesn't replace your care team",
];

export default function ForUsersPage() {
  return (
    <>
      <AudienceHero
        eyebrow="For users & families"
        title="Support that fits your day."
        subline="Ocula helps with the small moments — meals, movement, medication routines, sleep — so you can follow through on what matters, at your own pace and on your own terms."
        primaryCta={{ label: "See how it works", href: "/how-it-works" }}
        secondaryCta={{ label: "Learn about privacy", href: "/privacy-trust" }}
      />

      <Section tone="mist" aria-label="What Ocula helps with">
        <SectionIntro
          eyebrow="Everyday support"
          title="Help with the moments that make up a day"
          lead="Ocula meets you where your routines actually happen — not just at appointments."
        />
        <div className="mt-14">
          <FeatureGrid items={HELPS_WITH} columns={4} />
        </div>
      </Section>

      <Section tone="porcelain" aria-label="The AI lifestyle coach">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionIntro
            eyebrow="Your coach, always in your corner"
            title="A coach for reflection, not judgment"
            lead="Ocula's lifestyle coach helps you reflect on your day and plan small, doable next steps. It's supportive and respects your autonomy — never a scorekeeper, never judgmental."
            className="max-w-none"
          />
          <BulletList
            columns={1}
            items={[
              "Reflect on your day, in your own words",
              "Plan small, doable next steps",
              "Get encouragement, not scorekeeping",
            ]}
          />
        </div>
      </Section>

      <Section tone="mist" aria-label="Your personal dashboard">
        <SectionIntro
          eyebrow="One place for it all"
          title="Everything about your routine, in one place"
          lead="Routines, goals, reminders, progress, memory, devices, reports, your support circle, and your permissions — together, and easy to find."
        />
        <div className="mt-14">
          <FeatureGrid items={DASHBOARD_ITEMS} columns={3} />
        </div>
      </Section>

      <Section tone="porcelain" aria-label="Less manual logging">
        <SectionIntro
          eyebrow="Less typing, more living"
          title="Less manual logging, more real life"
        />
        <div className="mt-14">
          <FeatureGrid items={LESS_LOGGING} columns={3} />
        </div>
      </Section>

      <Section tone="mist" aria-label="You're in control">
        <SectionIntro
          eyebrow="Trust by design"
          title="You're in control, always"
          lead="Ocula is built so you decide what's tracked, what's shared, and who sees it."
        />
        <div className="mt-14">
          <BulletList items={CONTROL_ITEMS} />
        </div>
      </Section>

      <Section tone="porcelain" aria-label="What Ocula does not do">
        <SectionIntro eyebrow="Plainly put" title="What Ocula does not do" />
        <div className="mt-14">
          <BulletList items={NOT_DOES} />
        </div>
      </Section>

      <Section tone="dark">
        <CtaBand
          title="Curious whether Ocula is right for you?"
          subline="Ocula is offered through clinics, coaches, employers, and care programs."
          primaryCta={{
            label: "Ask your care team or program about access",
            href: "/how-it-works",
          }}
          secondaryCta={{
            label: "Learn how sharing works",
            href: "/privacy-trust",
          }}
        />
      </Section>
    </>
  );
}
