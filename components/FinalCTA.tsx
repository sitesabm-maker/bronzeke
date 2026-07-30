"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/data";

export function FinalCTA() {
  return (
    <section id="contato" className="relative overflow-hidden bg-ink px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-600 via-gold-400 to-gold-200 px-8 py-16 text-center sm:px-16 sm:py-24">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 15% 20%, rgba(0,0,0,0.25), transparent 45%), radial-gradient(circle at 85% 80%, rgba(0,0,0,0.2), transparent 45%)",
              }}
            />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -left-10 top-6 h-40 w-40 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative">
              <span className="text-xs uppercase tracking-[0.4em] text-ink/70">
                Seu bronze ideal está a um clique
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-[1.1] text-ink sm:text-5xl md:text-6xl">
                Agende sua sessão e viva a experiência KeBronze
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm text-ink/80 sm:text-base">
                Fale agora com nossa equipe pelo WhatsApp e garanta seu horário.
              </p>

              <motion.a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-9 py-5 text-base font-semibold text-gold-300 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]"
              >
                <MessageCircle className="h-5 w-5" />
                Agendar pelo WhatsApp
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
