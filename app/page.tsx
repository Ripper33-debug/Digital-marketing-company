import Link from "next/link";

const capabilities = [
  { title: "SEO & organic", desc: "Technical fixes, content clusters, and authority builds that compound." },
  { title: "Paid search & social", desc: "Google and Meta campaigns tuned to CAC, LTV, and pipeline—not clicks." },
  { title: "Social & community", desc: "Calendars, creatives, and community management that sound human." },
  { title: "Content & creative", desc: "Narratives, landing pages, and assets your sales team actually uses." },
  { title: "Web design & build", desc: "Fast, accessible sites that turn traffic into qualified conversations." },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-accent-orange/15 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Full-service digital agency
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Bold strategy.{" "}
            <span className="text-accent-bright">Relentless execution.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            We’re Lumen Digital—a team obsessed with SEO, paid media, social,
            content, and web experiences that move revenue. No fluff. No
            black-box reporting.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-orange/30 transition hover:bg-accent-orange-hover"
            >
              Book a strategy call
            </Link>
            <Link
              href="/case-studies"
              className="rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition hover:border-accent/50 hover:bg-white/10"
            >
              See results
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-navy-900/50 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { k: "4.1×", v: "avg. ROAS lift in first 90 days" },
            { k: "120+", v: "campaigns launched annually" },
            { k: "24/7", v: "reporting & always-on optimisations" },
          ].map((s) => (
            <div key={s.k} className="text-center sm:text-left">
              <p className="text-3xl font-bold text-accent-bright">{s.k}</p>
              <p className="mt-1 text-sm text-muted">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight">Everything growth, under one roof</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Pick a lane or run the full stack—we align channels, creative, and analytics so every dollar has a job.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li
              key={c.title}
              className="rounded-xl border border-white/10 bg-surface/80 p-6 transition hover:border-accent/40"
            >
              <h3 className="font-semibold text-foreground">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.desc}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center sm:text-left">
          <Link
            href="/services"
            className="text-sm font-semibold text-accent-bright hover:underline"
          >
            Explore all services →
          </Link>
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-br from-navy-900 to-navy-950 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-accent/30 bg-navy-800/40 p-8 sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to outgrow the competition?
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              Tell us what you’re selling, where you’re stuck, and what “winning” looks like—we’ll map the fastest path there.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white hover:bg-accent-orange-hover"
            >
              Start the conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
