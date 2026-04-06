import Link from "next/link";
import { HomeServiceIconCards } from "@/components/home-service-icons";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";

const stats = [
  { value: "$15M+", label: "in Ad Spend Managed" },
  { value: "200+", label: "Clients Served" },
  { value: "3.8×", label: "Average ROAS" },
  { value: "98%", label: "Client Retention Rate" },
];

const howItWorks = [
  {
    title: "Audit",
    body: "We analyze your current marketing and identify your biggest growth opportunities.",
  },
  {
    title: "Strategy",
    body: "We build a custom, data-driven plan tailored to your goals and budget.",
  },
  {
    title: "Launch",
    body: "We execute across the right channels and hit the ground running.",
  },
  {
    title: "Scale",
    body: "We optimize continuously to maximize your ROI as you grow.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative w-full overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(14,165,233,0.22),transparent)]" />
        <div className="pointer-events-none absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-accent-orange/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            We Launch Brands Into Growth
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
            Liftoff Digital is a full-service digital marketing agency helping
            businesses of all sizes dominate online — through SEO, paid ads, social
            media, and beyond.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="inline-flex rounded-lg bg-accent-orange px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent-orange/30 transition hover:bg-accent-orange-hover"
            >
              Get a Free Strategy Call
            </Link>
            <a
              href="#results"
              className="text-sm font-semibold text-accent-bright hover:underline"
            >
              See Our Results ↓
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy-900/40 py-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-base font-medium leading-relaxed text-foreground/90 sm:text-lg">
            Trusted by 150+ businesses across e-commerce, local services, and B2B
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          What we do
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Everything You Need to Grow Online
        </h2>
        <div className="mt-12">
          <HomeServiceIconCards />
        </div>
        <div className="mt-10 text-center sm:text-left">
          <Link
            href="/services"
            className="text-sm font-semibold text-accent-bright hover:underline"
          >
            Explore All Services →
          </Link>
        </div>
      </section>

      <section
        id="results"
        className="scroll-mt-28 border-y border-white/10 bg-navy-900/60 py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Results That Speak for Themselves
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.value} className="text-center">
                <p className="text-3xl font-bold text-accent-bright sm:text-4xl">{s.value}</p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Your Growth, Simplified
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-xl border border-white/10 bg-surface/60 p-6 pt-8"
            >
              <span className="absolute left-6 top-0 -translate-y-1/2 rounded-full bg-accent-orange px-3 py-1 text-xs font-bold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold text-accent-bright">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          What Our Clients Say
        </h2>
        <div className="mx-auto mt-12 max-w-3xl">
          <TestimonialsCarousel />
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-br from-navy-900 to-navy-950 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-accent/30 bg-navy-800/40 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to Take Off?</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Let&apos;s build a marketing strategy that actually moves the needle. Your
              first consultation is completely free.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white hover:bg-accent-orange-hover"
            >
              Book My Free Call
            </Link>
            <p className="mt-4 text-sm text-muted">
              No commitment. No pressure. Just results.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
