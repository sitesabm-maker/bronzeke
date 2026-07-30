"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
}

export function Card({ children, className, highlighted }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={cn(
        "relative rounded-2xl p-8 glass-panel transition-shadow duration-500 hover:shadow-[0_20px_60px_-20px_rgba(212,175,55,0.35)]",
        highlighted && "gold-border glow-gold",
        className,
      )}
    >
      {highlighted && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-gold-400/40" />
      )}
      {children}
    </motion.div>
  );
}
