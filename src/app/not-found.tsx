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
    <section className="bg-base">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-36 sm:px-10 sm:pt-44">
        <div className="rise max-w-3xl">
          <Kicker>404, page not found</Kicker>
          <h1 className="font-display mt-4 text-h1 text-text">
            That page is not here. The good ones are.
          </h1>
          <p className="mt-6 max-w-2xl text-lead leading-relaxed text-muted">
            The link may be old, or the address mistyped. Our old WordPress
            URLs redirect to their new homes, so if you arrived from a search
            result, one of these paths will land you in the right place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary rounded-lg px-6 py-3.5 text-base">
              Back to home
            </Link>
            <Link href="/contact/" className="btn-secondary rounded-lg px-6 py-3.5 text-base">
              Contact us
            </Link>
          </div>
        </div>
        <nav aria-label="Recovery links" className="mt-16">
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {links.map((l) => (
              <li key={l.href} className="bg-base-2">
                <Link href={l.href} className="group block h-full p-6 transition-colors hover:bg-panel">
                  <span className="font-display flex items-center justify-between text-xl text-text">
                    {l.label}
                    <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-muted">{l.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
