import Image from "next/image";
import Link from "next/link";

const cards = [
  { cls: "a1", num: "01 · BRANDS", h: "You've outgrown the template.", p: "A custom site or app your team can run without calling a developer for every change.", cta: "Start a project →", href: "/contact/" },
  { cls: "a2", num: "02 · AGENCIES", h: "You sell it. We build it, quietly.", p: "Senior developers under your name, in your tools, with an NDA signed first.", cta: "Partner with us →", href: "/services/white-label-development/" },
  { cls: "a3", num: "03 · FOUNDERS", h: "You need an MVP, not a pitch deck.", p: "From first sketch to paying users in weekly slices you can test as they land.", cta: "Scope my MVP →", href: "/services/saas-mvp-development/" },
];

export function Audiences() {
  return (
    <section className="aud" id="agencies">
      <div className="wrap">
        <div className="center rv">
          <span className="kicker">Who we work with</span>
          <h2 style={{ marginTop: 16 }}>Built for people who <b className="g">ship.</b></h2>
        </div>
        <div className="agrid">
          {cards.map((c) => (
            <div key={c.cls} className={`acard ${c.cls} cut rv`}>
              <span className="num">{c.num}</span>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
              <Link className="tlink" href={c.href}>{c.cta}</Link>
              <Image className="ghost" src="/images/brand/logo-mark-transparent.webp" alt="" width={400} height={400} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
