"use client";

import { motion, useReducedMotion } from "framer-motion";
import { X, Check } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";

/** Largura única do bloco (header + comparação + gráfico), centralizado na seção */
const beforeAfterBlockClass = "mx-auto w-full max-w-3xl";

const defaultRows = [
  {
    before: "Planilhas atualizadas manualmente",
    after: "Fluxos automatizados e recorrentes",
  },
  {
    before: "Informações espalhadas em sistemas diferentes",
    after: "Dados centralizados em um único painel",
  },
  {
    before: "Relatórios demorados e propensos a erro",
    after: "Relatórios gerados automaticamente",
  },
  {
    before: "Follow-ups esquecidos",
    after: "Alertas e acompanhamentos automáticos",
  },
  {
    before: "Decisões sem visibilidade clara",
    after: "Dashboards com indicadores atualizados conforme a fonte de dados",
  },
  {
    before: "Dependência de uma pessoa específica",
    after: "Processo documentado e mais fácil de repetir",
  },
];

export function BeforeAfter() {
  const reduced = useReducedMotion();
  const content = useLandingContent()?.beforeAfter;
  const rows = content?.rows ?? defaultRows;

  return (
    <section className="relative overflow-hidden bg-surface-soft py-20 md:py-28">
      <div className={landingSectionContainerClass}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={beforeAfterBlockClass}
        >
          <LandingSectionHeader
            className="mb-8 max-w-none md:mb-10"
            eyebrow={content?.eyebrow ?? "A diferença na prática"}
            title={content?.title ?? "Menos manual onde faz sentido automatizar."}
            description={
              content?.subtitle ??
              "Não se trata de substituir sua operação. A ideia é tirar peso das tarefas repetitivas e dar mais clareza para quem precisa decidir."
            }
          />

          <div className="w-full">
            <div
              className="mb-0 grid grid-cols-2 gap-x-4 border-b border-white/[0.06] pb-3 sm:gap-x-6"
              aria-hidden
            >
              <p className="text-xs type-eyebrow text-muted/60">Antes</p>
              <p className="text-xs type-eyebrow text-accent">Depois</p>
            </div>

            <div className="flex w-full flex-col divide-y divide-white/[0.06]">
              {rows.map((row, i) => (
                <motion.div
                  key={`${row.before}-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="grid grid-cols-2 gap-x-4 py-4 sm:gap-x-6 sm:py-5"
                >
                  <div className="flex min-w-0 items-start gap-2 sm:gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/[0.12] sm:h-5 sm:w-5">
                      <X
                        size={9}
                        className="text-muted/55"
                        strokeWidth={2.5}
                      />
                    </span>
                    <p className="min-w-0 text-xs leading-snug text-foreground/[0.52] line-through decoration-foreground/20 sm:text-sm">
                      {row.before}
                    </p>
                  </div>
                  <div className="flex min-w-0 items-start gap-2 sm:gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15 sm:h-5 sm:w-5">
                      <Check
                        size={9}
                        className="text-accent"
                        strokeWidth={2.5}
                      />
                    </span>
                    <p className="min-w-0 text-xs font-medium leading-snug text-foreground sm:text-sm">
                      {row.after}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={
              reduced ? { duration: 0 } : { duration: 0.6, delay: 0.2 }
            }
            className="mt-8 w-full rounded-2xl border border-white/[0.07] bg-surface p-6 shadow-[0_2px_20px_rgba(0,0,0,0.20)] sm:mt-10 sm:p-8"
          >
            <p className="mb-6 text-xs type-eyebrow text-muted/70">
              {content?.chartEyebrow ?? "Exemplo de rotina operacional"}
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="text-sm text-muted">
                    {content?.chartBeforeLabel ?? "Antes manual"}
                  </span>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-muted">
                    8h / semana
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.8, delay: 0.3, ease: "easeOut" }
                    }
                    className="h-full rounded-full bg-white/[0.20]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-foreground">
                    {content?.chartAfterLabel ?? "Com automação"}
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-accent">
                    2h / semana
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "25%" }}
                    viewport={{ once: true }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.8, delay: 0.5, ease: "easeOut" }
                    }
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="whitespace-nowrap rounded-full border border-accent/[0.14] bg-accent/[0.08] px-3 py-1 text-xs font-semibold text-accent">
                {content?.chartBadge ?? "−6h por semana em rotina manual"}
              </span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted/60">
              {content?.chartDisclaimer ??
                "Exemplo ilustrativo. O impacto real depende do processo, volume de trabalho e ferramentas envolvidas."}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
