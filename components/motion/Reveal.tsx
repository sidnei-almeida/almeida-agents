"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import {
  fadeUpHidden,
  fadeUpVisible,
  useMotionPrefs,
} from "@/lib/motion";

type RevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  y?: number;
};

/** Seção ou bloco principal — fade-up ao entrar na viewport (uma vez) */
export function SectionReveal({
  children,
  className = "",
  delay = 0,
  ...rest
}: RevealProps) {
  const m = useMotionPrefs();

  return (
    <motion.div
      {...rest}
      className={`section-reveal ${className}`.trim()}
      initial={m.section.initial}
      whileInView={m.section.whileInView}
      viewport={m.viewport}
      transition={m.transition({
        duration: 0.6,
        delay,
      })}
    >
      {children}
    </motion.div>
  );
}

/** Elemento com fade-up e delay opcional (stagger) */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y,
  ...rest
}: RevealProps) {
  const m = useMotionPrefs();

  return (
    <motion.div
      {...rest}
      className={`animate-fade-up ${className}`.trim()}
      initial={fadeUpHidden(m.reduced, y ?? 12)}
      whileInView={fadeUpVisible(m.reduced)}
      viewport={m.viewport}
      transition={m.transition({ duration: 0.5, delay })}
    >
      {children}
    </motion.div>
  );
}

/** Item de grid com stagger */
export function CardReveal({
  children,
  className = "",
  index = 0,
  ...rest
}: RevealProps & { index?: number }) {
  const m = useMotionPrefs();

  return (
    <motion.div
      {...rest}
      className={`card-reveal ${className}`.trim()}
      {...m.card(index)}
      viewport={m.viewport}
    >
      {children}
    </motion.div>
  );
}

/** Imagem editorial — fade + scale 0.98 → 1 */
export function ImageReveal({
  children,
  className = "",
  delay,
  ...rest
}: RevealProps) {
  const m = useMotionPrefs();

  return (
    <motion.div
      {...rest}
      className={className}
      {...m.image(delay)}
      viewport={m.viewport}
    >
      {children}
    </motion.div>
  );
}
