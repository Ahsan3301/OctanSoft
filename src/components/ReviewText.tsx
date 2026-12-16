"use client";

import { useRef } from "react";

/** Review text clamped to the card; long reviews open in full in a dialog. */
export function ReviewText({ text, name }: { text: string; name: string }) {
  const long = text.length > 200;
  const dlg = useRef<HTMLDialogElement>(null);
  return (
    <div className="gg-text">
      <p>{text}</p>
      {long && (
        <>
          <button type="button" className="gg-more" onClick={() => dlg.current?.showModal()}>
            Read full review
          </button>
          <dialog ref={dlg} className="gg-dlg" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
            <div className="gg-dlg-in">
              <p className="gg-dlg-name">{name}</p>
              <p className="gg-dlg-stars" aria-label="Rated 5 out of 5">★★★★★</p>
              <p className="gg-dlg-text">{text}</p>
              <button type="button" className="gg-btn gg-btn-p" onClick={() => dlg.current?.close()}>Close</button>
            </div>
          </dialog>
        </>
      )}
    </div>
  );
}
