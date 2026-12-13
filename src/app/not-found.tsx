import Link from "next/link";
import { Kicker } from "@/components/ui";

const links = [
  { label: "Home", href: "/", note: "Start again from the front door" },
  { label: "Work", href: "/work/", note: "Live client sites and case studies" },
  { label: "Services", href: "/services/", note: "Websites, web apps, SaaS, branding" },
  { label: "Client stories", href: "/client-stories/", note: "Named reviews from people who paid us" },
  { label: "Pricing", href: "/pricing/", note: "Starting points and fixed-price scopes" },
  { label: "Contact", href: "/contact/", note: "Tell us what you are building" },
];

export default function NotFound() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-40 sm:px-10">
        <div className="rise max-w-3xl">
          <Kicker light>404 — page not found</Kicker>
          <h1 className="font-display mt-4 text-h1 font-bold">
            That page is not here. The good ones are.
          </h1>
          <p className="mt-5 max-w-2xl text-lead leading-relaxed text-white/75">
            The link may be old, or the address mistyped. Our old WordPress
            URLs redirect to their new homes, so if you arrived from a search
            result, one of these paths will land you in the right place.
          </p>
        </div>
        <nav aria-label="Recovery links" className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="reveal oct-cut-sm border border-ink-line bg-ink-2 p-5 hover:border-signal"
            >
              <span className="font-display text-xl font-bold">{l.label}</span>
              <span className="mt-1.5 block text-[15px] leading-relaxed text-white/65">{l.note}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
