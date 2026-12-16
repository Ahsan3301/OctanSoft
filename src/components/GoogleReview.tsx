import type { ClientStory } from "@/content/testimonials";

const avatarTones = ["#00174D", "#1A4FB0", "#3F2BB5", "#0B2D7A", "#46566D"];

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function toneOf(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return avatarTones[h % avatarTones.length];
}

export function ReviewAvatar({ name, size = 44 }: { name: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, background: toneOf(name), fontSize: size * 0.36 }}
    >
      {initialsOf(name)}
    </span>
  );
}

export function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function StarRow() {
  return (
    <span className="inline-flex gap-0.5 text-[#FBBC04]" role="img" aria-label="Rated 5 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

/** A written Google review: reviewer first, as Google shows it, then the text. */
export function GoogleReview({ story }: { story: ClientStory }) {
  const meta = [story.role, story.country].filter(Boolean).join(" · ");
  return (
    <article
      id={story.slug}
      className="rv mb-6 flex break-inside-avoid scroll-mt-28 flex-col rounded-2xl border border-[#dfe5ee] bg-white p-6 shadow-[0_1px_2px_rgba(0,23,77,0.04)] sm:p-7"
    >
      <header className="flex items-center gap-3">
        <ReviewAvatar name={story.name} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[16px] font-semibold leading-tight text-[#27272b]">{story.name}</h3>
          {meta && <p className="mt-0.5 truncate text-[13px] text-[#5d5c68]">{meta}</p>}
        </div>
        <GoogleMark />
      </header>
      <div className="mt-4">
        <StarRow />
      </div>
      <blockquote className="mt-3 text-[16px] leading-[1.6] text-[#27272b]">{story.quote}</blockquote>
    </article>
  );
}

/**
 * The Google reviews wall (client stories page).
 * Left: the rating summary, pinned on desktop. Right: the longest review as a feature,
 * then the rest. Every review is shown in full; short ones get larger type so they hold their space.
 */
export function GoogleReviewsWall({ reviews }: { reviews: ClientStory[] }) {
  const sorted = [...reviews].sort((a, b) => b.quote.length - a.quote.length);
  const [lead, ...rest] = sorted;
  if (!lead) return null;
  const meta = (s: ClientStory) => [s.role, s.company ?? s.country].filter(Boolean).join(", ");
  const Who = ({ s }: { s: ClientStory }) => (
    <footer className="gr-who">
      <ReviewAvatar name={s.name} size={40} />
      <span className="gr-id">
        <b>{s.name}</b>
        {meta(s) && <span>{meta(s)}</span>}
      </span>
      <span className="gr-src"><GoogleMark size={16} /> Google</span>
    </footer>
  );
  return (
    <div className="gr-wall">
      <aside className="gr-sum">
        <GoogleMark size={30} />
        <p className="gr-score">5.0</p>
        <StarRow />
        <p className="gr-count">{reviews.length} reviews on Google. Every one five stars.</p>
        <p className="gr-note">Shown in full, exactly as written, including the short ones.</p>
        <a className="gr-ask" href="#verify">How to check them yourself <span aria-hidden="true">↓</span></a>
      </aside>
      <div className="gr-list">
        <article id={lead.slug} className="gr-card gr-lead">
          <StarRow />
          <p className="gr-pull">“{lead.pullQuote}”</p>
          <blockquote>{lead.quote}</blockquote>
          <Who s={lead} />
        </article>
        <div className="gr-grid">
          {rest.map((s) => (
            <article key={s.slug} id={s.slug} className={`gr-card${s.quote.length < 140 ? " gr-short" : ""}`}>
              <StarRow />
              <blockquote>“{s.quote}”</blockquote>
              <Who s={s} />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
