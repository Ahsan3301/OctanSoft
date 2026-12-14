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
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="rise max-w-3xl">
            <Kicker>404, page not found</Kicker>
            <h1 className="font-display mt-5 text-h1 font-semibold tracking-[-0.03em] text-white">
              That page is not here. <span className="g">The good ones are.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lead leading-relaxed text-[#c6d2e6]">
              The link may be old, or the address mistyped. Our old WordPress
              URLs redirect to their new homes, so if you arrived from a search
              result, one of these paths will land you in the right place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-grad cut">
                Back to home <span className="arr">→</span>
              </Link>
              <Link href="/contact/" className="btn btn-white cut">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-pale">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-[120px]">
          <nav aria-label="Recovery links">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group cut block h-full bg-white p-6 [--cut:18px] transition-colors hover:bg-navy">
                    <span className="font-display flex items-center justify-between text-xl font-semibold text-[#27272b] group-hover:text-white">
                      {l.label}
                      <span aria-hidden="true" className="text-blue transition-transform group-hover:translate-x-1">&rarr;</span>
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-[#5d5c68] group-hover:text-[#c6d2e6]">{l.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
