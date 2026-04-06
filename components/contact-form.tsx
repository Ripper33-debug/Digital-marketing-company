"use client";

import { useState } from "react";

const inputClass =
  "mt-2 w-full rounded-lg border border-white/15 bg-navy-950/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form id="lead-form" onSubmit={handleSubmit} className="mt-8 space-y-6">
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-foreground">
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          required
          autoComplete="name"
          className={inputClass}
          placeholder="Alex Morgan"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
          placeholder="you@company.com"
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground">
            Phone Number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            placeholder="(555) 000-0000"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-foreground">
            Company Name
          </label>
          <input
            id="company"
            name="company"
            required
            autoComplete="organization"
            className={inputClass}
            placeholder="Acme Inc."
          />
        </div>
      </div>
      <div>
        <label htmlFor="budget" className="block text-sm font-medium text-foreground">
          Monthly Marketing Budget
        </label>
        <select
          id="budget"
          name="budget"
          className={inputClass}
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select a range
          </option>
          <option value="under-1k">Under $1,000</option>
          <option value="1k-3k">$1,000 – $3,000</option>
          <option value="3k-7500">$3,000 – $7,500</option>
          <option value="7500-15k">$7,500 – $15,000</option>
          <option value="15k-plus">$15,000+</option>
        </select>
      </div>
      <div>
        <label htmlFor="challenge" className="block text-sm font-medium text-foreground">
          What&apos;s your biggest marketing challenge?
        </label>
        <textarea
          id="challenge"
          name="challenge"
          required
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="Tell us what's not working, what you've tried, and what success looks like."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-accent-orange py-3 text-sm font-semibold text-white shadow-lg shadow-accent-orange/25 transition hover:bg-accent-orange-hover sm:w-auto sm:px-8"
      >
        Send My Message →
      </button>
      <p className="text-sm italic text-muted">
        We typically respond within 1 business day. No spam, ever.
      </p>
      {sent && (
        <p className="text-sm text-accent-bright" role="status">
          Thanks—this demo form doesn&apos;t post anywhere yet. Connect it to your API,
          Formspree, or CRM to capture leads.
        </p>
      )}
    </form>
  );
}
