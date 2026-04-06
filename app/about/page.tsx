import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Lumen Digital—strategists, media buyers, creatives, and engineers working as one senior team.",
};

const values = [
  {
    title: "Transparency",
    body: "You see the work, the waste, and the wins. Slack us anytime; we don’t hide behind account layers.",
  },
  {
    title: "Velocity",
    body: "Weekly ship cycles. Creative refreshes before fatigue hits. Roadmaps tied to revenue dates.",
  },
  {
    title: "Craft",
    body: "Design, copy, and code that reflect your brand—never cookie-cutter templates with your logo pasted on.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        About
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        We’re operators, not pitch decks
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Lumen Digital started when a cluster of freelance strategists got tired of
        handing good ideas to agencies that couldn’t execute. Today we’re a
        distributed team across strategy, paid, organic, creative, and engineering—
        built for brands that want senior talent without the holding-company tax.
      </p>

      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-xl font-bold">How we’re different</h2>
          <p className="mt-4 text-muted">
            No junior bench “learning on your dime.” Every engagement is led by
            people who’ve grown eight-figure brands and fixed broken attribution
            more times than they can count. We scope honestly, say no when we’re
            not the fit, and measure ourselves on outcomes you care about.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-surface/70 p-8">
          <p className="text-sm font-semibold text-accent">At a glance</p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
              <dt className="text-muted">Founded</dt>
              <dd className="font-medium">2019</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
              <dt className="text-muted">Team</dt>
              <dd className="font-medium">Fully senior &amp; specialist-led</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
              <dt className="text-muted">Home bases</dt>
              <dd className="font-medium">Remote-first, US &amp; EU hours</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Engagements</dt>
              <dd className="font-medium">Retainers &amp; fixed-scope launches</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl font-bold">What we won’t compromise</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {values.map((v) => (
            <li
              key={v.title}
              className="rounded-xl border border-white/10 bg-surface/50 p-6"
            >
              <h3 className="font-semibold text-accent-bright">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16">
        <Link
          href="/contact"
          className="inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white hover:bg-accent-orange-hover"
        >
          Work with us
        </Link>
      </div>
    </div>
  );
}
