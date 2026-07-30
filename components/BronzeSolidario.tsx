"use client";

import { HeartHandshake, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { SITE, SOLIDARIO } from "@/lib/data";

export function BronzeSolidario() {
  return (
    <section id="solidario" className="relative overflow-hidden bg-black py-28 sm:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[160px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={SOLIDARIO.eyebrow}
          title={SOLIDARIO.title}
          description={SOLIDARIO.description}
          className="mb-16 sm:mb-20"
        />

        <Reveal direction="scale">
          <div className="grid grid-cols-1 gap-10 rounded-2xl glass-panel gold-border p-8 sm:p-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 text-gold-300">
                <HeartHandshake className="h-6 w-6" strokeWidth={1.5} />
                <span className="text-xs uppercase tracking-[0.25em]">
                  Toda segunda e terça-feira
                </span>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.15em] text-cream-dim">
                  Ganhe a fita e o acelerador doando:
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {SOLIDARIO.donationOptions.map((option) => (
                    <li key={option} className="flex items-start gap-3 text-sm text-cream-dim">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      {option}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs italic text-cream-dim/70">{SOLIDARIO.restriction}</p>

              <div className="gold-divider" />

              <div>
                <p className="text-cream-dim">{SOLIDARIO.impact}</p>
                <div className="mt-3 flex flex-wrap gap-4">
                  {SOLIDARIO.partners.map((partner) => (
                    <span
                      key={partner}
                      className="inline-flex items-center gap-2 text-sm text-gold-300"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-sm uppercase tracking-[0.15em] text-cream-dim">
                Pague somente 30 minutos de máquina
              </p>
              <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {SOLIDARIO.prices.map((item) => (
                  <StaggerItem key={item.label} direction="up">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="flex h-full flex-col items-center justify-center gap-1 rounded-xl border border-gold-400/15 bg-charcoal/60 px-3 py-5 text-center"
                    >
                      <span className="text-xs uppercase tracking-[0.1em] text-cream-dim">
                        {item.label}
                      </span>
                      <span className="font-display text-lg text-gold-gradient">
                        {item.price}
                      </span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <Button
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                  "Ola! Quero agendar uma sessao do KeBronze Solidario.",
                )}`}
                icon={<MessageCircle className="h-4 w-4" />}
                className="w-full"
              >
                Agendar Sessão Solidária
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
