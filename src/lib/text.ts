/** Lowercase a service name for use mid-sentence, keeping acronyms (SaaS, SEO, MVP). */
export const midSentence = (s: string) =>
  s.split(" ").map((w) => (/^[A-Z][a-z-]*$/.test(w) ? w.toLowerCase() : w)).join(" ");
