import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { BRONZE_MILHOES } from "@/lib/data";

export function BronzeMilhoes() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[180px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center lg:px-10">
        <Reveal direction="up">
          <span className="inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.35em] uppercase text-gold-300 font-medium">
            <span className="h-px w-8 bg-gold-400/70" />
            {BRONZE_MILHOES.eyebrow}
            <span className="h-px w-8 bg-gold-400/70" />
          </span>
        </Reveal>

        <Reveal direction="up" delay={0.08}>
          <h2 className="font-display text-4xl leading-[1.1] text-gold-shimmer sm:text-5xl md:text-6xl">
            {BRONZE_MILHOES.title}
          </h2>
        </Reveal>

        <Reveal direction="up" delay={0.16}>
          <p className="max-w-xl text-cream-dim leading-relaxed">
            {BRONZE_MILHOES.description}
          </p>
        </Reveal>

        <StaggerGroup className="mt-6 flex w-full flex-wrap items-stretch justify-center divide-x divide-gold-400/15">
          {BRONZE_MILHOES.stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              direction="up"
              className="flex min-w-[7rem] flex-1 flex-col items-center gap-1 px-6 py-2"
            >
              <p className="font-display text-3xl text-gold-gradient sm:text-4xl">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-cream-dim">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
