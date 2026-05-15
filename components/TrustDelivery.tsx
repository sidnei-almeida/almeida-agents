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

const chipGridClass =
  "flex min-h-[3.25rem] w-full items-center gap-3 rounded-xl border border-white/[0.10] bg-surface/65 px-4 py-3.5 text-sm font-medium leading-snug text-foreground/[0.92] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:min-h-[3.5rem] sm:px-[1.125rem]";

export function TrustDelivery() {
  const content = useLandingContent()?.trustDelivery;
  const isGrid = content?.chipLayout === "grid";
  const chips = content?.chips
    ? content.chips.map((label, i) => ({
        label,
        icon: defaultIcons[i % defaultIcons.length] ?? ShieldCheck,
      }))
    : defaultChips;

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className={landingSectionContainerClass}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {isGrid ? (
            <LandingSectionHeader
              className="mb-10 md:mb-12"
              eyebrow={content?.eyebrow ?? "Resultados"}
              title={content?.title ?? "O que a automação pode melhorar na prática"}
              description={
                content?.subtitle ??
                "Automação não é sobre complicar a empresa. É sobre simplificar rotinas que já tomam tempo demais."
              }
            />
          ) : (
            <header className="mb-10 max-w-2xl">
              <p className="text-accent text-sm type-eyebrow mb-4">
                {content?.eyebrow ?? "Segurança e controle"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5 leading-tight max-w-xl">
                {content?.title ?? "Automação com controle, não com caixa-preta"}
              </h2>
              <p className="text-muted leading-relaxed max-w-xl">
                {content?.subtitle ??
                  "As soluções são pensadas para apoiar sua equipe, não para criar dependência de uma tecnologia que ninguém entende. Priorizamos escopo claro, validação, rastreabilidade e controle humano em cada etapa."}
              </p>
            </header>
          )}

          <ul
            className={
              isGrid
                ? "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3 lg:gap-4"
                : "flex flex-wrap gap-3 list-none"
            }
            aria-label={
              isGrid
                ? "Benefícios que a automação pode trazer na prática"
                : undefined
            }
          >
            {chips.map((chip, i) => (
              <li key={chip.label} className={isGrid ? "min-w-0" : undefined}>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={isGrid ? chipGridClass : chipWrapClass}
                >
                  <span
                    className={
                      isGrid
                        ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/[0.08]"
                        : undefined
                    }
                    aria-hidden={isGrid}
                  >
                    <chip.icon
                      size={isGrid ? 16 : 15}
                      className="shrink-0 text-accent"
                    />
                  </span>
                  <span className={isGrid ? "min-w-0 text-pretty" : undefined}>
                    {chip.label}
                  </span>
                </motion.div>
              </li>
            ))}
          </ul>

          {(content?.closing ||
            (!isGrid &&
              "Quando há IA envolvida em decisões críticas, a automação alerta em vez de decidir sozinha. Você mantém o controle do processo.")) && (
            <p
              className={
                isGrid
                  ? "mt-10 max-w-2xl text-sm leading-relaxed text-pretty text-foreground/[0.58] md:mt-12"
                  : "mt-8 max-w-lg text-sm leading-relaxed text-muted"
              }
            >
              {content?.closing ??
                "Quando há IA envolvida em decisões críticas, a automação alerta em vez de decidir sozinha. Você mantém o controle do processo."}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
