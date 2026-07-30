"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { GALLERY_ITEMS } from "@/lib/data";

export function Gallery() {
  return (
    <section id="galeria" className="relative bg-black py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Galeria"
          title="O universo KeBronze"
          description="Um vislumbre do nosso studio e dos rituais que se tornaram nossa assinatura."
          className="mb-16 sm:mb-20"
        />

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {GALLERY_ITEMS.map((item, i) => (
            <StaggerItem key={item.label + i} direction="up">
              <motion.div
                whileHover="hover"
                className="group relative cursor-none-desktop overflow-hidden rounded-2xl"
                data-cursor="link"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-gold-400/15">
                  <motion.div
                    variants={{ hover: { scale: 1.1 } }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      sizes="(min-width: 640px) 33vw, 90vw"
                      className="object-cover"
                    />
                  </motion.div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <motion.div
                  variants={{ hover: { opacity: 1, y: 0 } }}
                  initial={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-x-0 bottom-0 p-5"
                >
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gold-300">
                    {item.category}
                  </p>
                  <p className="font-display text-lg text-cream">{item.label}</p>
                </motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
