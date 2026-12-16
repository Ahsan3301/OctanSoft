import Image from "next/image";
import Link from "next/link";
import { Horizon } from "@/components/v5/Horizon";
import { Dawn } from "@/components/v5/Dawn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { members, roles } from "@/content/team";

export const metadata = pageMetadata({
  title: "Team | OctanSoft",
  description:
    "Meet the OctanSoft team: a small professional team of designers, developers and project managers building websites, web apps and SaaS for clients in the USA, UK, Canada and the UAE.",
  path: "/team/",
});

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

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
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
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
            <h2 id="tm-people">Faces you will work with</h2>
            <ul className="tm-grid">
              {members.map((m) => (
                <li key={m.name} className="tm-card">
                  <div className="tm-av">
                    {m.photo ? <Image src={m.photo} alt={m.name} width={480} height={480} /> : <span aria-hidden="true">{initials(m.name)}</span>}
                  </div>
                  <h3>{m.name}</h3>
                  <p className="tm-role">{m.role}</p>
                  {m.bio && <p className="tm-bio">{m.bio}</p>}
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

      <Dawn title="Meet the team on a call." lead="Tell us what you are building. The people who would build it reply within one working day." />
    </>
  );
}
