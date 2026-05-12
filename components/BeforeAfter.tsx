"use client";

import { motion } from "framer-motion";
import { ArrowRight, X, Check } from "lucide-react";

const comparisons = [
  {
    before: "Relatórios feitos manualmente toda semana",
    after: "Relatórios gerados automaticamente",
  },
  {
    before: "Dados espalhados em planilhas",
    after: "Indicadores reunidos em um painel",
  },
  {
    before: "Perguntas repetitivas para a equipe",
    after: "Agente de IA consultando documentos internos",
  },
  {
    before: "Follow-ups esquecidos",
    after: "Lembretes e mensagens automatizadas",
  },
];

export function BeforeAfter() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            A diferença na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Antes manual. Depois automatizado.
          </h2>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Pequenas mudanças no fluxo, grande diferença no dia a dia da
            operação.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {comparisons.map((item, i) => (
            <motion.div
              key={item.before}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="h-full bg-surface border border-white/[0.08] rounded-2xl p-6 sm:p-7"
            >
              {/* Antes */}
              <div className="flex items-start gap-3 mb-5">
                <span className="mt-0.5 w-6 h-6 rounded-full border border-white/[0.12] bg-background flex items-center justify-center shrink-0">
                  <X size={12} className="text-muted/70" strokeWidth={2.5} />
                </span>
                <div className="flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted/70 mb-1">
                    Antes
                  </p>
                  <p className="text-muted text-sm leading-snug line-through decoration-white/15">
                    {item.before}
                  </p>
                </div>
              </div>

              {/* Conector */}
              <div className="flex items-center gap-2 ml-3 mb-5">
                <div className="w-px h-5 bg-gradient-to-b from-white/[0.08] to-accent/40" />
                <ArrowRight size={14} className="text-accent/70" />
                <div className="flex-1 h-px bg-gradient-to-r from-accent/30 to-transparent" />
              </div>

              {/* Depois */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                  <Check
                    size={12}
                    className="text-accent"
                    strokeWidth={2.5}
                  />
                </span>
                <div className="flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-accent mb-1">
                    Depois
                  </p>
                  <p className="text-foreground text-sm font-medium leading-snug">
                    {item.after}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
