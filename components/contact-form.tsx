"use client";

import { useState } from "react";
import { formspreeEndpoint } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm({ copy }: { copy: LocaleCopy }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(form: HTMLFormElement): FieldErrors {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const text = String(data.get("message") ?? "").trim();
    const next: FieldErrors = {};
    if (!name) next.name = copy.contact.nameRequired;
    if (!email) next.email = copy.contact.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = copy.contact.emailInvalid;
    }
    if (!text) next.message = copy.contact.messageRequired;
    return next;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

    setStatus("sending");
    setMessage(copy.contact.sending);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("form-error");
      setStatus("success");
      setMessage(copy.contact.success);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(copy.contact.error);
    }
  }

  const field =
    "w-full rounded-lg border border-border bg-surface px-3 py-3 text-base text-fg outline-none focus:border-accent";

  return (
    <form className="grid gap-5" onSubmit={onSubmit} noValidate>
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
          {copy.contact.name}
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={field}
        />
        {errors.name ? (
          <p id="contact-name-error" className="text-sm text-red-500">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium">
          {copy.contact.email}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={field}
        />
        {errors.email ? (
          <p id="contact-email-error" className="text-sm text-red-500">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium">
          {copy.contact.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`resize-y ${field}`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="text-sm text-red-500">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex min-h-11 items-center justify-self-start rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg disabled:opacity-60"
      >
        {status === "sending" ? copy.contact.sending : copy.contact.send}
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
