import Image from "next/image";
import Link from "next/link";

const chips = [
  { cls: "c1", slug: "gobi-overland", name: "Gobi Overland" },
  { cls: "c2", slug: "arlington-auto-care", name: "Arlington Auto Care" },
  { cls: "c3", slug: "summerland-pools", name: "Summerland Pools" },
  { cls: "c4", slug: "ironclad-cases", name: "Ironclad Cases" },
];

export function Hero() {
  return (
    <section className="hero dark">
      <div className="wrap hero-grid">
        <div>
          <span className="badge rv">
            <span className="gl">G</span>
            <span className="stars">★★★★★</span> 5.0 from every Google review
          </span>
          <h1 className="rv">
            Websites &amp; software
            <br />
            <span className="g">built to ship.</span>
          </h1>
          <p className="lead rv">
            WordPress sites, custom web apps and SaaS for brands that outgrew templates, and the white-label team
            behind agencies. One fixed price, written down before we start.
          </p>
          <div className="ctas rv">
            <Link className="btn btn-grad cut" href="/work/">
              See our work <span className="arr">→</span>
            </Link>
            <Link className="btn btn-white cut" href="/contact/">
              Get a fixed quote
            </Link>
          </div>
          <div className="trust rv">
            <span>Staging link from week 1</span>
            <span>You own the code</span>
            <span>Named project manager</span>
          </div>
        </div>
        <div className="stage">
          <div className="orbit" />
          {chips.map((c, i) => (
            <figure key={c.slug} className={`chip ${c.cls} cut`}>
              <Image
                className="cut"
                src={`/images/work/${c.slug}.webp`}
                alt=""
                width={1280}
                height={800}
                sizes="(max-width: 1024px) 40vw, 240px"
                priority={i < 2}
              />
              <span>{c.name}</span>
            </figure>
          ))}
          <div className="mark">
            <Image
              src="/images/mark/mark-onnavy-1.webp"
              alt="The OctanSoft mark in navy anodised aluminium"
              width={1200}
              height={1200}
              sizes="(max-width: 1024px) 460px, 600px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
