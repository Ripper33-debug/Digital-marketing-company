import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Lumen Digital—SEO, paid media, social, content, and web. Book a strategy call or send a message.",
};

const agency = {
  name: "Lumen Digital",
  addressLines: ["1200 Market Street", "Suite 400", "San Francisco, CA 94103"],
  email: "hello@lumendigital.example",
  phone: "+1 (415) 555-0142",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Contact
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Let’s grow your brand
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Share a few details and we’ll follow up within one business day. Prefer to
        talk? Call or email us directly using the information below.
      </p>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
        <aside className="rounded-2xl border border-white/10 bg-surface/50 p-8">
          <h2 className="text-lg font-semibold">{agency.name}</h2>
          <address className="mt-6 not-italic text-sm text-muted leading-relaxed">
            {agency.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${agency.email}`}
                  className="font-medium text-accent-bright hover:underline"
                >
                  {agency.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Phone</dt>
              <dd className="mt-1">
                <a
                  href="tel:+14155550142"
                  className="font-medium text-accent-bright hover:underline"
                >
                  {agency.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Hours</dt>
              <dd className="mt-1 text-foreground/90">
                Monday–Friday, 9am–6pm PT
              </dd>
            </div>
          </dl>
        </aside>

        <div className="rounded-2xl border border-white/10 bg-surface/60 p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Request a strategy call</h2>
          <p className="mt-2 text-sm text-muted">
            Lead capture form—connect the submit handler to your stack when ready.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
