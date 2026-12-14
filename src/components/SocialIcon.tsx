/**
 * Brand glyphs for the social links, drawn in currentColor so they
 * take the surrounding text colour (cream in the footer, navy on
 * the contact page) and follow hover states for free.
 */
export function SocialIcon({
  label,
  className = "h-5 w-5",
}: {
  label: string;
  className?: string;
}) {
  if (label === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M14 21.5v-9.5h2.6l.4-3H14V7.2c0-.9.3-1.5 1.6-1.5h1.5V3.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2H8.3v3h2.6v9.5H14z" />
      </svg>
    );
  }
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <circle cx="5.34" cy="5.37" r="2.06" />
        <rect x="3.55" y="9" width="3.56" height="11.45" />
        <path d="M9.35 20.45V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35z" />
      </svg>
    );
  }
  return null;
}
