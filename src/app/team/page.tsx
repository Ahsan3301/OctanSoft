import Image from "next/image";
import Link from "next/link";
import { Horizon } from "@/components/v5/Horizon";
import { Dawn } from "@/components/v5/Dawn";
import { SocialIcon } from "@/components/SocialIcon";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { members, roles } from "@/content/team";

export const metadata = pageMetadata({
  title: "Team | OctanSoft",
  description:
    "Meet the OctanSoft team: ten people across WordPress, Shopify, Odoo, custom development, CRM and SEO, building websites, web apps and SaaS for clients in the USA, UK, Canada and the UAE.",
  path: "/team/",
});

const initials = (n: string) => n.split(" ").map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("");

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Team", path: "/team/" }])],
        }}
      />

      <section className="relative overflow-hidden bg-hero hz-host" data-hz="team">
        <Horizon id="team" />
        <div className="relative wrap py-16 sm:py-24">
          <p className="rise kicker">Team</p>
          <h1 className="font-display rise rise-1 mt-5 max-w-4xl text-h1 font-semibold tracking-[-0.03em] text-white">
            The people who build your project.
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-[#c6d2e6]">
            A small professional team: design, development, testing and project management under one roof.
            The people you meet on the first call are the people who ship your build.
          </p>
        </div>
      </section>

      <div className="v5 tm">
        <figure className="tm-photo wrap">
          <Image
            src="/images/brand/team-office.webp"
            alt="The OctanSoft team at work in the studio"
            width={1400}
            height={583}
            sizes="(max-width: 1240px) 100vw, 1180px"
            priority
          />
        </figure>

        <section className="tm-sec" aria-labelledby="tm-people">
          <div className="wrap">
            <div className="tm-headrow">
              <h2 id="tm-people">Faces you will work with</h2>
              <p>Ten people across WordPress, Shopify, Odoo, custom development, CRM and SEO.</p>
            </div>
            <ul className="tm-crew">
              {members.map((m, i) => (
                <li key={m.name} className={`tm-p${i === 0 ? " is-lead" : ""}${m.lead ? " is-co" : ""}`}>
                  <div className="tm-portrait">
                    {m.photo ? (
                      <Image src={m.photo} alt={m.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px" />
                    ) : (
                      <span className="tm-mono" aria-hidden="true">{initials(m.name)}</span>
                    )}
                    {i === 0 && !m.photo && (
                      <blockquote className="tm-quote">
                        “We quote one price, show you staging in week one and hand over everything we build. That&apos;s the whole pitch.”
                      </blockquote>
                    )}
                  </div>
                  <div className="tm-cap">
                    <h3>{m.name}</h3>
                    <p className="tm-role">{m.role}</p>
                    {m.focus && <p className="tm-focus">{m.focus}</p>}
                    {m.bio && <p className="tm-bio">{m.bio}</p>}
                    {m.linkedin && (
                      <a className="tm-li" href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}>
                        <SocialIcon label="LinkedIn" className="h-4 w-4" /> LinkedIn
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="tm-sec tm-dark" aria-labelledby="tm-roles">
          <div className="wrap">
            <h2 id="tm-roles">Who works on your build</h2>
            <p className="tm-lead">Every project draws on the same disciplines. Smaller sites need fewer of them; platforms need all six.</p>
            <ul className="tm-roles">
              {roles.map((r) => (
                <li key={r.role}>
                  <h3>{r.role}</h3>
                  <p>{r.does}</p>
                </li>
              ))}
            </ul>
            <p className="tm-facts">
              <span><b>1500+</b> websites delivered</span>
              <span><b>4</b> markets: USA, UK, Canada, UAE</span>
              <span><b>24h</b> reply promise</span>
            </p>
            <p className="tm-join">Want to join us? <Link href="/careers/">See careers</Link></p>
          </div>
        </section>
      </div>

      <Dawn variant="card" title="Meet the team on a call." lead="Tell us what you are building. The people who would build it reply within one working day." />
    </>
  );
}
