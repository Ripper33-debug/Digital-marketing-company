const clients = [
  "Northwind",
  "Harbor & Co.",
  "Sterling",
  "Vertex",
  "Lumen One",
  "Atlas Retail",
];

export function ClientLogos() {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-900/40 px-6 py-10 sm:px-10">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted">
        Trusted by teams who expect more than vanity metrics
      </p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
        {clients.map((name) => (
          <li key={name}>
            <span
              className="text-lg font-bold tracking-tight text-foreground/40 transition hover:text-foreground/70"
              title={name}
            >
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
