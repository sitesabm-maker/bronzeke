"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function subscribePointerFine(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerFineServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const isDesktop = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot,
  );

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 26, stiffness: 320, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const ringX = useSpring(cursorX, { damping: 18, stiffness: 140, mass: 0.6 });
  const ringY = useSpring(cursorY, { damping: 18, stiffness: 140, mass: 0.6 });

  useEffect(() => {
    if (!isDesktop) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [data-cursor="link"], input, textarea',
      );
      setIsPointer(Boolean(interactive));
    };

    const hide = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, [cursorX, cursorY, isDesktop, isVisible]);

  if (!isDesktop) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.3s ease" }}
      aria-hidden="true"
    >
      {/* Glow core */}
      <motion.div
        className="fixed left-0 top-0 rounded-full bg-gold-300"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          width: isPointer ? 10 : 6,
          height: isPointer ? 10 : 6,
          boxShadow:
            "0 0 12px 2px rgba(212,175,55,0.85), 0 0 28px 8px rgba(212,175,55,0.35)",
        }}
        transition={{ width: { duration: 0.25 }, height: { duration: 0.25 } }}
      />
      {/* Outer ring */}
      <motion.div
        className="fixed left-0 top-0 rounded-full border"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isPointer ? 56 : 34,
          height: isPointer ? 56 : 34,
          borderColor: isPointer
            ? "rgba(212,175,55,0.75)"
            : "rgba(212,175,55,0.35)",
          backgroundColor: isPointer
            ? "rgba(212,175,55,0.08)"
            : "transparent",
        }}
        transition={{ width: { duration: 0.3 }, height: { duration: 0.3 } }}
      />
    </div>
  );
}
