import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SEO, paid advertising, social media, content marketing, and web design—strategy, creative, and performance in one team.",
};

const services = [
  {
    id: "seo",
    title: "SEO",
    description:
      "Earn visibility that lasts—technical excellence, intent-led content, and authority building that compound in organic search.",
    deliverables: [
      "Technical audits, Core Web Vitals, and crawl budget optimisation",
      "Keyword strategy, information architecture, and on-page optimisation",
      "Content briefs, cluster hubs, and editorial calendars tied to revenue",
      "Digital PR, link acquisition, and ongoing performance reporting",
    ],
  },
  {
    id: "paid-advertising",
    title: "Paid advertising",
    description:
      "Google and Meta campaigns structured around CAC, MER, and pipeline—not vanity clicks. Creative testing and scaling built in.",
    deliverables: [
      "Search, Shopping, Performance Max, and YouTube funnel mapping",
      "Meta prospecting, retargeting, and creative iteration loops",
      "Audience segmentation, bidding strategy, and budget governance",
      "Unified reporting with clear targets and experiment backlogs",
    ],
  },
  {
    id: "social-media",
    title: "Social media management",
    description:
      "Channels that sound like you and convert—editorial planning, community, and creative formats built for each platform.",
    deliverables: [
      "Channel strategy and monthly content calendars",
      "Short-form video, static, and carousel creative production",
      "Community management, moderation guidelines, and escalation paths",
      "Influencer and UGC coordination when it fits your growth plan",
    ],
  },
  {
    id: "content-marketing",
    title: "Content marketing",
    description:
      "Messaging and assets that feed SEO, sales, and retention—one narrative across email, web, and outbound.",
    deliverables: [
      "Brand and product messaging frameworks",
      "Pillar pages, guides, and lifecycle email programs",
      "Sales-enablement: one-pagers, decks, and case study formats",
      "Editorial QA, governance, and distribution playbooks",
    ],
  },
  {
    id: "web-design",
    title: "Web design",
    description:
      "Fast, accessible experiences that rank and convert—from landing pages to full-site redesigns in modern stacks.",
    deliverables: [
      "UX mapping, wireframes, and high-fidelity UI in your brand system",
      "Next.js builds with performance, accessibility, and SEO in mind",
      "Landing page templates and component libraries for your team",
      "CRO roadmaps: A/B tests, heatmaps, and structured experiments",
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
        Every channel, one playbook
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Dive into what we deliver in each practice area. Combine services—or run
        the full stack with a single accountable team.
      </p>

      <div className="mt-20 space-y-24">
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-28"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <span className="text-xs font-mono text-accent">0{i + 1}</span>
                <h2 className="mt-2 text-3xl font-bold">{s.title}</h2>
              </div>
            </div>
            <p className="mt-4 max-w-3xl text-lg text-muted">{s.description}</p>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-accent-bright">
              Deliverables
            </h3>
            <ul className="mt-4 space-y-3 max-w-3xl">
              {s.deliverables.map((p) => (
                <li key={p} className="flex gap-3 text-muted">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-orange"
                    aria-hidden
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-orange/20 transition hover:bg-accent-orange-hover"
            >
              Discuss {s.title}
            </Link>
          </section>
        ))}
      </div>

      <div className="mt-24 rounded-xl border border-accent/40 bg-navy-900/80 p-8 text-center sm:text-left">
        <p className="font-semibold text-foreground">Not sure where to start?</p>
        <p className="mt-2 text-sm text-muted">
          We’ll audit your funnel and recommend the highest-leverage work first.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-accent-bright"
        >
          Get a Free Strategy Call
        </Link>
      </div>
    </div>
  );
}
