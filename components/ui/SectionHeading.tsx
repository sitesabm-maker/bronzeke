import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        isCenter ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <Reveal direction="up" duration={0.6}>
          <span className="inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.35em] uppercase text-gold-300 font-medium">
            <span className="h-px w-8 bg-gold-400/70" />
            {eyebrow}
            {isCenter && <span className="h-px w-8 bg-gold-400/70" />}
          </span>
        </Reveal>
      )}
      <Reveal direction="up" delay={0.08} duration={0.8}>
        <h2
          className={cn(
            "font-display text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-cream text-balance",
            isCenter && "mx-auto max-w-3xl",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal direction="up" delay={0.16} duration={0.8}>
          <p
            className={cn(
              "text-cream-dim text-base sm:text-lg leading-relaxed max-w-2xl",
              isCenter && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
