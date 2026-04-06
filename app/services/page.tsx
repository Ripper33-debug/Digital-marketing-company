import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SEO, Google & Meta ads, social media, content marketing, and web design—strategy, creative, and performance in one team.",
};

const services = [
  {
    title: "SEO & organic growth",
    points: [
      "Technical audits, Core Web Vitals, and crawl hygiene",
      "Keyword strategy, on-page optimisation, and internal linking",
      "Content programs and digital PR for sustainable rankings",
    ],
  },
  {
    title: "Paid media — Google & Meta",
    points: [
      "Search, Shopping, Performance Max, and remarketing structures",
      "Meta ascension funnels with creative testing at scale",
      "Clear targets: CAC, MER, pipeline—no vanity dashboarding",
    ],
  },
  {
    title: "Social media management",
    points: [
      "Channel strategy, editorial calendars, and community engagement",
      "Short-form video and static packs aligned to brand voice",
      "Influencer and UGC coordination when it fits the plan",
    ],
  },
  {
    title: "Content marketing",
    points: [
      "Messaging frameworks, pillar pages, and lifecycle email",
      "Sales-enablement assets: one-pagers, decks, case formats",
      "Editorial QA so every piece earns its place in search and sales",
    ],
  },
  {
    title: "Web design & development",
    points: [
      "Brand-forward UX and high-converting landing experiences",
      "Fast Next.js builds with accessibility and SEO baked in",
      "Ongoing CRO: tests, heatmaps, and structured experiments",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Services
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Full-service, without the baggage
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Whether you need one discipline or the whole go-to-market engine, we plug in
        with senior strategists who still spend time in the accounts.
      </p>

      <div className="mt-16 space-y-10">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="rounded-2xl border border-white/10 bg-surface/60 p-8 sm:p-10"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="text-xs font-mono text-accent">0{i + 1}</span>
                <h2 className="mt-2 text-2xl font-bold">{s.title}</h2>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-orange" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-accent/40 bg-navy-900/80 p-8 text-center sm:text-left">
        <p className="font-semibold text-foreground">Not sure where to start?</p>
        <p className="mt-2 text-sm text-muted">
          We’ll audit your funnel and recommend the highest-leverage work first.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-accent-bright"
        >
          Request a consult
        </Link>
      </div>
    </div>
  );
}
