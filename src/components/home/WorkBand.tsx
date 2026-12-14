import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/work";

// v4 marquee labels (short sector tags), keyed by project slug.
const marquee: [string, string][] = [
  ["gobi-overland", "Platform"],
  ["arlington-auto-care", "Automotive"],
  ["summerland-pools", "Home services"],
  ["ironclad-cases", "E-commerce"],
  ["allexir-365-health", "Health"],
  ["callvix", "SaaS"],
  ["forkis", "Staffing"],
  ["odeeo", "Ad tech"],
  ["eaglesight-foundations", "Home services"],
  ["one-click-bookkeeping", "Finance"],
  ["camille-cares", "Care"],
  ["osobniasistent", "Concierge"],
];
const shortName: Record<string, string> = {
  "allexir-365-health": "Allexir 365",
  "eaglesight-foundations": "Eagle Sight",
  "camille-cares": "Camille Comfort Care",
};

const cases = [
  { slug: "gobi-overland", sec: "Platform · US", name: "Gobi Overland", text: "A network that recruits operators and hubs while explorers discover it." },
  { slug: "arlington-auto-care", sec: "Automotive · Texas", name: "Arlington Auto Care", text: "A repair-shop site built around one thing: the booking button." },
  { slug: "ironclad-cases", sec: "E-commerce · Industrial", name: "Ironclad Cases", text: "Built for considered, high-value orders, not cart volume." },
];

export function WorkBand() {
  const items = marquee.flatMap(([slug, label]) => {
    const p = projects.find((x) => x.slug === slug);
    return p ? [{ slug, label, name: shortName[slug] ?? p.name }] : [];
  });
  return (
    <section className="work dark" id="work">
      <div className="wrap work-head rv">
        <div>
          <span className="kicker">Selected work</span>
          <h2 style={{ marginTop: 16 }}>12 products. <b className="g">Zero templates.</b></h2>
        </div>
        <Link className="tlink" href="/work/">View all projects →</Link>
      </div>
      <div className="hm-marquee">
        {[0, 1].map((copy) =>
          items.map((it) => (
            <Link
              key={`${copy}-${it.slug}`}
              className="mq-item cut"
              href={`/work/${it.slug}/`}
              aria-hidden={copy === 1 ? true : undefined}
              tabIndex={copy === 1 ? -1 : undefined}
            >
              <Image className="cut" src={`/images/work/${it.slug}.webp`} alt={copy === 0 ? it.name : ""} width={1280} height={1600} sizes="340px" />
              <span>{it.name}<em>{it.label}</em></span>
            </Link>
          )),
        )}
      </div>
      <div className="wrap">
        <div className="cases">
          {cases.map((c) => (
            <Link key={c.slug} className="case cut rv" href={`/work/${c.slug}/`}>
              <div className="im"><Image src={`/images/work/${c.slug}.webp`} alt="" width={1280} height={800} sizes="(max-width: 1024px) 90vw, 400px" /></div>
              <div className="bd">
                <span className="sec">{c.sec}</span>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <span className="tlink">Read the case study →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
