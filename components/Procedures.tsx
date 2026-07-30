"use client";

import { MessageCircle, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PROCEDURES, SITE } from "@/lib/data";

export function Procedures() {
  return (
    <section id="procedimentos" className="relative bg-black py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Nossos Procedimentos"
          title="Protocolos sob medida para o seu bronze"
          description="Cada procedimento é conduzido com precisão técnica e produtos premium, respeitando as particularidades de cada pele."
          className="mb-16 sm:mb-20"
        />

        <StaggerGroup className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROCEDURES.map((proc) => (
            <StaggerItem key={proc.title} direction="up">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="flex flex-col gap-4 rounded-2xl glass-panel p-7"
              >
                <div>
                  <h3 className="font-display text-xl text-cream sm:text-2xl">
                    {proc.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-gold-300">
                    {proc.subtitle}
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  {proc.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm leading-relaxed text-cream-dim"
                    >
                      <Zap className="mt-1 h-3 w-3 shrink-0 text-gold-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {proc.note && (
                  <p className="text-xs italic leading-relaxed text-cream-dim/70">
                    {proc.note}
                  </p>
                )}
                <div className="gold-divider" />
                <div className="flex items-center justify-between pt-1">
                  <span className="font-display text-lg text-gold-gradient">
                    {proc.price}
                  </span>
                  <Button
                    href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                      `Ola! Gostaria de agendar: ${proc.title}`,
                    )}`}
                    variant="ghost"
                    size="md"
                    icon={<MessageCircle className="h-4 w-4" />}
                  >
                    Agendar
                  </Button>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
