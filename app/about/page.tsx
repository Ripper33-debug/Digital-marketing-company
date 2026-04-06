import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Liftoff Digital—marketers, strategists, and creatives obsessed with your growth.",
};

const values = [
  {
    title: "Results Over Vanity",
    body: "Impressions don't pay the bills. We focus on metrics that actually matter — leads, sales, and revenue growth.",
  },
  {
    title: "Transparency Always",
    body: "No jargon, no hidden fees, no mystery reports. You'll always know exactly what we're doing and why.",
  },
  {
    title: "Strategy First",
    body: "We don't throw tactics at the wall. Every move we make is grounded in data and aligned with your goals.",
  },
  {
    title: "Partnership Mindset",
    body: "We treat your business like our own. Your wins are our wins — and we're in this together for the long haul.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        We&apos;re Liftoff Digital.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        A team of marketers, strategists, and creatives obsessed with one thing: your
        growth.
      </p>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold">Our Story</h2>
        <p className="mt-4 text-muted leading-relaxed">
          Liftoff Digital was built on a simple belief — that great marketing
          shouldn&apos;t be reserved for companies with massive budgets. Whether
          you&apos;re a scrappy startup or a scaling brand, you deserve a strategy
          that&apos;s smart, data-driven, and built for real results.
        </p>
        <p className="mt-4 text-muted leading-relaxed">
          We started as a small team with big ambitions, and we&apos;ve grown
          alongside our clients ever since. Today, we manage millions in ad spend, run
          campaigns across dozens of industries, and wake up every day motivated by
          the same thing: helping businesses take off.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-bold">Our Values</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {values.map((v) => (
            <li
              key={v.title}
              className="rounded-xl border border-white/10 bg-surface/50 p-6"
            >
              <h3 className="font-semibold text-accent-bright">{v.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 rounded-2xl border border-accent/30 bg-navy-900/60 p-8 sm:p-10">
        <h2 className="text-xl font-bold sm:text-2xl">
          Let&apos;s Build Something Great Together.
        </h2>
        <Link
          href="/contact"
          className="mt-6 inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white hover:bg-accent-orange-hover"
        >
          Book a Free Strategy Call
        </Link>
      </div>
    </div>
  );
}
