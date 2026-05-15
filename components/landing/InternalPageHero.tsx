"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

type InternalPageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  microcopy?: string;
};

export function InternalPageHero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  microcopy,
}: InternalPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-16 md:pt-28 md:pb-20 lg:min-h-[70vh] lg:flex lg:flex-col lg:justify-center">
      <motion.div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 20%, rgba(201,162,76,0.08) 0%, transparent 62%)",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            background:
              "radial-gradient(ellipse 48% 42% at 50% 45%, rgba(9,10,10,0.45) 0%, transparent 72%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.nav
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 text-sm text-muted/80"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            Início
          </Link>
          <span className="mx-2 text-muted/40">/</span>
          <span className="text-foreground/75">{eyebrow}</span>
        </motion.nav>

        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="type-eyebrow inline-flex items-center gap-2 bg-surface/80 border border-white/[0.08] text-muted text-xs px-4 py-2 rounded-full mb-6 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-foreground leading-[1.12] tracking-[-0.03em] mb-6"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-base sm:text-lg text-foreground/85 leading-relaxed mb-9 max-w-2xl"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center mb-6"
          >
            <Link
              href={primaryCta.href}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-accent text-surface font-bold px-7 py-3 rounded-[12px] hover:bg-accent-soft shadow-[0_4px_22px_rgba(201,162,76,0.32),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_4px_28px_rgba(201,162,76,0.45)] transition-all duration-200 text-base"
            >
              {primaryCta.label}
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="group/link inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-foreground/90 hover:text-foreground hover:bg-white/[0.05] transition-all duration-200 text-base"
              >
                {secondaryCta.label}
                <ChevronDown
                  size={18}
                  className="text-foreground/75 transition-transform duration-200 group-hover/link:translate-y-0.5"
                />
              </Link>
            )}
          </motion.div>

          {microcopy && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-muted/85 text-sm"
            >
              {microcopy}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
