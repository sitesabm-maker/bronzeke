import { Award, Crown, Gem, HeartHandshake, Sparkles, Sun } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { BENEFITS } from "@/lib/data";

const ICONS = {
  sparkles: Sparkles,
  gem: Gem,
  crown: Crown,
  sun: Sun,
  award: Award,
  "heart-handshake": HeartHandshake,
} as const;

export function Benefits() {
  return (
    <section id="beneficios" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Por que escolher a KeBronze"
          title="Excelência em cada detalhe"
          description="Unimos técnica, sofisticação e cuidado individual para entregar uma experiência de bronzeamento à altura do seu padrão."
          className="mb-16 sm:mb-20"
        />

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {BENEFITS.map((benefit) => {
            const Icon = ICONS[benefit.icon as keyof typeof ICONS];
            return (
              <StaggerItem key={benefit.title} direction="up">
                <Card className="h-full">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/30 bg-gold-400/5">
                    <Icon className="h-6 w-6 text-gold-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl text-cream sm:text-2xl">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                    {benefit.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
