"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { HERO, SITE } from "@/lib/data";

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glowX = useSpring(mx, { stiffness: 40, damping: 20 });
  const glowY = useSpring(my, { stiffness: 40, damping: 20 });
  const translateX = useTransform(glowX, [-1, 1], [-30, 30]);
  const translateY = useTransform(glowY, [-1, 1], [-20, 20]);

  const { scrollY } = useScroll();
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 140], [1, 0]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      id="hero"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden bg-ink"
    >
      {/* Fundo: vídeo do studio KeBronze, com fallback em gradiente enquanto carrega */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-ink to-black" />
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 45% at 50% 8%, rgba(212,175,55,0.16), transparent 60%)",
        }}
      />

      <motion.div
        style={{ x: translateX, y: translateY }}
        className="pointer-events-none absolute -left-32 top-1/4 h-[26rem] w-[26rem] rounded-full bg-gold-500/20 blur-[120px]"
      />
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="pointer-events-none absolute -right-32 bottom-1/4 h-[24rem] w-[24rem] rounded-full bg-gold-400/15 blur-[120px]"
      />

      <div className="noise-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/50" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 text-[11px] sm:text-xs tracking-[0.35em] uppercase text-gold-300"
        >
          <span className="h-px w-8 bg-gold-400/70" />
          {HERO.eyebrow}
          <span className="h-px w-8 bg-gold-400/70" />
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-pre-line font-display text-5xl leading-[1.05] text-cream sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {HERO.title.split("\n").map((line, i) => (
            <span key={i} className={i === 1 ? "text-gold-gradient" : undefined}>
              {line}
              {i === 0 && <br />}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl text-base leading-relaxed text-cream-dim sm:text-lg"
        >
          {HERO.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-4 pt-2 sm:flex-row"
        >
          <Button
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
            size="lg"
            icon={<MessageCircle className="h-4 w-4" />}
          >
            {HERO.primaryCta}
          </Button>
          <Button href="#sobre" variant="secondary" size="lg">
            {HERO.secondaryCta}
          </Button>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        data-cursor="link"
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-gold-300/70"
        aria-label="Rolar para a próxima seção"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
