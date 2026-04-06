import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SEO, PPC, social, content, email, and web design—full-service digital marketing from Liftoff Digital.",
};

const services = [
  {
    id: "seo",
    label: "SEO (Search Engine Optimization)",
    heading: "Get Found on Google. Stay There.",
    body:
      "Stop losing customers to competitors who outrank you. Our SEO strategies are built for long-term, sustainable growth — not quick fixes that disappear with the next algorithm update.",
    included: [
      "Technical SEO audit & on-page optimization",
      "Keyword research & competitive analysis",
      "Link building & authority development",
      "Local SEO & Google Business Profile optimization",
      "Monthly reporting & rank tracking",
    ],
    cta: "Start Ranking Higher →",
  },
  {
    id: "paid-advertising",
    label: "Paid Advertising (PPC)",
    heading: "Ads That Actually Pay Off.",
    body:
      "Every dollar of your ad budget matters. We create and manage high-performance campaigns on Google, Meta, and beyond — engineered to deliver real ROI, not just clicks.",
    included: [
      "Google Search, Display & Shopping campaigns",
      "Meta (Facebook & Instagram) ad campaigns",
      "Audience research & targeting strategy",
      "A/B testing & creative optimization",
      "Full performance reporting & budget management",
    ],
    cta: "Launch Your Campaign →",
  },
  {
    id: "social-media",
    label: "Social Media Management",
    heading: "Build a Brand People Follow.",
    body:
      "Your audience is on social media every day. We make sure they see you — and that what they see makes them want to work with you.",
    included: [
      "Custom content creation (graphics, captions, reels)",
      "Platform management (Instagram, Facebook, LinkedIn, TikTok, X)",
      "Community management & engagement",
      "Influencer outreach & partnerships",
      "Monthly analytics & growth reporting",
    ],
    cta: "Grow Your Audience →",
  },
  {
    id: "content-marketing",
    label: "Content Marketing",
    heading: "Content That Converts.",
    body:
      "Great content builds trust, drives traffic, and turns browsers into buyers. We create strategic content that works hard for your business long after it's published.",
    included: [
      "Blog writing & SEO article creation",
      "Long-form guides & whitepapers",
      "Video scripts & podcast outlines",
      "Content calendars & editorial strategy",
      "Lead magnet & landing page copy",
    ],
    cta: "Start Creating →",
  },
  {
    id: "email-marketing",
    label: "Email Marketing",
    heading: "Your Most Profitable Channel, Activated.",
    body:
      "Email marketing delivers an average return of $42 for every $1 spent. We help you tap into that potential with smart automation and campaigns your subscribers actually open.",
    included: [
      "Email strategy & list segmentation",
      "Welcome sequences & drip campaigns",
      "Promotional & newsletter campaigns",
      "Klaviyo, Mailchimp & ActiveCampaign setup",
      "A/B testing & performance optimization",
    ],
    cta: "Build Your List →",
  },
  {
    id: "web-design",
    label: "Web Design",
    heading: "A Website That Works as Hard as You Do.",
    body:
      "Your website is your #1 salesperson — it should be fast, beautiful, and built to convert. We design and develop sites that don't just look great, they generate leads.",
    included: [
      "Custom website design & development",
      "Mobile-responsive & speed-optimized builds",
      "Landing page design & CRO (conversion rate optimization)",
      "Copywriting & on-brand messaging",
      "Ongoing maintenance & support",
    ],
    cta: "Redesign My Site →",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Full-Service Digital Marketing
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        From search to social, we&apos;ve got every channel covered — so you can focus
        on running your business.
      </p>

      <div className="mt-20 space-y-24">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            <p className="text-xs font-mono text-accent">0{i + 1}</p>
            <p className="mt-2 text-sm font-medium text-muted">{s.label}</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{s.heading}</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted">{s.body}</p>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-accent-bright">
              What&apos;s Included
            </h3>
            <ul className="mt-4 max-w-3xl space-y-3">
              {s.included.map((p) => (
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
              {s.cta}
            </Link>
          </section>
        ))}
      </div>

      <div className="mt-24 rounded-xl border border-accent/40 bg-navy-900/80 p-8 text-center sm:text-left">
        <h2 className="text-xl font-bold text-foreground">Not Sure Where to Start?</h2>
        <p className="mt-2 text-muted">
          Book a free strategy call and we&apos;ll tell you exactly which services will
          move the needle for your business.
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
