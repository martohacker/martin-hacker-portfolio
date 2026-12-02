"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";
import { trackPortfolioEvent } from "./analytics";

type AssistantLabels = NonNullable<LocaleCopy["assistant"]>;
type Msg = { role: "user" | "assistant"; text: string; sources?: { id: string }[] };

const MAX_TURNS_PER_CHAT = 8;

function ChatIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0 text-accent"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function AskMartin({
  assistant,
  locale,
}: {
  assistant?: AssistantLabels;
  locale: Locale;
}) {
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/chat")
      .then((r) => r.json())
      .then((data: { available?: boolean }) => {
        if (!cancelled) setAvailable(Boolean(data.available));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const userTurns = messages.filter((m) => m.role === "user").length;
  const reachedTurnCap = userTurns >= MAX_TURNS_PER_CHAT;

  async function send(text: string, labels: AssistantLabels) {
    const message = text.trim();
    if (!message || loading || reachedTurnCap) return;
    setError("");
    setLoading(true);
    const history = messages.slice(-6).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    trackPortfolioEvent("assistant_query", { locale });
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, message, history }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || labels.error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: String(data.answer || ""),
          sources: data.sources,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : labels.error);
    } finally {
      setLoading(false);
    }
  }

  if (!available || !assistant) return null;
  const a = assistant;

  return (
    <>
      <button
        type="button"
        className="fixed z-40 inline-flex items-center gap-2 rounded-full border border-border bg-surface text-sm font-medium text-fg shadow-sm transition-colors hover:border-accent/40 focus-visible:outline-accent bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] p-2.5 sm:px-3.5 sm:py-2.5"
        onClick={() => {
          setOpen(true);
          trackPortfolioEvent("assistant_open", { locale });
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={a.launcher}
      >
        <ChatIcon />
        <span className="hidden sm:inline">{a.launcher}</span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-2 sm:items-center sm:justify-end sm:p-6"
          style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex w-full max-w-[min(28rem,100%)] flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-2xl"
            style={{
              maxHeight: "min(720px, calc(100dvh - 1rem - env(safe-area-inset-bottom)))",
            }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border px-3 py-3 sm:px-4">
              <div className="min-w-0">
                <h2 id={titleId} className="text-sm font-medium">
                  {a.title}
                </h2>
                <p className="mt-1 text-xs text-muted">{a.lead}</p>
              </div>
              <button
                type="button"
                className="shrink-0 rounded-lg p-1.5 text-muted hover:text-fg"
                aria-label={a.close}
                onClick={() => setOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex max-h-28 flex-wrap gap-2 overflow-y-auto border-b border-border px-3 py-2.5 sm:px-4">
              {a.suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={reachedTurnCap}
                  className="rounded-full border border-border px-2.5 py-1 text-left text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-fg disabled:opacity-50"
                  onClick={() => void send(q, a)}
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 text-sm sm:px-4 sm:py-4">
              {messages.length === 0 ? (
                <p className="text-muted">{a.empty}</p>
              ) : (
                messages.map((m, i) => (
                  <div
                    key={`${m.role}-${i}`}
                    className={
                      m.role === "user"
                        ? "ml-6 rounded-xl bg-accent px-3 py-2 text-accent-fg sm:ml-8"
                        : "mr-3 rounded-xl border border-border bg-surface px-3 py-2 sm:mr-4"
                    }
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                    {m.sources?.length ? (
                      <p className="mt-2 font-mono text-[10px] text-muted">
                        {a.sources}: {m.sources.map((s) => s.id).join(", ")}
                      </p>
                    ) : null}
                  </div>
                ))
              )}
              {loading ? <p className="text-xs text-muted">{a.thinking}</p> : null}
              {error ? <p className="text-xs text-red-500">{error}</p> : null}
            </div>

            <form
              className="flex gap-2 border-t border-border p-3"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input, a);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={reachedTurnCap}
                className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-accent disabled:opacity-60"
                placeholder={a.placeholder}
                maxLength={500}
                aria-label={a.placeholder}
                enterKeyHint="send"
              />
              <button
                type="submit"
                disabled={loading || reachedTurnCap}
                className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-fg disabled:opacity-60"
              >
                {a.send}
              </button>
            </form>
            <div className="flex items-center justify-between px-3 pb-3 text-[11px] text-muted sm:px-4">
              <button
                type="button"
                className="hover:text-fg"
                onClick={() => {
                  setMessages([]);
                  setError("");
                }}
              >
                {a.reset}
              </button>
              <a
                href={`/${locale}#contacto`}
                className="text-accent hover:underline"
                onClick={() => setOpen(false)}
              >
                {a.contactLink}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
