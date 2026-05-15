"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type LandingSectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "soft";
  narrow?: boolean;
};

export function LandingSection({
  id,
  children,
  className = "",
  variant = "default",
  narrow = false,
}: LandingSectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden py-20 md:py-28 ${
        variant === "soft" ? "bg-surface-soft" : ""
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-48px" }}
        transition={{ duration: 0.5 }}
        className={`relative z-10 mx-auto px-6 ${
          narrow ? "max-w-3xl" : "max-w-6xl"
        }`}
      >
        {children}
      </motion.div>
    </section>
  );
}

/** Container padrão das seções principais (alinhado à home) */
export const landingSectionContainerClass =
  "relative z-10 max-w-6xl mx-auto px-6 w-full";

/** Header padrão: eyebrow, título e subtítulo à esquerda */
export const landingSectionHeaderClass = "mb-10 md:mb-12 max-w-2xl w-full";

export function LandingSectionHeader({
  eyebrow,
  title,
  description,
  className = "",
  titleClassName = "",
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <header className={`${landingSectionHeaderClass} ${className}`}>
      {eyebrow && (
        <p className="text-accent text-sm type-eyebrow mb-4">{eyebrow}</p>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold text-foreground leading-[1.2] tracking-tight mb-4 text-pretty ${titleClassName}`}
      >
        {title}
      </h2>
      {description && (
        <div className="text-sm sm:text-[0.9375rem] leading-[1.65] text-foreground/[0.72] text-pretty [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-accent-soft [&_a]:transition-colors">
          {description}
        </div>
      )}
    </header>
  );
}
