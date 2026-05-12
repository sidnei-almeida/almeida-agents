"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const rows = [
  {
    before: "Relatórios montados à mão toda semana",
    after: "Relatórios gerados automaticamente",
  },
  {
    before: "Dados espalhados em planilhas",
    after: "Indicadores reunidos em um painel",
  },
  {
    before: "Follow-ups esquecidos",
    after: "Lembretes e mensagens automatizadas",
  },
  {
    before: "Decisão no achismo",
    after: "Decisão baseada em dados atualizados",
  },
];

export function BeforeAfter() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            A diferença na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Antes manual. Depois automatizado.
          </h2>
        </motion.div>

        {/* Cabeçalho */}
        <div className="grid grid-cols-2 gap-4 mb-4 px-4">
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
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="grid grid-cols-2 gap-4 py-5 px-4 rounded-xl hover:bg-surface/60 transition-colors duration-200"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-5 h-5 rounded-full border border-white/[0.12] flex items-center justify-center shrink-0">
                  <X size={10} className="text-muted/50" strokeWidth={2.5} />
                </span>
                <p className="text-muted text-sm leading-snug line-through decoration-white/20">
                  {row.before}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                  <Check size={10} className="text-accent" strokeWidth={2.5} />
                </span>
                <p className="text-foreground text-sm font-medium leading-snug">
                  {row.after}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
