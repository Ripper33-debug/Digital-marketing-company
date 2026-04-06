"use client";

import { useCallback, useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "Liftoff Digital completely transformed our online presence. Our organic traffic doubled in 6 months and our cost-per-lead dropped by 40%.",
    name: "Jessica M.",
    role: "Founder of Bloom Home Goods",
  },
  {
    quote:
      "We were skeptical about paid ads, but the team at Liftoff had us profitable within the first month. Best investment we've made.",
    name: "Marcus T.",
    role: "CEO of TrueCore Fitness",
  },
  {
    quote:
      "Their social media team is phenomenal. Our Instagram went from 800 to 22,000 followers in under a year.",
    name: "Diana R.",
    role: "Owner of Solis Skincare",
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
      <blockquote className="min-h-[160px] text-center">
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
