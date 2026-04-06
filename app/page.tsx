import Link from "next/link";
import { ClientLogos } from "@/components/client-logos";
import { HomeServiceIconCards } from "@/components/home-service-icons";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";

const stats = [
  { value: "$10M+", label: "in ad spend managed" },
  { value: "200+", label: "clients partnered with" },
  { value: "4.1×", label: "avg. ROAS lift (90 days)" },
];

export default function HomePage() {
  return (
    <>
      {/* Full-width hero */}
      <section className="relative w-full overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(14,165,233,0.22),transparent)]" />
        <div className="pointer-events-none absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-accent-orange/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Full-service digital agency
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            We Grow Brands Online
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
            SEO, paid ads, social, content, and web design—one senior team aligned
            on the metrics that matter: revenue, efficiency, and lasting growth.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex rounded-lg bg-accent-orange px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent-orange/30 transition hover:bg-accent-orange-hover"
            >
              Get a Free Strategy Call
            </Link>
          </div>
        </div>
      </section>

      {/* Services preview — 6 icon cards */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight">Services</h2>
        <p className="mt-3 max-w-2xl text-muted">
          From discovery to scale—we build the systems, creative, and reporting
          your team needs to win in market.
        </p>
        <div className="mt-12">
          <HomeServiceIconCards />
        </div>
        <div className="mt-10 text-center sm:text-left">
          <Link
            href="/services"
            className="text-sm font-semibold text-accent-bright hover:underline"
          >
            View all services →
          </Link>
        </div>
      </section>

      {/* Social proof — client logos */}
      <section className="border-y border-white/10 bg-navy-900/30 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ClientLogos />
        </div>
      </section>

      {/* Results / stats bar */}
      <section className="border-b border-white/10 bg-navy-900/60 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {stats.map((s) => (
            <div key={s.value} className="text-center">
              <p className="text-3xl font-bold text-accent-bright sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials carousel */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight">What clients say</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted">
          Real feedback from marketing and revenue leaders—we measure ourselves on
          outcomes and relationships, not slide decks.
        </p>
        <div className="mt-12 max-w-3xl mx-auto">
          <TestimonialsCarousel />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-white/10 bg-gradient-to-br from-navy-900 to-navy-950 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-accent/30 bg-navy-800/40 p-8 text-center sm:p-12 sm:text-left">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready for a growth plan you can execute?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted sm:mx-0">
              Book a free strategy call—no pitch deck required. We’ll review your
              goals and tell you honestly where we can help.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white hover:bg-accent-orange-hover"
            >
              Get a Free Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
