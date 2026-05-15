"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type CTASectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
};

export function CTASection({
  eyebrow = "Pronto para começar?",
  title,
  description,
  buttonLabel,
  buttonHref,
}: CTASectionProps) {
  return (
    <section className="py-16 sm:py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-surface border border-accent/20 rounded-3xl px-6 py-10 sm:p-12 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,168,79,0.07)_0%,transparent_70%)] pointer-events-none" />
          <div className="relative z-10">
            <p className="text-accent text-sm type-eyebrow mb-4">{eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              {title}
            </h2>
            <p className="text-muted max-w-lg mx-auto mb-10 leading-relaxed">
              {description}
            </p>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
