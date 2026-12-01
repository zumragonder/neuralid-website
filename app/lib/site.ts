// Central place for site-wide settings. Edit these instead of hunting through pages.
export const site = {
  name: "NeuralID",
  tagline: "Behavioral Cognitive Fingerprinting",
  description:
    "NeuralID models how people solve problems — timing, revisions, pauses and error recovery — and turns it into an interpretable cognitive signature.",
  // Set NEXT_PUBLIC_SITE_URL in your hosting provider (e.g. https://neuralid.app).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Leave empty to hide the email link in the footer and contact section.
  contactEmail: "",
};

export const navLinks = [
  { href: "/#tech", label: "Technology" },
  { href: "/#how", label: "How it works" },
  { href: "/#use", label: "Use cases" },
  { href: "/#research", label: "Research" },
  { href: "/#faq", label: "FAQ" },
];
