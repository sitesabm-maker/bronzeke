"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  const current = TESTIMONIALS[index];

  return (
    <section id="depoimentos" className="relative overflow-hidden bg-black py-28 sm:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[160px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem já viveu a experiência KeBronze"
          className="mb-16 sm:mb-20"
        />

        <Reveal direction="scale">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative min-h-[280px] rounded-2xl glass-panel p-8 sm:p-12"
          >
            <Quote className="mb-6 h-9 w-9 text-gold-400/60" strokeWidth={1.2} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-display text-xl leading-relaxed text-cream sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 via-gold-400 to-gold-700 font-display text-lg text-ink">
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-cream">{current.name}</p>
                    <p className="text-xs uppercase tracking-[0.15em] text-cream-dim">
                      {current.role}
                    </p>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              data-cursor="link"
              onClick={() => setIndex(i)}
              aria-label={`Ver depoimento de ${t.name}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === index ? "w-8 bg-gold-400" : "w-1.5 bg-gold-400/25",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
