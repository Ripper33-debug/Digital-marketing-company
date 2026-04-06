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
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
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
            className={inputClass}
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
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-foreground">
            Company name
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
          Monthly budget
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
          <option value="under-5k">Under $5,000 / month</option>
          <option value="5k-10k">$5,000 – $10,000 / month</option>
          <option value="10k-25k">$10,000 – $25,000 / month</option>
          <option value="25k-50k">$25,000 – $50,000 / month</option>
          <option value="50k-plus">$50,000+ / month</option>
          <option value="not-sure">Not sure yet</option>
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
          className={`${inputClass} resize-y`}
          placeholder="Goals, timeline, channels you’re considering—whatever helps us prepare for your call."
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
          Thanks—this demo form doesn’t post anywhere yet. Connect it to your API,
          Formspree, or CRM to capture leads.
        </p>
      )}
    </form>
  );
}
