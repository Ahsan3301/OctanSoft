import Link from "next/link";

/**
 * "Why OctanSoft": an honest side-by-side of the three ways a brand usually
 * gets a site built. The middle column is ours; ticks fill in row by row as
 * the table scrolls into view.
 */
const rows = [
  { k: "Price", free: "Hourly, open-ended", us: "Fixed, in writing before work starts", big: "Fixed, with change fees" },
  { k: "Who you talk to", free: "The developer, when free", us: "A named project manager", big: "An account manager" },
  { k: "Seeing progress", free: "At the end", us: "Live staging link from week one", big: "At milestone reviews" },
  { k: "Team behind it", free: "One person", us: "Designers, developers and QA", big: "A full team" },
  { k: "Code and hosting", free: "Often in their accounts", us: "Yours from the first commit", big: "Varies by contract" },
  { k: "After launch", free: "Best effort", us: "30-day fix window included", big: "Paid retainer" },
  { k: "Typical site budget", free: "$800 to $2,000", us: "From $2,400", big: "$15,000 and up" },
];

export function Timezones() {
  return (
    <section className="cmp dark" id="process">
      <div className="wrap">
        <div className="cmp-head rv">
          <div>
            <span className="kicker">Why OctanSoft</span>
            <h2 style={{ marginTop: 16 }}>Agency standards.<br /><b className="g">Without the agency bill.</b></h2>
          </div>
          <p className="sub">Most brands weigh three options: a freelancer, a big agency, or a studio like ours. Here is how they compare on the things that decide whether a project goes well.</p>
        </div>

        <div className="cmp-table rv" role="table" aria-label="Freelancer, OctanSoft and big agency compared">
          <div className="cmp-row cmp-cols" role="row">
            <span role="columnheader" className="cmp-k" />
            <span role="columnheader" className="cmp-c">Freelancer</span>
            <span role="columnheader" className="cmp-c cmp-us">
              <b>OctanSoft</b>
            </span>
            <span role="columnheader" className="cmp-c">Big agency</span>
          </div>
          {rows.map((r, i) => (
            <div key={r.k} className="cmp-row" role="row" style={{ ["--i" as string]: i }}>
              <span role="rowheader" className="cmp-k">{r.k}</span>
              <span role="cell" className="cmp-c" data-who="Freelancer">{r.free}</span>
              <span role="cell" className="cmp-c cmp-us" data-who="OctanSoft">
                <i aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </i>
                {r.us}
              </span>
              <span role="cell" className="cmp-c" data-who="Big agency">{r.big}</span>
            </div>
          ))}
          <div className="cmp-row cmp-foot" role="row">
            <span className="cmp-k" />
            <span className="cmp-c" />
            <span className="cmp-c cmp-us">
              <Link className="btn btn-grad" href="/contact/">Get a fixed quote <span className="arr">→</span></Link>
            </span>
            <span className="cmp-c" />
          </div>
        </div>
        <p className="cmp-note rv">Freelancer and agency columns describe typical market ranges, not any specific company.</p>
      </div>
    </section>
  );
}
