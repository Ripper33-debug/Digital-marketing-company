import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a strategy call with Lumen Digital—SEO, paid media, social, content, and web projects.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Let’s build momentum
          </h1>
          <p className="mt-4 text-lg text-muted">
            Tell us what you’re trying to grow. We’ll reply within one business day
            with next steps—or a honest note if we’re not the right fit.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="text-muted">Email</dt>
              <dd>
                <a
                  href="mailto:hello@lumendigital.example"
                  className="font-medium text-accent-bright hover:underline"
                >
                  hello@lumendigital.example
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Hours</dt>
              <dd className="text-foreground/90">Mon–Fri, 9am–6pm ET (EU overlap available)</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-white/10 bg-surface/60 p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Request a call</h2>
          <p className="mt-2 text-sm text-muted">
            Replace the placeholder handler with your endpoint or form provider.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
