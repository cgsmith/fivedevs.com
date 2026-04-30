"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const recipient = "chris@fivedevs.com";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = `New project inquiry from ${name || "site visitor"}`;
    const lines = [
      `Name: ${name}`,
      `Reply-to: ${email}`,
      company ? `Company: ${company}` : null,
      "",
      message,
    ].filter(Boolean);
    const body = lines.join("\n");
    const href =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  const inputBase =
    "w-full rounded-lg border border-line bg-cream-soft px-4 py-3 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            Your name
          </span>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputBase}
            placeholder="Jane Doe"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            Email
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputBase}
            placeholder="jane@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink-soft">
          Company <span className="text-muted">(optional)</span>
        </span>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className={inputBase}
          placeholder="Acme Co."
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink-soft">
          What&rsquo;s the project?
        </span>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputBase} resize-y`}
          placeholder="A few sentences on what's broken or what you'd like to build."
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-ink-soft"
        >
          Send message &rarr;
        </button>
        <p className="text-sm text-muted">
          Opens in your email client.
        </p>
      </div>
    </form>
  );
}
