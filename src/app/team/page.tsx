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

/* Placeholder portraits: different hair, shoulders and lean so the row reads as people, not a repeat */
const hair = [
  "M69 96c-4-34 12-52 32-52s35 17 30 50c-6-16-16-24-30-24s-26 8-32 26z",
  "M66 128c-8-52 4-86 34-86s42 34 34 86c-6-10-7-26-8-42-14-2-24-8-30-16-5 10-14 16-22 18 0 16-2 30-8 40z",
  "M70 88c2-26 14-38 30-38s28 12 30 38c-8-10-18-14-30-14s-22 4-30 14z",
  "M68 98c-6-32 8-48 24-50-4-14 20-16 17-1 18 3 30 20 23 51-5-16-16-26-32-26s-27 10-32 26z",
  "M70 84c4-30 44-46 60-22 6 8 4 20 0 32-3-12-8-18-14-20-14 4-32 2-46 10z",
];
const bodies = [
  "M26 252c4-56 34-92 74-92s70 36 74 92z",
  "M34 252c0-50 26-86 66-86s66 36 66 86z",
  "M16 252c6-44 30-80 62-88h44c32 8 56 44 62 88z",
];
const tilt = ["", "translate(6 4) rotate(-2 100 200)", "translate(-5 8)", "translate(4 0) rotate(2.5 100 200)"];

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
              <p>Designers, developers and project managers under one roof. Every one of them works on client builds.</p>
            </div>
            <ul className="tm-crew">
              {members.map((m, i) => (
                <li key={`${m.role}-${i}`} className={`tm-p${i === 0 ? " is-lead" : ""}${m.placeholder ? " is-ph" : ""}`}>
                  <div className="tm-portrait">
                    {m.photo ? (
                      <Image src={m.photo} alt={m.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px" />
                    ) : (
                      <svg className="tm-sil" viewBox="0 0 200 250" aria-hidden="true">
                        <defs>
                          <radialGradient id={`rim${i}`} cx="50%" cy="38%" r="60%">
                            <stop offset="0%" stopColor="#2f7bff" stopOpacity="0.55" />
                            <stop offset="70%" stopColor="#2f7bff" stopOpacity="0" />
                          </radialGradient>
                          <linearGradient id={`body${i}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1c3a7a" />
                            <stop offset="100%" stopColor="#0a1a40" />
                          </linearGradient>
                        </defs>
                        <rect width="200" height="250" fill={`url(#rim${i})`} />
                        <g transform={tilt[i % tilt.length]} fill={`url(#body${i})`} stroke="#6ee7ff" strokeOpacity="0.4">
                          <path d={bodies[i % bodies.length]} />
                          <rect x="88" y="120" width="24" height="42" rx="10" stroke="none" />
                          <ellipse cx="100" cy="98" rx="30" ry="36" />
                          <path d={hair[i % hair.length]} fill="#2f7bff" fillOpacity="0.5" />
                        </g>
                      </svg>
                    )}
                    {i === 0 && !m.photo && (
                      <>
                        <span className="tm-mono" aria-hidden="true">{initials(m.name)}</span>
                        <blockquote className="tm-quote">
                          “We quote one price, show you staging in week one and hand over everything we build. That&apos;s the whole pitch.”
                        </blockquote>
                      </>
                    )}
                    <span className="tm-chip">{m.role}</span>
                  </div>
                  <div className="tm-cap">
                    <h3>{m.placeholder ? "Name coming soon" : m.name}</h3>
                    <p className="tm-role">{m.role}</p>
                    {m.focus && <p className="tm-focus">{m.focus}</p>}
                    {i === 0 && m.bio && <p className="tm-bio">{m.bio}</p>}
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
