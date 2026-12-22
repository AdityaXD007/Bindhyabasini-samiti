"use client";

import { useState, type FormEvent } from "react";
import { PUBLIC_API_BASE } from "@/lib/api";
import type { Dictionary } from "@/lib/dictionaries";

interface ContactFormProps {
  dict: Dictionary;
}

export function ContactForm({ dict }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorText("");
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = dict.contact.validationName;
    if (!email.trim() && !phone.trim()) nextErrors.email = dict.contact.validationContact;
    if (message.trim().length < 10) nextErrors.message = dict.contact.validationMessage;
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus("error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${PUBLIC_API_BASE}/api/v1/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      if (res.status === 201) {
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
        setWebsite("");
        return;
      }

      if (res.status === 429) {
        setStatus("error");
        setErrorText(dict.contact.rateLimitError);
        return;
      }

      const body = (await res.json().catch(() => null)) as Record<string, unknown> | null;
      if (body && typeof body === "object") {
        const parsed: Record<string, string> = {};
        for (const [k, v] of Object.entries(body)) {
          if (Array.isArray(v) && v.length > 0) parsed[k] = String(v[0]);
          else if (typeof v === "string") parsed[k] = v;
        }
        setFieldErrors(parsed);
      }
      setStatus("error");
      setErrorText(dict.contact.genericError);
    } catch {
      setStatus("error");
      setErrorText(dict.contact.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border-2 border-green-700/40 bg-green-50 p-6 text-ink"
      >
        <h3 className="font-serif text-xl font-bold text-green-900">{dict.contact.successTitle}</h3>
        <p className="mt-2 text-base text-green-950">{dict.contact.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {errorText && (
        <div
          role="alert"
          className="rounded-md border border-crimson bg-crimson-soft px-4 py-3 text-base text-crimson font-medium"
        >
          {errorText}
        </div>
      )}

      {/* Honeypot field: hidden from human visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-base font-medium text-ink mb-1.5">
          {dict.contact.nameLabel}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink min-h-[48px]"
        />
        {fieldErrors.name && <p className="mt-1 text-sm text-crimson">{fieldErrors.name}</p>}
      </div>

      <p className="text-sm text-ink-muted">{dict.contact.contactMethodHint}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-base font-medium text-ink mb-1.5">
            {dict.contact.emailInputLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink min-h-[48px]"
          />
          {fieldErrors.email && <p className="mt-1 text-sm text-crimson">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-base font-medium text-ink mb-1.5">
            {dict.contact.phoneInputLabel}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink min-h-[48px]"
          />
          {fieldErrors.phone && <p className="mt-1 text-sm text-crimson">{fieldErrors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-base font-medium text-ink mb-1.5">
          {dict.contact.subjectLabel}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={150}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink min-h-[48px]"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-base font-medium text-ink mb-1.5">
          {dict.contact.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-ink"
        />
        {fieldErrors.message && <p className="mt-1 text-sm text-crimson">{fieldErrors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center rounded-md bg-crimson px-6 py-3 text-base font-semibold text-white hover:bg-crimson-dark disabled:opacity-60 min-h-[48px]"
      >
        {submitting ? dict.contact.submitting : dict.contact.submitButton}
      </button>
    </form>
  );
}
