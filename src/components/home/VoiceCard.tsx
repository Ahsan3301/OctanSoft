"use client";

import Image from "next/image";
import { useState } from "react";
import { StoryDialog } from "@/components/FilmFacade";
import type { ClientStory } from "@/content/testimonials";

/** Homepage film card: plays the story in a dialog right here. */
export function VoiceCard({ story, line }: { story: ClientStory; line: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="vid cut rv"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`Watch client story: ${story.name}`}
        style={{ border: 0, padding: 0, cursor: "pointer", textAlign: "left", width: "100%" }}
      >
        <Image
          src={story.video?.poster ?? `/images/films/${story.slug}.webp`}
          alt=""
          width={720}
          height={1120}
          sizes="(max-width: 600px) 90vw, 300px"
        />
        <span className="pl cut" aria-hidden="true" />
        <span className="who">
          <b>{story.name}</b>
          <span>{line}</span>
        </span>
      </button>
      <StoryDialog story={story} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
