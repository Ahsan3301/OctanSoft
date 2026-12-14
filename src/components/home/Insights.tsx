import Link from "next/link";

export function Insights() {
  return (
    <section className="ins dark" id="insights">
      <div className="wrap">
        <div className="work-head rv">
          <div>
            <span className="kicker">Insights</span>
            <h2 style={{ marginTop: 16 }}>Notes from <b className="g">live builds.</b></h2>
          </div>
          <Link className="tlink" href="/insights/">All insights →</Link>
        </div>
        <div className="igrid">
          <Link className="post cut rv" href="/insights/custom-website-vs-template-website/">
            <span className="sec">Guide · 8 min</span>
            <h3>Custom website vs template website: which is better for your business?</h3>
            <p>What you actually pay for, and when a template is the right call.</p>
            <span className="tlink">Read the guide →</span>
          </Link>
          <div className="post soon cut rv"><span className="sec">Coming soon</span><h3>What a fixed-price build really includes</h3></div>
          <div className="post soon cut rv"><span className="sec">Coming soon</span><h3>White-label without the awkward client calls</h3></div>
        </div>
      </div>
    </section>
  );
}
