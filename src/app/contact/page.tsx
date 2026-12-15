import Image from "next/image";
import { Horizon } from "@/components/v5/Horizon";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/SocialIcon";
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

const link = "font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline";
const direct = "inline-block py-1.5 text-lg font-semibold text-white underline decoration-line-2 decoration-2 underline-offset-4 hover:text-cyan hover:decoration-cyan";
const label = "text-sm text-steel";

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

      {/* HERO + FORM */}
      <section className="relative overflow-hidden bg-hero hz-host" data-hz="contact">
        <Horizon id="contact" />
        <Image src="/images/bg/edge-alt.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
          <p className="rise kicker">Contact</p>
          <h1 className="font-display rise rise-1 mt-5 max-w-5xl text-h1 font-semibold tracking-[-0.03em] text-white">
            Tell us what you are <span className="g">building.</span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-[#c6d2e6]">
            A few lines is enough. We reply within one working day with next steps, or an honest no
            if we are not the right fit. NDA first if you want it.
          </p>

          <div className="rise rise-3 mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            <ContactForm />
            <aside className="cut bg-deep p-6 [--cut:28px] sm:p-9">
              <h2 className="font-display text-h3 font-semibold text-white">Direct lines</h2>
              <ul className="mt-6 space-y-5">
                <li>
                  <p className={label}>Email</p>
                  <a href={`mailto:${site.email}`} className={direct}>{site.email}</a>
                </li>
                <li>
                  <p className={label}>WhatsApp</p>
                  <a href={site.whatsapp} target="_blank" rel="noreferrer" className={direct}>Chat on WhatsApp</a>
                  <p className="text-sm text-muted">Fastest for a quick question.</p>
                </li>
                {site.phones.map((p) => (
                  <li key={p.href}>
                    <p className={label}>Phone</p>
                    <a href={p.href} className={direct}>{p.label}</a>
                  </li>
                ))}
                <li>
                  <p className={label}>Studio</p>
                  <p className="text-lg font-semibold text-white">{site.address}</p>
                  <p className="text-sm text-muted">Hours overlap Europe, the Gulf and US mornings.</p>
                </li>
                <li>
                  <p className={label}>Elsewhere</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-1">
                    {site.socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-2 font-semibold text-blue underline-offset-4 hover:text-cyan hover:underline">
                        <SocialIcon label={s.label} className="h-4 w-4 shrink-0" />
                        {s.label}
                      </a>
                    ))}
                  </p>
                </li>
              </ul>
              <ul className="mt-7 space-y-2 border-t border-line pt-6 text-sm text-muted">
                {site.guarantees.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span className="text-cyan" aria-hidden="true">+</span>
                    {g}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="bg-pale">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-[120px]">
          <p className="reveal kicker">Next</p>
          <h2 className="reveal font-display mt-4 max-w-3xl text-h2 font-semibold tracking-[-0.025em] text-[#27272b]">What happens next.</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="reveal cut bg-white p-6 [--cut:20px] sm:p-9">
                <span className="font-display text-4xl font-semibold text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-5 text-xl font-semibold text-[#27272b]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-[#5d5c68]">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-10 max-w-3xl leading-relaxed text-[#5d5c68]">
            Still deciding? Read the{" "}
            <Link href="/client-stories/" className={`${link} inline-block py-2`}>client stories</Link>{" "}
            or check{" "}
            <Link href="/pricing/" className={`${link} inline-block py-2`}>pricing</Link>{" "}
            first. Both are written to answer the questions people ask on the call.
          </p>
        </div>
      </section>
    </>
  );
}
