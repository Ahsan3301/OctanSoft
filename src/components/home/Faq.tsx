import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/seo";

export const homeFaqs = [
  { q: "How do you price a project?", a: "After a free scoping call we send a fixed price and timeline in writing. That price doesn't change unless you add scope, and we tell you the cost before any extra work starts." },
  { q: "Who owns the code and the accounts?", a: "You do, from the first commit. Repositories, hosting and domains are set up in your name." },
  { q: "How do we work across timezones?", a: "We overlap your morning for calls and send a written changelog every Friday with the staging link." },
  { q: "Do you work with agencies under NDA?", a: "Yes. NDA first, our name never appears, and IP transfers cleanly at handover." },
  { q: "What happens after launch?", a: "A 30-day fix window is included. After that, monthly care plans cover updates, backups and small changes." },
];

export function Faq() {
  return (
    <section className="hm-faq">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [faqSchema(homeFaqs)] }} />
      <div className="wrap fgrid">
        <aside className="founder cut rv">
          <span className="kicker">From the founder</span>
          <q>We quote one price, show you staging in week one and hand over everything we build. That&apos;s the whole pitch.</q>
          <div className="by"><span className="ph cut">HT</span><div><b>Huzaifah Tajamul</b>Founder, OctanSoft</div></div>
        </aside>
        <div className="rv">
          <h2 style={{ marginBottom: 34 }}>Questions, <b className="g">answered.</b></h2>
          {homeFaqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
