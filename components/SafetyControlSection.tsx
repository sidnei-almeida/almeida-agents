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
import { landingSectionContainerClass } from "@/components/landing/LandingSection";
import { useMotionPrefs } from "@/lib/motion";

const defaultChips = [
  { icon: ShieldCheck, label: "Escopo definido" },
  { icon: GitBranch, label: "Validação em etapas" },
  { icon: Users, label: "Controle humano" },
  { icon: Wrench, label: "Integração com ferramentas existentes" },
  { icon: FileText, label: "Documentação do processo" },
  { icon: Layers, label: "Soluções sob medida" },
];

const defaultIcons = defaultChips.map((chip) => chip.icon);

const chipWrapClass =
  "inline-flex items-center gap-2.5 rounded-xl border border-white/[0.09] bg-surface px-4 py-2.5 text-sm text-foreground/90 shadow-[0_1px_10px_rgba(0,0,0,0.14)]";

export function SafetyControlSection() {
  const m = useMotionPrefs();
  const content = useLandingContent()?.safetyControl;

  if (!content) {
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
          <header className="mb-10 max-w-2xl">
            <p className="text-accent text-sm type-eyebrow mb-4">
              {content.eyebrow ?? "Segurança e controle"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5 leading-tight max-w-xl">
              {content.title}
            </h2>
            <p className="text-muted leading-relaxed max-w-xl">
              {content.description}
            </p>
          </header>

          <ul className="flex flex-wrap gap-3 list-none">
            {chips.map((chip, i) => (
              <li key={chip.label}>
                <motion.div
                  {...m.card(i)}
                  viewport={m.viewport}
                  className={chipWrapClass}
                >
                  <chip.icon size={15} className="shrink-0 text-accent" />
                  {chip.label}
                </motion.div>
              </li>
            ))}
          </ul>

          {content.closing && (
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted">
              {content.closing}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
