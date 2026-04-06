import Link from "next/link";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-bold tracking-tight">
              Lumen<span className="text-accent">Digital</span>
            </p>
            <p className="mt-2 text-sm text-muted">
              Full-service growth: SEO, paid media, social, content, and web—built
              for teams who want impact they can measure.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Explore
            </p>
            <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-6">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/90 hover:text-accent-bright"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-muted sm:text-left">
          © {new Date().getFullYear()} Lumen Digital. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
