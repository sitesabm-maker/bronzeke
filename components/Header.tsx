"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "glass-panel-solid py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-6",
      )}
    >
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-6 lg:px-10">
        <a href="#hero" data-cursor="link" className="relative z-10 shrink-0">
          <Logo compact={scrolled} />
        </a>

        <nav className="hidden items-center gap-6 xl:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="link"
              className="whitespace-nowrap text-xs uppercase tracking-[0.2em] text-cream-dim transition-colors duration-300 hover:text-gold-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 xl:block">
          <Button
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
            size="md"
            icon={<MessageCircle className="h-4 w-4" />}
          >
            Agendar Sessão
          </Button>
        </div>

        <button
          type="button"
          data-cursor="link"
          onClick={() => setMenuOpen(true)}
          className="text-gold-300 xl:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-7 w-7" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/98 backdrop-blur-xl xl:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <Logo compact />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
                className="text-gold-300"
              >
                <X className="h-7 w-7" />
              </button>
            </div>
            <motion.nav
              className="flex flex-col items-center gap-8 pt-16"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.07 } },
              }}
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="font-display text-2xl text-cream hover:text-gold-300"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="pt-4"
              >
                <Button
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
                  size="lg"
                  icon={<MessageCircle className="h-4 w-4" />}
                >
                  Agendar Sessão
                </Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
