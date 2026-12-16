"use client";

import { useState } from "react";

/** Review text as Google shows it: long reviews fold to a few lines behind "More". */
export function ReviewText({ text }: { text: string }) {
  const long = text.length > 280;
  const [open, setOpen] = useState(false);
  return (
    <div className="gg-text">
      <p className={long && !open ? "is-clamped" : undefined}>{text}</p>
      {long && (
        <button type="button" className="gg-more" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Less" : "More"}
        </button>
      )}
    </div>
  );
}
