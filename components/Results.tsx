"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Results() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      {/* Gradiente decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.04] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-accent text-sm font-medium uppercase tracking-widest mb-8"
        >
          Resultados
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
        >
          Menos retrabalho.{" "}
          <span className="text-accent">Menos erro operacional.</span>
          <br />
          Mais clareza para decidir.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted text-lg leading-relaxed max-w-2xl mx-auto mb-10"
        >
          A ideia não é adicionar mais uma ferramenta na rotina. É fazer as
          ferramentas atuais trabalharem melhor juntas.
        </motion.p>

        <motion.a
          href="#contato"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:text-accent-soft transition-colors underline underline-offset-4"
        >
          Agendar diagnóstico gratuito →
        </motion.a>

        {/* Card de benchmarks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-14 bg-surface border border-white/[0.07] rounded-2xl p-6 sm:p-8 text-left shadow-[0_2px_20px_rgba(0,0,0,0.22)]"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-7">
            Benchmarks de automação
          </p>

          <div className="flex flex-col gap-6">
            {[
              { label: "Tarefas administrativas", detail: "menos tempo manual", range: "30–50%", width: "42%" },
              { label: "Retrabalho operacional", detail: "menos correções e repetição", range: "20–40%", width: "32%" },
              { label: "Tempo para análise", detail: "mais foco em decisão", range: "20–40%", width: "32%" },
            ].map((metric, i) => (
              <div key={metric.label}>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <span className="text-sm text-foreground font-medium">{metric.label}</span>
                    <span className="text-xs text-muted/80 ml-2">{metric.detail}</span>
                  </div>
                  <span className="text-sm text-accent font-semibold tabular-nums shrink-0">{metric.range}</span>
                </div>
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: metric.width }}
                    viewport={{ once: true }}
                    transition={reduced ? { duration: 0 } : { duration: 0.9, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                    className="h-full bg-accent/70 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-muted/60 leading-relaxed">
            Números baseados em benchmarks de mercado. O impacto real depende do processo, volume e qualidade dos dados.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
