"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className="mt-2 w-full rounded-lg border border-white/15 bg-navy-950/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none ring-accent/0 transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            placeholder="Alex Morgan"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-white/15 bg-navy-950/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-foreground">
          Company
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          className="mt-2 w-full rounded-lg border border-white/15 bg-navy-950/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          placeholder="Optional"
        />
      </div>
      <div>
        <label htmlFor="interest" className="block text-sm font-medium text-foreground">
          What do you need help with?
        </label>
        <select
          id="interest"
          name="interest"
          className="mt-2 w-full rounded-lg border border-white/15 bg-navy-950/80 px-4 py-3 text-sm text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="seo">SEO &amp; organic</option>
          <option value="paid">Paid ads (Google / Meta)</option>
          <option value="social">Social media</option>
          <option value="content">Content marketing</option>
          <option value="web">Web design / dev</option>
          <option value="full">Full-service / not sure</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-navy-950/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          placeholder="Goals, timeline, budget ballpark—whatever helps us prep."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-accent-orange py-3 text-sm font-semibold text-white shadow-lg shadow-accent-orange/25 transition hover:bg-accent-orange-hover sm:w-auto sm:px-8"
      >
        Send message
      </button>
      {sent && (
        <p className="text-sm text-accent-bright" role="status">
          Thanks—this demo form doesn’t post anywhere yet. Wire it to your API,
          Formspree, or email handler next.
        </p>
      )}
    </form>
  );
}
