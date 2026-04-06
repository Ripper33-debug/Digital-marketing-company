import Link from "next/link";

type IconProps = { className?: string };

function IconSeo({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M8 10h4M10 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconAds({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 19V5a1 1 0 011-1h14a1 1 0 011 1v14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M8 15h8M8 11h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconSocial({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
      <path
        d="M5 20a7 7 0 0114 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconContent({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 4h10v16H7V4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconEmail({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconWeb({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M4 9h16" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const services = [
  {
    title: "SEO",
    desc: "Rank higher on Google and drive consistent, long-term organic traffic to your business.",
    href: "/services#seo",
    Icon: IconSeo,
  },
  {
    title: "Paid Advertising",
    desc: "Get in front of the right customers fast with high-ROI Google and Meta ad campaigns.",
    href: "/services#paid-advertising",
    Icon: IconAds,
  },
  {
    title: "Social Media",
    desc: "Build a loyal audience and grow your brand presence across every major platform.",
    href: "/services#social-media",
    Icon: IconSocial,
  },
  {
    title: "Content Marketing",
    desc: "Attract and convert customers with compelling content that educates and sells.",
    href: "/services#content-marketing",
    Icon: IconContent,
  },
  {
    title: "Email Marketing",
    desc: "Nurture leads and retain customers with automated, personalized email campaigns.",
    href: "/services#email-marketing",
    Icon: IconEmail,
  },
  {
    title: "Web Design",
    desc: "Convert more visitors with a fast, beautiful website built to generate leads.",
    href: "/services#web-design",
    Icon: IconWeb,
  },
];

export function HomeServiceIconCards() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ title, desc, href, Icon }) => (
        <li key={title}>
          <Link
            href={href}
            className="group flex h-full flex-col rounded-xl border border-white/10 bg-surface/80 p-6 transition hover:border-accent/40 hover:bg-surface"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/15 text-accent-bright">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent-bright">
              {title}
            </h3>
            <p className="mt-2 flex-1 text-sm text-muted">{desc}</p>
            <span className="mt-4 text-sm font-semibold text-accent-bright">
              Learn more →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
