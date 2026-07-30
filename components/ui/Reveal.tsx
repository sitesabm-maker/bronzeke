"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "blur" | "none";

const OFFSET = 36;

interface MotionState {
  opacity: number;
  x: number;
  y: number;
  scale: number;
  filter: string;
  [cssVar: `--${string}`]: string | number;
}

function buildVariants(direction: Direction): Variants {
  const hidden: MotionState = {
    opacity: 0,
    x: 0,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
  };

  switch (direction) {
    case "up":
      hidden.y = OFFSET;
      break;
    case "down":
      hidden.y = -OFFSET;
      break;
    case "left":
      hidden.x = OFFSET;
      break;
    case "right":
      hidden.x = -OFFSET;
      break;
    case "scale":
      hidden.scale = 0.92;
      break;
    case "blur":
      hidden.filter = "blur(10px)";
      hidden.scale = 0.98;
      break;
    default:
      break;
  }

  return {
    hidden,
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      filter: "blur(0px)",
    },
  };
}

interface RevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.8,
  className,
  once = true,
  amount = 0.25,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={buildVariants(direction)}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
  amount?: number;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.12,
  once = true,
  amount = 0.2,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
}) {
  return (
    <motion.div
      className={className}
      variants={buildVariants(direction)}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
