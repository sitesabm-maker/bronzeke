"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { RESULTS } from "@/lib/data";

export function Results() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="resultados" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={RESULTS.eyebrow}
          title={RESULTS.title}
          description={RESULTS.description}
          className="mb-6"
        />

        <Reveal direction="up" delay={0.1}>
          <p className="mb-10 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-300/80">
            <MoveHorizontal className="h-4 w-4" />
            Arraste para o lado e veja mais resultados
          </p>
        </Reveal>

        <div
          ref={containerRef}
          className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]"
        >
          <motion.div
            drag="x"
            dragConstraints={containerRef}
            dragElastic={0.08}
            className="flex w-max cursor-grab gap-5 py-2 active:cursor-grabbing sm:gap-6"
          >
            {RESULTS.items.map((item) => (
              <div
                key={item.client}
                data-cursor="link"
                className="group relative aspect-[3/4] w-[220px] shrink-0 overflow-hidden rounded-2xl gold-border sm:w-[270px]"
              >
                <Image
                  src={item.image}
                  alt={`Resultado KeBronze — ${item.client}`}
                  fill
                  draggable={false}
                  sizes="270px"
                  className="pointer-events-none select-none object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-gold-400/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
                  Resultado
                </span>
                <p className="absolute inset-x-0 bottom-4 text-center font-display text-lg text-cream">
                  {item.client}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
