"use client";

import { useCallback, useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "Lumen took our paid search from a cost center to our top acquisition channel. Reporting is finally something our CFO trusts.",
    name: "Jordan Ellis",
    role: "VP Marketing, Northwind Labs",
  },
  {
    quote:
      "Organic traffic doubled in eight months without sacrificing brand voice. Rare combo of technical SEO and great creative.",
    name: "Priya Shah",
    role: "Founder, Harbor & Co.",
  },
  {
    quote:
      "They behave like an in-house team—fast standups, honest pushes back, and shipping every week. Our MER has never been clearer.",
    name: "Marcus Webb",
    role: "E-commerce Director, Sterling Goods",
  },
  {
    quote:
      "New site, new tracking, new landing tests—all live in one quarter. The lift in qualified demos was immediate.",
    name: "Elena Ruiz",
    role: "CMO, Vertex SaaS",
  },
];

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next]);

  const t = testimonials[index];

  return (
    <div className="relative rounded-2xl border border-white/10 bg-surface/60 px-6 py-10 sm:px-10">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-accent">
        Client stories
      </p>
      <blockquote className="mt-6 min-h-[140px] text-center">
        <p className="text-lg font-medium leading-relaxed text-foreground sm:text-xl">
          “{t.quote}”
        </p>
        <footer className="mt-6">
          <cite className="not-italic">
            <span className="font-semibold text-foreground">{t.name}</span>
            <span className="mt-1 block text-sm text-muted">{t.role}</span>
          </cite>
        </footer>
      </blockquote>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent-bright"
          aria-label="Previous testimonial"
        >
          Previous
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition ${i === index ? "bg-accent-orange w-6" : "bg-white/25 hover:bg-white/40"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent-bright"
          aria-label="Next testimonial"
        >
          Next
        </button>
      </div>
    </div>
  );
}
