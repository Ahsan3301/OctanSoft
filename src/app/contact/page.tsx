import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/SocialIcon";
import { Kicker, PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Contact OctanSoft | Book a Free Scoping Call",
  description:
    "Tell OctanSoft what you are building. Reply within one working day with next steps and a fixed-price scope, or an honest no. Email, WhatsApp and phone options included.",
  path: "/contact/",
});

const nextSteps = [
  {
    title: "We reply within one working day",
    body: "A person reads your message, not a filter. You get next steps, or an honest no with a pointer to a better fit.",
  },
  {
    title: "A short scoping call",
    body: "Thirty minutes on your goals, constraints and deadline. Bring questions. We bring the awkward ones about budget and timeline.",
  },
  {
    title: "Written scope, fixed price",
    body: "Pages, features, exclusions, timeline and one number. The document is yours whether you proceed or not.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact/" },
            ]),
          ],
        }}
      />

      <PageHero
        index="contact"
        title="Tell us what you are building."
        lead="A few lines is enough. We reply within one working day with next steps, or an honest no if we are not the right fit. NDA first if you want it."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="lg:col-span-5">
            <div className="reveal border border-line bg-panel/60 p-6 sm:p-7">
              <Kicker>direct lines</Kicker>
              <ul className="mt-4 space-y-4">
                <li>
                  <p className="font-mono text-xs text-slate">email</p>
                  <a href={`mailto:${site.email}`} className="inline-block py-2 text-lg font-semibold text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                    {site.email}
                  </a>
                </li>
                <li>
                  <p className="font-mono text-xs text-slate">whatsapp</p>
                  <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 text-lg font-semibold text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                    Chat on WhatsApp
                  </a>
                  <p className="text-sm text-slate">Fastest for a quick question.</p>
                </li>
                {site.phones.map((p) => (
                  <li key={p.href}>
                    <p className="font-mono text-xs text-slate">phone</p>
                    <a href={p.href} className="inline-block py-2 text-lg font-semibold text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                      {p.label}
                    </a>
                  </li>
                ))}
                <li>
                  <p className="font-mono text-xs text-slate">studio</p>
                  <p className="text-lg font-semibold">{site.address}</p>
                  <p className="text-sm text-slate">
                    Hours overlap Europe, the Gulf and US mornings.
                  </p>
                </li>
                <li>
                  <p className="font-mono text-xs text-slate">elsewhere</p>
                  <p className="flex flex-wrap gap-x-4 gap-y-1">
                    {site.socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                        <SocialIcon label={s.label} className="h-4 w-4 shrink-0" />
                        {s.label}
                      </a>
                    ))}
                  </p>
                </li>
              </ul>
              <ul className="mt-6 space-y-2 border-t border-line pt-5 font-mono text-sm text-slate">
                {site.guarantees.map((g) => (
                  <li key={g}>— {g}</li>
                ))}
              </ul>
            </div>

            <div className="reveal mt-6">
              <h2 className="font-display text-h3 font-bold">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="oct-cut-sm flex h-9 w-9 shrink-0 items-center justify-center bg-ink font-mono text-sm font-bold text-cream">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{s.title}</span>
                      <span className="mt-1 block leading-relaxed text-slate">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 leading-relaxed text-slate">
                Still deciding? Read the{" "}
                <Link href="/client-stories/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                  client stories
                </Link>{" "}
                or check{" "}
                <Link href="/pricing/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                  pricing
                </Link>{" "}
                first. Both are written to answer the questions people ask on
                the call.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
