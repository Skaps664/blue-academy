export const site = {
  name: "SecondEmployee",
  url: "https://secondemployee.co",
  /** The Calendly event shown on /book. */
  calendlyUrl: "https://calendly.com/malaika-secondemployee/30min",
  email: "hello@secondemployee.net",
  linkedin: "https://www.linkedin.com/company/secondemployee/",
  instagram: "https://www.instagram.com/secondemployee/",
};

export const navLinks = [
  { id: "what", href: "/#what", label: "What we build" },
  { id: "how-it-works", href: "/#how-it-works", label: "How we decide" },
  { id: "about", href: "/#about", label: "About" },
];

/** Colour always means the same thing on this page: the verdict a task gets. */
export const verdicts = {
  rule: { label: "Simple rule", soft: "bg-marigold-soft" },
  ai: { label: "Light AI", soft: "bg-lilac" },
  agent: { label: "Agentic, with approval", soft: "bg-sky" },
  human: { label: "Keep it human", soft: "bg-peach" },
} as const;

export type Verdict = keyof typeof verdicts;
