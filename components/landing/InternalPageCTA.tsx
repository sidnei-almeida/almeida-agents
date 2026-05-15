"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LandingSection } from "./LandingSection";

type InternalPageCTAProps = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  microcopy?: string;
};

export function InternalPageCTA({
  title,
  description,
  buttonLabel,
  buttonHref,
  microcopy,
}: InternalPageCTAProps) {
  return (
    <LandingSection id="contato">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative bg-surface border border-accent/20 rounded-3xl px-6 py-10 sm:p-12 text-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,168,79,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-tight">
            {title}
          </h2>
          <p className="text-muted leading-relaxed mb-8">{description}</p>
          <Link
            href={buttonHref}
            className="group inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-accent text-surface font-bold px-8 py-4 rounded-full hover:bg-accent-soft transition-all duration-200 text-base"
          >
            {buttonLabel}
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
          {microcopy && (
            <p className="mt-5 text-muted/85 text-sm">{microcopy}</p>
          )}
        </div>
      </motion.div>
    </LandingSection>
  );
}
