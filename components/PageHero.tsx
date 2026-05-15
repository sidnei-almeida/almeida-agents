"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HeroShell } from "@/components/Hero";

type PageHeroProps = {
  badge: string;
  title: string;
  subtitle: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  microcopy?: string;
};

export function PageHero({
  badge,
  title,
  subtitle,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  microcopy,
}: PageHeroProps) {
  return (
    <HeroShell compact showScrollIndicator={false}>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center w-full min-h-0 px-6 py-20 sm:py-24">
        <div className="max-w-2xl mx-auto w-full text-center lg:-translate-y-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="type-eyebrow inline-flex items-center gap-2 bg-surface/80 border border-white/[0.08] text-muted text-xs px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent hero-pulse" />
            {badge}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[2rem] sm:text-4xl lg:text-[2.85rem] font-extrabold text-foreground leading-[1.1] sm:leading-[1.11] tracking-[-0.03em] mb-7 sm:mb-8 drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)]"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-xl mx-auto text-base sm:text-lg text-foreground/85 leading-relaxed mb-10 sm:mb-12 drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)]"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-7"
          >
            <Link
              href={primaryHref}
              className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-accent text-surface font-bold px-7 py-3 rounded-[12px] hover:bg-accent-soft shadow-[0_4px_22px_rgba(201,162,76,0.38),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_4px_30px_rgba(201,162,76,0.52)] transition-all duration-200 text-base"
            >
              {primaryLabel}
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </Link>
            <Link
              href={secondaryHref}
              className="group/link flex items-center gap-2 rounded-lg px-2 py-1.5 -mx-2 text-foreground/90 hover:text-foreground hover:bg-white/[0.05] transition-all duration-200 text-base"
            >
              {secondaryLabel}
              <ChevronDown
                size={18}
                className="text-foreground/75 transition-transform duration-200 group-hover/link:translate-y-0.5 group-hover/link:text-foreground/95"
              />
            </Link>
          </motion.div>

          {microcopy && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-muted/85 text-sm"
            >
              {microcopy}
            </motion.p>
          )}
        </div>
      </div>
    </HeroShell>
  );
}
