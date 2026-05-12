"use client";

import { motion } from "framer-motion";

export function Results() {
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
      </div>
    </section>
  );
}
