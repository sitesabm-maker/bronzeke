import Image from "next/image";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { ABOUT } from "@/lib/data";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-[140px]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal direction="right" className="relative">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-gold-400/15">
            <Image
              src="/images/sobre-fundadora.jpg"
              alt="Fundadora da KeBronze"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-8 -right-6 hidden w-52 rounded-2xl glass-panel-solid p-6 sm:block">
            <p className="font-display text-4xl text-gold-gradient">10+</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cream-dim">
              Anos de excelência
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal direction="up">
            <span className="inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.35em] uppercase text-gold-300 font-medium">
              <span className="h-px w-8 bg-gold-400/70" />
              {ABOUT.eyebrow}
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="font-display text-4xl leading-[1.1] text-cream sm:text-5xl">
              {ABOUT.title}
            </h2>
          </Reveal>

          {ABOUT.paragraphs.map((p, i) => (
            <Reveal key={i} direction="up" delay={0.14 + i * 0.08}>
              <p className="text-cream-dim leading-relaxed">{p}</p>
            </Reveal>
          ))}

          <div className="gold-divider my-2" />

          <StaggerGroup className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {ABOUT.stats.map((stat) => (
              <StaggerItem key={stat.label} direction="up">
                <p className="font-display text-3xl text-gold-gradient sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-cream-dim">
                  {stat.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
