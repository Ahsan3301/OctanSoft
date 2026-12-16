import type { ClientStory } from "@/content/testimonials";
import { googleProfile } from "@/content/testimonials";
import { ReviewText } from "./ReviewText";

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

function StarRow({ partial = 5 }: { partial?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`Rated ${partial} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, partial - i));
        return (
          <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
            <defs>
              <linearGradient id={`st${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="#FBBC04" />
                <stop offset={`${fill * 100}%`} stopColor="#DADCE0" />
              </linearGradient>
            </defs>
            <path fill={`url(#st${i}-${Math.round(fill * 100)})`} d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        );
      })}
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
 * Google reviews, laid out the way Google shows them: the business summary card with the
 * real rating and a link to the profile, then review cards with avatar, date, stars and the
 * full text (long ones fold behind "More", as on Google).
 */
export function GoogleReviewsWall({ reviews }: { reviews: ClientStory[] }) {
  const order = [...reviews].sort((a, b) => b.quote.length - a.quote.length);
  return (
    <div className="gg">
      <div className="gg-biz">
        <div className="gg-biz-l">
          <GoogleMark size={34} />
          <div>
            <p className="gg-biz-name">OctanSoft</p>
            <p className="gg-biz-rate">
              <b>{googleProfile.rating}</b>
              <StarRow partial={Number(googleProfile.rating)} />
              <span>{googleProfile.count} Google reviews</span>
            </p>
          </div>
        </div>
        <div className="gg-biz-r">
          <a className="gg-btn gg-btn-p" href={googleProfile.url} target="_blank" rel="noopener noreferrer">See all reviews on Google</a>
          <a className="gg-btn" href={googleProfile.url} target="_blank" rel="noopener noreferrer">Write a review</a>
        </div>
      </div>
      <div className="gg-rows">
        {[order.filter((_, i) => i % 2 === 0), order.filter((_, i) => i % 2 === 1)].map((row, r) => (
          <div key={r} className={`gg-row${r ? " rev" : ""}`}>
            <div className="gg-track">
              {[0, 1, 2, 3].map((k) => row.map((s) => (
          <article key={`${k}-${s.slug}`} id={k === 0 ? s.slug : undefined} className="gg-card" aria-hidden={k > 0 ? true : undefined}>
            <header className="gg-head">
              <ReviewAvatar name={s.name} size={40} />
              <div className="gg-who">
                <b>{s.name}</b>
                <span>{[s.role, s.country].filter(Boolean).join(", ") || "Google review"}</span>
              </div>
              <GoogleMark size={18} />
            </header>
            <p className="gg-meta"><StarRow />{s.date && <span>{s.date}</span>}</p>
            <ReviewText text={s.quote} name={s.name} />
          </article>
              )))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
