import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title: "Privacy & Trust",
  description:
    "Trust by design. Ocula puts you in control of what's captured, remembered, and shared — with permissioned summaries, not surveillance.",
};

const principles = [
  {
    title: "User control",
    description:
      "You decide what's captured, remembered, and shared — with clear settings you can change anytime.",
  },
  {
    title: "Consent-based capture",
    description:
      "Nothing is recorded by default; features turn on only with your explicit permission.",
  },
  {
    title: "Permissioned sharing",
    description:
      "Care teams and support circles see only what you choose to share, when you choose to share it.",
  },
  {
    title: "Role-based access",
    description:
      "Different roles see different views — a coach, a clinician, and a family member never see the same thing unless you allow it.",
  },
  {
    title: "Summaries over raw data",
    description:
      "Care teams receive helpful, permissioned summaries — not raw feeds, logs, or unfiltered device streams.",
  },
  {
    title: "User-editable memory",
    description:
      "What Ocula remembers is reviewable and editable, so your record reflects your reality.",
  },
  {
    title: "Sensitive media minimization",
    description:
      "Camera, microphone, and sensor use are minimized by design — used only when you enable them and only for the purpose you choose.",
  },
  {
    title: "Auditability",
    description:
      "Sharing and access events are traceable, so you and your program can understand who saw what and when.",
  },
  {
    title: "Human review where needed",
    description:
      "Summaries and documentation-ready outputs are designed for human review — not autonomous medical decision-making.",
  },
  {
    title: "Export, deletion, and restriction",
    description:
      "Where supported by your program, you can export your data, request deletion, or restrict how it's used.",
  },
];

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function PrivacyTrustPage() {
  return (
    <>
      <StructuredData data={faqPageJsonLd} />
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-10 lg:pb-28 lg:pt-32">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-sage">
            Privacy &amp; Trust
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight tracking-tight text-ink lg:text-6xl">
            Trust by design.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft lg:text-xl">
            You decide what&apos;s captured, remembered, and shared. Ocula is
            built for daily lifestyle support — not surveillance, not raw data
            overload, and never without your consent.
          </p>
        </Reveal>
      </section>

      <section
        aria-labelledby="principles-heading"
        className="border-t border-line bg-mist"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2
              id="principles-heading"
              className="max-w-xl font-display text-3xl leading-snug tracking-tight text-ink lg:text-4xl"
            >
              Principles we build by
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              Privacy isn&apos;t a feature bolted on at the end — it shapes how
              every part of Ocula works, from capture to sharing to care-team
              visibility.
            </p>
          </Reveal>

          <Reveal stagger={0.08} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-line bg-porcelain p-6"
              >
                <h3 className="font-display text-xl leading-snug text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {principle.description}
                </p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="border-t border-line">
        <div className="mx-auto max-w-3xl px-6 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2
              id="faq-heading"
              className="font-display text-3xl leading-snug tracking-tight text-ink lg:text-4xl"
            >
              Common questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Honest answers about how Ocula handles your data, your control,
              and what care teams can see.
            </p>
          </Reveal>

          <Reveal stagger={0.06} className="mt-12 flex flex-col gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-line bg-porcelain open:bg-cloud"
              >
                <summary className="cursor-pointer list-none px-6 py-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-sage transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <div className="border-t border-line px-6 pb-5 pt-4">
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="privacy-cta-heading"
        className="border-t border-line bg-pine text-porcelain"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="privacy-cta-heading"
                className="font-display text-3xl leading-snug tracking-tight lg:text-4xl"
              >
                Have a security or privacy question?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-porcelain/80">
                We&apos;re happy to walk through our approach with your security,
                compliance, or clinical team.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/request-demo"
                className="rounded-full bg-porcelain px-6 py-3 text-sm font-medium text-pine transition-colors hover:bg-cloud"
              >
                Contact us
              </Link>
              <Link
                href="/request-demo"
                className="rounded-full border border-porcelain/30 px-6 py-3 text-sm font-medium text-porcelain transition-colors hover:border-porcelain/60"
              >
                Request a demo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
