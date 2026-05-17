"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  GitBranch,
  Users,
  Wrench,
  FileText,
  Layers,
} from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";
import { useMotionPrefs } from "@/lib/motion";

const defaultIcons = [
  ShieldCheck,
  GitBranch,
  Users,
  Wrench,
  FileText,
  Layers,
];

const chipGridClass =
  "flex min-h-[3.25rem] w-full items-center gap-3 rounded-xl border border-white/[0.10] bg-surface/65 px-4 py-3.5 text-sm font-medium leading-snug text-foreground/[0.92] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:min-h-[3.5rem] sm:px-[1.125rem]";

export function TrustDelivery() {
  const m = useMotionPrefs();
  const content = useLandingContent()?.trustDelivery;

  if (!content || content.chipLayout !== "grid") {
    return null;
  }

  const chips = content.chips.map((label, i) => ({
    label,
    icon: defaultIcons[i % defaultIcons.length] ?? ShieldCheck,
  }));

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className={landingSectionContainerClass}>
        <motion.div {...m.section} viewport={m.viewport}>
          <LandingSectionHeader
            className="mb-10 md:mb-12"
            eyebrow={content.eyebrow ?? "Resultados"}
            title={content.title}
            description={content.subtitle}
          />

          <ul
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3 lg:gap-4 list-none"
            aria-label="Benefícios que a solução pode trazer na prática"
          >
            {chips.map((chip, i) => (
              <li key={chip.label} className="min-w-0">
                <motion.div
                  {...m.card(i)}
                  viewport={m.viewport}
                  className={chipGridClass}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/[0.08]"
                    aria-hidden
                  >
                    <chip.icon size={16} className="shrink-0 text-accent" />
                  </span>
                  <span className="min-w-0 text-pretty">{chip.label}</span>
                </motion.div>
              </li>
            ))}
          </ul>

          {content.closing && (
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-pretty text-foreground/[0.58] md:mt-12">
              {content.closing}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
