import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Image
      src="/images/logo.webp"
      alt="KeBronze — Excelência em Bronzeamento Artificial"
      width={466}
      height={446}
      priority
      className={cn(
        "w-auto transition-all duration-500 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]",
        compact ? "h-12 sm:h-14" : "h-16 sm:h-20 md:h-24",
        className,
      )}
    />
  );
}
