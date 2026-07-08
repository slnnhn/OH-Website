export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Does Ocula record everything?",
    answer:
      "No. Capture is consent-based and minimized — you choose what's on, and Ocula is designed to support routines without recording your whole day by default.",
  },
  {
    question: "Can I turn features off?",
    answer:
      "Yes. Permissions, connected devices, and sharing with care teams or your support circle are all under your control, and you can adjust them as your needs change.",
  },
  {
    question: "Do care teams see raw camera or audio?",
    answer:
      "No. Care teams receive permissioned summaries you choose to share — not raw camera feeds, microphone streams, or unfiltered device data.",
  },
  {
    question: "Can I correct AI-generated summaries?",
    answer:
      "Yes. Memory and summaries are reviewable and editable, so you can correct what Ocula remembers and what gets shared in summaries.",
  },
  {
    question: "Can my employer or insurer see my individual behavior?",
    answer:
      "No. Organizations see aggregated, permissioned program insight — not individual behavior tracking or surveillance of enrolled members.",
  },
  {
    question: "Is Ocula a diagnostic device?",
    answer:
      "No. Ocula supports daily routines and care workflows — it does not diagnose, prevent, or treat disease.",
  },
  {
    question: "Does Ocula replace professional judgment?",
    answer:
      "No. Ocula supports clinicians, coaches, and caregivers with helpful context between visits — it never replaces their professional judgment.",
  },
];
