import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  ratio?: "square" | "portrait" | "landscape" | "wide" | "full";
  tone?: "dark" | "gold";
}

const ratios: Record<NonNullable<ImagePlaceholderProps["ratio"]>, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  full: "h-full",
};

/**
 * Bloco visual no lugar de fotografias reais. Substituir por <Image> do
 * next/image assim que os arquivos da KeBronze forem enviados.
 */
export function ImagePlaceholder({
  label,
  className,
  ratio = "landscape",
  tone = "dark",
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold-400/15",
        ratios[ratio],
        tone === "dark"
          ? "bg-gradient-to-br from-charcoal via-ink-soft to-black"
          : "bg-gradient-to-br from-gold-900/40 via-charcoal to-ink",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(212,175,55,0.25), transparent 55%), radial-gradient(circle at 80% 85%, rgba(212,175,55,0.12), transparent 50%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gold-300/60">
        <ImageIcon strokeWidth={1} className="h-8 w-8 sm:h-10 sm:w-10" />
        {label && (
          <span className="px-4 text-center text-[11px] sm:text-xs tracking-[0.2em] uppercase text-gold-200/50">
            {label}
          </span>
        )}
      </div>
      <div className="absolute inset-0 [background:linear-gradient(135deg,transparent_40%,rgba(212,175,55,0.06)_50%,transparent_60%)]" />
    </div>
  );
}
