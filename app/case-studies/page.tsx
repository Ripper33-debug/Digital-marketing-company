import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected wins across SEO, paid media, social, content, and web—real metrics, anonymised where needed.",
};

const cases = [
  {
    name: "B2B SaaS — pipeline sprint",
    tag: "Google & Meta",
    summary:
      "Restructured search and remarketing, refreshed offer-led landing pages, and cut blended CAC by 38% in one quarter.",
    metrics: [
      { label: "SQLs", value: "+62%" },
      { label: "CAC", value: "−38%" },
      { label: "Payback", value: "4.1 mo" },
    ],
  },
  {
    name: "DTC lifestyle — organic + paid",
    tag: "SEO & paid social",
    summary:
      "Technical SEO cleanup, content hub launch, and Meta creative testing cadence that tripled non-brand revenue contribution.",
    metrics: [
      { label: "Organic rev.", value: "+121%" },
      { label: "MER", value: "2.8×" },
      { label: "New keywords", value: "Top 10 for 840" },
    ],
  },
  {
    name: "Regional services brand",
    tag: "Local SEO & web",
    summary:
      "New Next.js site, local schema, and review flywheel—dominant map pack presence in four new metros within six months.",
    metrics: [
      { label: "Map actions", value: "+214%" },
      { label: "Calls", value: "+89%" },
      { label: "LCP", value: "1.2s" },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Case studies
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Results we stand behind
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        A sample of engagements across paid, organic, social, and web. Names
        anonymised where contracts require it—we’re happy to share specifics on a
        call.
      </p>

      <ul className="mt-16 space-y-10">
        {cases.map((c) => (
          <li
            key={c.name}
            className="rounded-2xl border border-white/10 bg-surface/60 p-8 sm:p-10"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-bright">
                {c.tag}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold">{c.name}</h2>
            <p className="mt-3 max-w-3xl text-muted">{c.summary}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              {c.metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-white/10 bg-navy-950/50 p-4">
                  <dt className="text-xs uppercase tracking-wider text-muted">{m.label}</dt>
                  <dd className="mt-1 text-2xl font-bold text-accent-orange">{m.value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <div className="mt-16 rounded-xl border border-white/10 bg-navy-900/80 p-8 text-center">
        <p className="font-semibold">Want a teardown of your funnel?</p>
        <p className="mt-2 text-sm text-muted">
          We’ll tell you what we’d fix first—no obligation.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white hover:bg-accent-orange-hover"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
