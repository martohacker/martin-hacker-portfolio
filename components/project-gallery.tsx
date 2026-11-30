"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { WorkMediaItem } from "@/lib/assets";

export function ProjectGallery({
  items,
  title,
  openLabel,
  closeLabel,
  captions,
}: {
  items: WorkMediaItem[];
  title: string;
  openLabel: string;
  closeLabel: string;
  captions?: Partial<Record<NonNullable<WorkMediaItem["labelKey"]>, string>>;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const open = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight" && index !== null) {
        setIndex((index + 1) % items.length);
      }
      if (event.key === "ArrowLeft" && index !== null) {
        setIndex((index - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, items.length]);

  if (!items.length) return null;

  const current = index !== null ? items[index] : null;

  function caption(item: WorkMediaItem) {
    if (!item.labelKey || !captions?.[item.labelKey]) return null;
    return captions[item.labelKey];
  }

  return (
    <>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {items.map((item, i) => {
          const label = caption(item);
          const isMobile = item.kind === "mobile";
          return (
            <li
              key={item.src}
              className={isMobile ? "sm:col-span-1 sm:max-w-xs" : "sm:col-span-2"}
            >
              <button
                type="button"
                className="group relative block w-full overflow-hidden rounded-xl border border-border bg-surface text-left transition-colors duration-150 hover:border-accent/40 focus-visible:outline-accent"
                onClick={() => setIndex(i)}
                aria-label={
                  label ? `${openLabel}: ${title} (${label})` : `${openLabel}: ${title}`
                }
              >
                <span
                  className="relative block w-full max-h-[70vh]"
                  style={{
                    aspectRatio: isMobile ? "9 / 16" : "16 / 9",
                  }}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes={
                      isMobile
                        ? "(min-width: 640px) 280px, 70vw"
                        : "(min-width: 1120px) 1120px, 100vw"
                    }
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </span>
                {label ? (
                  <span className="absolute bottom-3 left-3 rounded-md bg-bg/80 px-2 py-1 text-[11px] text-muted backdrop-blur-sm">
                    {label}
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="m-auto max-h-[92vh] w-[min(1100px,94vw)] rounded-2xl border border-border bg-bg p-0 text-fg shadow-2xl backdrop:bg-black/70 open:flex open:flex-col"
        aria-labelledby={titleId}
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setIndex(null);
        }}
      >
        {current ? (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <p id={titleId} className="text-sm font-medium">
                {title}
                {caption(current) ? (
                  <span className="ml-2 text-[12px] font-normal text-muted">
                    {caption(current)}
                  </span>
                ) : null}
              </p>
              <button
                type="button"
                className="rounded-lg px-2.5 py-1.5 text-sm text-muted hover:text-fg"
                onClick={() => setIndex(null)}
              >
                {closeLabel}
              </button>
            </div>
            <div className="relative max-h-[80vh] min-h-[40vh] w-full bg-surface">
              <Image
                src={current.src}
                alt={title}
                width={1600}
                height={900}
                className="mx-auto max-h-[80vh] w-auto object-contain object-top"
                sizes="94vw"
                priority
              />
            </div>
            {items.length > 1 ? (
              <div className="flex justify-between gap-3 border-t border-border px-4 py-3 text-sm">
                <button
                  type="button"
                  className="text-accent"
                  onClick={() =>
                    setIndex((index! - 1 + items.length) % items.length)
                  }
                >
                  ←
                </button>
                <span className="font-mono text-xs text-muted">
                  {index! + 1} / {items.length}
                </span>
                <button
                  type="button"
                  className="text-accent"
                  onClick={() => setIndex((index! + 1) % items.length)}
                >
                  →
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
