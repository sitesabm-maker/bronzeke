"use client";

import { Check, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { PACKAGES, SITE } from "@/lib/data";

export function Packages() {
  return (
    <section id="pacotes" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[160px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Pacotes"
          title="Escolha a experiência ideal para você"
          description="Planos pensados para diferentes rotinas e níveis de exclusividade, todos com o padrão de qualidade KeBronze."
          className="mb-16 sm:mb-20"
        />

        <StaggerGroup className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.name} direction="up">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={cn(
                  "relative flex h-full flex-col gap-6 rounded-2xl p-8 sm:p-9",
                  pkg.highlighted ? "glass-panel gold-border glow-gold" : "glass-panel",
                )}
              >
                {pkg.highlighted && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                    Mais Procurado
                  </span>
                )}

                <div>
                  <h3 className="font-display text-2xl text-cream">{pkg.name}</h3>
                  <p className="mt-1 text-sm text-cream-dim">{pkg.description}</p>
                  {pkg.badge && (
                    <span className="mt-2 inline-block rounded-full border border-gold-400/30 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-gold-300">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-end gap-1">
                  <span className="font-display text-4xl text-gold-gradient sm:text-5xl">
                    {pkg.price}
                  </span>
                  <span className="pb-1 text-sm text-cream-dim">{pkg.period}</span>
                </div>

                <div className="gold-divider" />

                <ul className="flex flex-1 flex-col gap-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-cream-dim">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={2} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {pkg.note && (
                  <p className="-mt-2 text-xs italic leading-relaxed text-cream-dim/70">
                    {pkg.note}
                  </p>
                )}

                <Button
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                    `Ola! Tenho interesse no pacote ${pkg.name}.`,
                  )}`}
                  variant={pkg.highlighted ? "primary" : "secondary"}
                  size="md"
                  icon={<MessageCircle className="h-4 w-4" />}
                  className="w-full"
                >
                  Escolher {pkg.name}
                </Button>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
