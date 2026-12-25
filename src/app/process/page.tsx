import Link from "next/link";
import { IpCta, IpHead, IpHero, V4Page } from "@/components/v4/svc-parts";
import { StageTrack } from "@/components/v5/StageTrack";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { process } from "@/content/services";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Our Process | OctanSoft",
  description:
    "Four stages, a staging link from the first build week, weekly demos and a fixed price in week one. See exactly how OctanSoft runs website and product builds.",
  path: "/process/",
});

const deliverables: Record<string, string[]> = {
  Discovery: [
    "Written scope with pages, features and exclusions spelled out",
    "Fixed price and dated plan, signed before build starts",
    "Content checklist: what we need from you, and by when",
  ],
  Design: [
    "Wireframes for every key page or screen",
    "Full design in your brand, reviewed live on a call",
    "Design files handed over in your account, not locked in ours",
  ],
  Build: [
    "Staging URL you can open any day, updated as we build",
    "Weekly demo call and a written changelog after it",
    "Forms, analytics and SEO wiring tested before launch, not after",
  ],
  Optimise: [
    "Launch checklist: speed, schema, redirects, Search Console",
    "30-day fix window for anything the launch shakes loose",
    "Recorded walkthrough so your team can edit the site without us",
  ],
};

const tracks = [
  {
    label: "Marketing sites",
    title: "About four weeks",
    body: "Discovery and design overlap in week one. Build runs weeks two to four on a staging link. Launch includes speed checks, schema, redirects and a walkthrough. Most delays come from content arriving late, so the checklist goes out on day one.",
    href: "/services/website-development/",
    cta: "Website development",
  },
  {
    label: "Web apps & SaaS MVPs",
    title: "Two to four months",
    body: "Discovery scopes the smallest version worth charging for. Build proceeds in weekly demo cycles: auth, billing, dashboard, admin. You see working software every week, not a reveal at the end.",
    href: "/services/saas-mvp-development/",
    cta: "SaaS & MVP development",
  },
];

const talk = [
  "Weekly demo: working software, not status theatre",
  "Written changelog after every demo",
  "Same-day notice if anything slips, with the new date",
  "Our hours overlap the UK and the UAE, and mornings in the USA and Canada",
];

export default function ProcessPage() {
  return (
    <V4Page>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Process", path: "/process/" },
            ]),
          ],
        }}
      />

      <IpHero
        kicker="Process"
        title="Four stages. You always know"
        accent="which one you are in."
        lead="No black box, no silent weeks. Every stage ends with something you can open, read or click, and the price is fixed before the build begins."
      >
        <div className="ctas">
          <Link href="/contact/" className="btn btn-grad cut">
            Book a call <span className="arr">→</span>
          </Link>
          <Link href="/pricing/" className="btn btn-white cut">
            See pricing
          </Link>
        </div>
      </IpHero>

      <section className="ip-sec ip-deep dark" style={{ paddingTop: 100 }}>
        <div className="wrap">
          <StageTrack>
            {process.map((p, i) => (
              <li key={p.stage} className="ip-stage cut rv">
                <div>
                  <span className="num">{i + 1}</span>
                  <h2>{p.stage}</h2>
                  <p className="when">{p.when}</p>
                </div>
                <p style={{ fontSize: 18 }}>{p.detail}</p>
                <div className="rec">
                  <p>You receive</p>
                  <ul className="ip-tick">
                    {(deliverables[p.stage] ?? []).map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </StageTrack>
        </div>
      </section>

      <section className="ip-sec ip-pale">
        <div className="wrap">
          <IpHead
            kicker="Timelines"
            title={<>Sites move in weeks. <b className="g">Products move in months.</b></>}
            sub="The stages stay the same. The clock changes. Here is the honest version of both."
          />
          <div className="ip-grid ip-g2">
            {tracks.map((t) => (
              <article key={t.label} className="ip-track cut rv">
                <span className="kicker">{t.label}</span>
                <h3>{t.title}</h3>
                <p className="b">{t.body}</p>
                <Link href={t.href} className="tlink">
                  {t.cta} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-sec ip-white" style={{ paddingBottom: 120 }}>
        <div className="wrap ip-2col eq">
          <div>
            <IpHead
              kicker="Communication"
              title={<>One named person, <b className="g">answering you.</b></>}
              sub="A shared Slack or WhatsApp channel, a weekly demo call, and a staging URL that stays live. Your project manager knows the build end to end, so you never chase a shared inbox."
            />
            <ul className="ip-tick rv" style={{ marginTop: 32 }}>
              {talk.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rv">
            <h2>The boring promises <b className="g">that hold.</b></h2>
            <ul className="ip-rows" style={{ marginTop: 32 }}>
              {[...site.guarantees, "You own the code, designs and repository from the first commit"].map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            <p style={{ marginTop: 24 }}>
              Hear how that felt from the client side on the{" "}
              <Link href="/client-stories/" className="tlink">
                client stories page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <IpCta
        guarantees={false}
        variant="card"
        title="Start with stage one."
        lead="A scoping call and a written scope cost you nothing. You leave knowing the price, the timeline and whether we are the right team."
      />
    </V4Page>
  );
}
