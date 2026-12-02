"use client";

import Image from "next/image";
import { useState } from "react";
import type { WorkVideoItem } from "@/lib/assets";
import { trackPortfolioEvent } from "./analytics";

export function ProjectVideo({
  video,
  slug,
  title,
  playLabel,
}: {
  video: WorkVideoItem;
  slug: string;
  title: string;
  playLabel: string;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface">
      {active ? (
        <video
          className="h-full w-full object-cover"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={video.poster ?? undefined}
          aria-label={title}
        >
          {video.sources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
          {video.captions.map((c) => (
            <track
              key={c.srclang}
              kind="captions"
              src={c.src}
              srcLang={c.srclang}
              label={c.label}
            />
          ))}
        </video>
      ) : (
        <button
          type="button"
          className="group relative flex h-full w-full items-center justify-center text-left focus-visible:outline-accent"
          aria-label={`${playLabel}: ${title}`}
          onClick={() => {
            setActive(true);
            trackPortfolioEvent("project_video_play", { slug });
          }}
        >
          {video.poster ? (
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(min-width: 1120px) 1120px, 100vw"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
            />
          ) : null}
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-bg/75 via-bg/20 to-transparent"
          />
          <span className="relative z-10 inline-flex items-center gap-2.5 rounded-full border border-border bg-bg/90 px-4 py-2.5 text-sm font-medium text-fg shadow-md backdrop-blur-sm transition-colors group-hover:border-accent/50 group-hover:text-accent">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4 text-accent"
            >
              <path d="M8 5.14v14l11-7-11-7Z" />
            </svg>
            {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
