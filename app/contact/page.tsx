import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Liftoff Digital—tell us about your business and goals. We’ll reach out within one business day.",
};

const agency = {
  name: "Liftoff Digital",
  cityState: "Your City, State",
  email: "hello@liftoffdigital.com",
  phoneDisplay: "(555) 000-0000",
  phoneHref: "tel:+15550000000",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Let&apos;s Talk Growth.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Tell us about your business and goals — we&apos;ll put together a custom
        strategy and reach out within 1 business day.
      </p>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
        <aside className="rounded-2xl border border-white/10 bg-surface/50 p-8">
          <h2 className="text-lg font-semibold">{agency.name}</h2>
          <ul className="mt-8 space-y-6 text-sm">
            <li>
              <span className="text-muted" aria-hidden>
                📧{" "}
              </span>
              <a
                href={`mailto:${agency.email}`}
                className="font-medium text-accent-bright hover:underline"
              >
                {agency.email}
              </a>
            </li>
            <li>
              <span className="text-muted" aria-hidden>
                📞{" "}
              </span>
              <a
                href={agency.phoneHref}
                className="font-medium text-accent-bright hover:underline"
              >
                {agency.phoneDisplay}
              </a>
            </li>
            <li className="text-muted">
              <span aria-hidden>📍 </span>
              <span className="text-foreground/90">{agency.cityState}</span>
            </li>
          </ul>
        </aside>

        <div className="rounded-2xl border border-white/10 bg-surface/60 p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Send a message</h2>
          <p className="mt-2 text-sm text-muted">
            Connect this form to your CRM or automation when you&apos;re ready.
          </p>
          <ContactForm />
        </div>
      </div>

      <section
        id="calendar"
        className="mt-16 rounded-2xl border border-white/10 bg-navy-900/50 p-8 text-center sm:p-10"
      >
        <h2 className="text-xl font-bold">Prefer to talk now?</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          Book a time directly on our calendar — no back and forth.
        </p>
        <a
          href="https://calendly.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex text-sm font-semibold text-accent-bright hover:underline"
        >
          Schedule a Call →
        </a>
      </section>
    </div>
  );
}
