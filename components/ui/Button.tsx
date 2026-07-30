"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  size?: "md" | "lg";
  icon?: ReactNode;
  onClick?: () => void;
  external?: boolean;
}

const base =
  "group relative inline-flex items-center justify-center gap-2 font-medium tracking-wide overflow-hidden transition-colors duration-300 rounded-full";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 text-ink shadow-[0_8px_30px_-8px_rgba(212,175,55,0.6)] hover:shadow-[0_8px_40px_-6px_rgba(212,175,55,0.85)]",
  secondary:
    "bg-transparent text-cream border border-gold-400/50 hover:border-gold-300 hover:bg-gold-400/5",
  ghost: "bg-transparent text-gold-300 hover:text-gold-200",
};

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  size = "md",
  icon,
  onClick,
  external,
}: ButtonProps) {
  const content = (
    <motion.span
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-white/25 skew-x-12 transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </motion.span>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("https://wa.me")) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="link">
          {content}
        </a>
      );
    }
    return (
      <Link href={href} data-cursor="link">
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} type="button" data-cursor="link">
      {content}
    </button>
  );
}
