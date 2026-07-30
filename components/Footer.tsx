import { Mail, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { FOOTER_LINKS, SITE } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-gold-400/10 bg-black px-6 pt-16 pb-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <h3 className="font-display text-2xl text-gold-gradient">{SITE.name}</h3>
          <p className="max-w-xs text-sm leading-relaxed text-cream-dim">
            Referência em bronzeamento artificial e natural há mais de 10 anos.
            Luxo, técnica e exclusividade em cada sessão.
          </p>
          <div className="mt-2 flex gap-4">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/25 text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-400/10"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/25 text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-400/10"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor="link"
              aria-label="E-mail"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/25 text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-400/10"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold-300">Studio</h4>
          <ul className="mt-5 flex flex-col gap-3">
            {FOOTER_LINKS.studio.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  data-cursor="link"
                  className="text-sm text-cream-dim transition-colors hover:text-gold-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold-300">Suporte</h4>
          <ul className="mt-5 flex flex-col gap-3">
            {FOOTER_LINKS.suporte.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  data-cursor="link"
                  className="text-sm text-cream-dim transition-colors hover:text-gold-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold-300">Contato</h4>
          <ul className="mt-5 flex flex-col gap-3 text-sm text-cream-dim">
            <li>{SITE.email}</li>
            <li>WhatsApp: +{SITE.whatsapp}</li>
          </ul>
        </div>
      </div>

      <div className="gold-divider my-10" />

      <p className="text-center text-xs text-cream-dim/70">
        © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
      </p>
    </footer>
  );
}
