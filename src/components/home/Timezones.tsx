import { Clocks } from "./Clocks";

const feats = [
  { ic: "PM", h: "A named project manager", p: "One person who knows your build, not a ticket queue." },
  { ic: "$", h: "Fixed price, in writing", p: "Agreed before work starts. It doesn't move after you sign." },
  { ic: "W1", h: "Staging from week one", p: "Watch it get built. Nothing is saved up for a big reveal." },
  { ic: "</>", h: "You own the code", p: "Repo and hosting in your name from the first commit." },
];

export function Timezones() {
  return (
    <section className="tz dark" id="process">
      <div className="wrap">
        <div className="center rv">
          <span className="kicker">Lahore to your timezone</span>
          <h2 style={{ marginTop: 16 }}>Your day ends. <b className="g">Ours ships.</b></h2>
          <p className="sub">We overlap your mornings for calls and build while you sleep, so most feedback is answered by the time you&apos;re back at your desk.</p>
        </div>
        <Clocks />
        <div className="feats">
          {feats.map((f) => (
            <div key={f.h} className="feat cut rv">
              <div className="ic cut">{f.ic}</div>
              <h3>{f.h}</h3>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
