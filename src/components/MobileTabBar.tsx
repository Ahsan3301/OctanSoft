"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const iconProps = {
  width: 23,
  height: 23,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const icons: Record<string, ReactNode> = {
  home: (
    <svg {...iconProps}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  ),
  work: (
    <svg {...iconProps}>
      <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
    </svg>
  ),
  stories: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5v7l6-3.5z" fill="currentColor" stroke="none" />
    </svg>
  ),
  menu: (
    <svg {...iconProps}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  ),
  phone: (
    <svg {...iconProps} width={24} height={24}>
      <path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  ),
};

type Tab = { label: string; href: string; icon: string };

const tabs: Tab[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Work", href: "/work/", icon: "work" },
  { label: "Stories", href: "/client-stories/", icon: "stories" },
];

/**
 * App-style bottom tab bar for phones and small tablets: Home, Work,
 * a raised Contact action in the centre, Stories, and Menu (opens the
 * header sheet). Hidden on desktop, where the top nav takes over.
 */
export function MobileTabBar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const tabClass = (active: boolean) =>
    `flex min-h-[56px] flex-col items-center justify-center gap-1 pt-1.5 transition-transform active:scale-95 ${
      active ? "text-cream" : "text-cream/55"
    }`;

  const iconWrap = (active: boolean, icon: string) => (
    <span
      className={`oct-cut-sm flex h-8 w-12 items-center justify-center transition-colors ${
        active ? "chip-gold" : ""
      }`}
    >
      {icons[icon]}
    </span>
  );

  const labelClass = "font-condensed text-[10px] font-bold uppercase tracking-[0.12em] max-[360px]:text-[9px] max-[360px]:tracking-[0.05em]";

  return (
    <nav
      aria-label="App navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink-line bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 items-end px-2 [&>*]:min-w-0">
        {tabs.slice(0, 2).map((t) => (
          <Link
            key={t.href}
            href={t.href}
            aria-current={isActive(t.href) ? "page" : undefined}
            className={tabClass(isActive(t.href))}
          >
            {iconWrap(isActive(t.href), t.icon)}
            <span className={labelClass}>{t.label}</span>
          </Link>
        ))}

        <Link
          href="/contact/"
          aria-label="Contact us"
          aria-current={isActive("/contact/") ? "page" : undefined}
          className="flex min-h-[56px] flex-col items-center justify-start pt-1 transition-transform active:scale-95"
        >
          <span className="chip-gold oct-cut-sm -mt-6 flex h-14 w-14 items-center justify-center ring-4 ring-ink">
            {icons.phone}
          </span>
          <span className={`${labelClass} mt-1 ${isActive("/contact/") ? "text-cream" : "text-cream/55"}`}>
            Contact
          </span>
        </Link>

        <Link
          href={tabs[2].href}
          aria-current={isActive(tabs[2].href) ? "page" : undefined}
          className={tabClass(isActive(tabs[2].href))}
        >
          {iconWrap(isActive(tabs[2].href), tabs[2].icon)}
          <span className={labelClass}>{tabs[2].label}</span>
        </Link>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => window.dispatchEvent(new CustomEvent("octan:toggle-menu"))}
          className={tabClass(false)}
        >
          {iconWrap(false, "menu")}
          <span className={labelClass}>Menu</span>
        </button>
      </div>
    </nav>
  );
}
