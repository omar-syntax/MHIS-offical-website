"use client";

import { useState, type FormEvent } from "react";

import { siteContent } from "@/lib/constants/site";

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 font-ui text-sm text-ink outline-none transition focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand-soft";

type ContactEmailFormState = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const initialState: ContactEmailFormState = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactEmailForm() {
  const [form, setForm] = useState<ContactEmailFormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const recipient = siteContent.email;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Could not send your message right now.");
      }

      setStatus("success");
      setForm(initialState);
    } catch (submitError) {
      setStatus("error");
      setError(submitError instanceof Error ? submitError.message : "Could not send your message right now.");
    }
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div>
        <h2 className="font-display text-[clamp(30px,3vw,42px)] font-normal leading-tight text-ink">Email the school</h2>
        <p className="mt-3 font-ui text-sm leading-7 text-ink-muted">
          Send your message directly to {recipient} from this page.
        </p>
      </div>

      <div className="grid gap-4">
        <label className="grid gap-2 font-ui text-sm text-ink" htmlFor="contact-full-name">
          Full name
          <input
            id="contact-full-name"
            required
            value={form.fullName}
            onChange={(event) => setForm({ ...form, fullName: event.target.value })}
            className={inputClass}
            autoComplete="name"
          />
        </label>

        <label className="grid gap-2 font-ui text-sm text-ink" htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className={inputClass}
            autoComplete="email"
          />
        </label>

        <label className="grid gap-2 font-ui text-sm text-ink" htmlFor="contact-phone">
          Phone number
          <input
            id="contact-phone"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            className={inputClass}
            autoComplete="tel"
          />
        </label>

        <label className="grid gap-2 font-ui text-sm text-ink" htmlFor="contact-subject">
          Subject
          <input
            id="contact-subject"
            value={form.subject}
            onChange={(event) => setForm({ ...form, subject: event.target.value })}
            className={inputClass}
            placeholder="How can we help?"
          />
        </label>

        <label className="grid gap-2 font-ui text-sm text-ink" htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            required
            rows={6}
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            className={inputClass}
            placeholder="Tell us how we can help."
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-xl bg-brand px-5 py-3 font-ui text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
      </div>

      {status === "success" ? (
        <p className="font-ui text-sm leading-6 text-brand">Your message was sent successfully.</p>
      ) : null}
      {status === "error" ? (
        <p className="font-ui text-sm leading-6 text-red-700" role="alert">{error}</p>
      ) : null}
    </form>
  );
}
