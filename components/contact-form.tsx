"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";
import { trackPortfolioEvent } from "./analytics";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm({
  contact,
  locale,
  endpoint,
}: {
  contact: LocaleCopy["contact"];
  locale: Locale;
  endpoint: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const inFlightRef = useRef(false);
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  function validate(form: HTMLFormElement): FieldErrors {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const text = String(data.get("message") ?? "").trim();
    const next: FieldErrors = {};
    if (!name) next.name = contact.nameRequired;
    if (!email) next.email = contact.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = contact.emailInvalid;
    }
    if (!text) next.message = contact.messageRequired;
    return next;
  }

  function clearFieldError(field: keyof FieldErrors) {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlightRef.current || status === "sending") return;

    const form = event.currentTarget;
    const honeypot = (
      form.elements.namedItem("company") as HTMLInputElement | null
    )?.value;
    if (honeypot) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = form.querySelector<HTMLElement>(
        nextErrors.name
          ? "#contact-name"
          : nextErrors.email
            ? "#contact-email"
            : "#contact-message",
      );
      first?.focus();
      first?.scrollIntoView({ block: "center", inline: "nearest" });
      return;
    }

    inFlightRef.current = true;
    setStatus("sending");
    setMessage(contact.sending);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) {
        setStatus("error");
        setMessage(contact.error);
        return;
      }
      setStatus("success");
      setMessage(contact.success);
      form.reset();
      setErrors({});
      trackPortfolioEvent("contact_submit_success", { locale });
    } catch {
      setStatus("error");
      setMessage(contact.networkError);
    } finally {
      clearTimeout(timeoutId);
      inFlightRef.current = false;
    }
  }

  const field =
    "w-full rounded-lg border border-border bg-surface px-3 py-3 text-base text-fg outline-none focus:border-accent";

  return (
    <form
      className="grid gap-5"
      onSubmit={onSubmit}
      noValidate
      data-hydrated={hydrated ? "true" : "false"}
    >
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      />
      <div className="grid gap-1.5">
        <label htmlFor="contact-name" className="text-sm font-medium">
          {contact.name}
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={field}
          onChange={() => clearFieldError("name")}
        />
        {errors.name ? (
          <p id="contact-name-error" className="text-sm text-red-500">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium">
          {contact.email}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={field}
          onChange={() => clearFieldError("email")}
        />
        {errors.email ? (
          <p id="contact-email-error" className="text-sm text-red-500">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium">
          {contact.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`resize-y ${field}`}
          onChange={() => clearFieldError("message")}
        />
        {errors.message ? (
          <p id="contact-message-error" className="text-sm text-red-500">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button
        type={hydrated ? "submit" : "button"}
        disabled={status === "sending"}
        className="mt-1 inline-flex min-h-11 items-center justify-self-start rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg disabled:opacity-60"
      >
        {status === "sending" ? contact.sending : contact.send}
      </button>
      <p
        className={`min-h-5 text-sm font-medium ${
          status === "error" ? "text-red-500" : "text-accent"
        }`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
