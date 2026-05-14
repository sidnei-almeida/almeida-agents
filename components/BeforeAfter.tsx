"use client";

import { motion, useReducedMotion } from "framer-motion";
import { X, Check } from "lucide-react";

const rows = [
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
    after: "Dashboards com indicadores em tempo real",
  },
  {
    before: "Dependência de uma pessoa específica",
    after: "Processo documentado e escalável",
  },
];

export function BeforeAfter() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            A diferença na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Antes manual. Depois automatizado.
          </h2>
          <p className="text-muted leading-relaxed max-w-xl">
            Não se trata de substituir sua operação. A ideia é tirar peso das tarefas
            repetitivas e dar mais clareza para quem precisa decidir.
          </p>
        </motion.div>

        {/* Cabeçalho da tabela */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-10 mb-4 px-3 sm:px-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted/60">
            Antes
          </p>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Depois
          </p>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.06]">
          {rows.map((row, i) => (
            <motion.div
              key={row.before}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 py-4 sm:py-5 px-3 sm:px-4 rounded-xl hover:bg-surface/60 transition-colors duration-200"
            >
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-white/[0.12] flex items-center justify-center shrink-0">
                  <X size={9} className="text-muted/50" strokeWidth={2.5} />
                </span>
                <p className="text-muted text-xs sm:text-sm leading-snug line-through decoration-white/20">
                  {row.before}
                </p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                  <Check size={9} className="text-accent" strokeWidth={2.5} />
                </span>
                <p className="text-foreground text-xs sm:text-sm font-medium leading-snug">
                  {row.after}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini gráfico comparativo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={reduced ? { duration: 0 } : { duration: 0.6, delay: 0.2 }}
          className="mt-8 bg-surface border border-white/[0.07] rounded-2xl p-6 sm:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.20)]"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted/70 mb-6">
            Exemplo de rotina operacional
          </p>

          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted">Antes manual</span>
                <span className="text-sm text-muted font-medium tabular-nums">8h / semana</span>
              </div>
              <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={reduced ? { duration: 0 } : { duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="h-full bg-white/[0.20] rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-foreground font-medium">Com automação</span>
                <span className="text-sm text-accent font-semibold tabular-nums">2h / semana</span>
              </div>
              <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "25%" }}
                  viewport={{ once: true }}
                  transition={reduced ? { duration: 0 } : { duration: 0.8, delay: 0.5, ease: "easeOut" }}
                  className="h-full bg-accent rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.06]" />
            <span className="text-xs font-semibold text-accent bg-accent/[0.08] border border-accent/[0.14] rounded-full px-3 py-1 whitespace-nowrap">
              −6h por semana em rotina manual
            </span>
            <div className="h-px flex-1 bg-white/[0.06]" />
          </div>

          <p className="mt-4 text-xs text-muted/60 leading-relaxed">
            Exemplo baseado em benchmark. O impacto real depende do processo e do volume de trabalho.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
