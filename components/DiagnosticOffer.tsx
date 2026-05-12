"use client";

import { motion } from "framer-motion";
import { Check, Compass } from "lucide-react";

const points = [
  "Sem compromisso",
  "Foco em um problema real da sua operação",
  "Próximo passo claro para começar pequeno",
];

export function DiagnosticOffer() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-surface border border-white/[0.08] rounded-2xl px-6 py-8 sm:p-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(214,168,79,0.06)_0%,transparent_60%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Compass size={20} className="text-accent" />
            </div>

            <div className="flex-1">
              <p className="text-accent text-xs font-medium uppercase tracking-widest mb-2">
                Oferta inicial
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3 leading-snug">
                Diagnóstico gratuito de automação
              </h3>
              <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
                Em uma conversa rápida, mapeamos um processo manual da sua
                empresa e mostramos se ele pode virar uma automação, dashboard
                ou agente de IA.
              </p>

              <ul className="grid sm:grid-cols-3 gap-3 sm:gap-4">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                      <Check
                        size={10}
                        className="text-accent"
                        strokeWidth={2.5}
                      />
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
