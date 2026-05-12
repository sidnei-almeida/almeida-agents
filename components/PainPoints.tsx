"use client";

import { motion } from "framer-motion";

const pains = [
  "Relatórios montados à mão",
  "Planilhas espalhadas",
  "Copiar e colar entre sistemas",
  "Follow-ups esquecidos",
  "Dados difíceis de confiar",
  "Perguntas repetitivas para a equipe",
];

export function PainPoints() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-accent text-sm font-medium uppercase tracking-widest mb-8"
        >
          O problema
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
        >
          O problema geralmente não é{" "}
          <span className="text-muted font-normal">falta de ferramenta.</span>
          <br />É o excesso de trabalho manual entre elas.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-muted text-lg leading-relaxed mb-10"
        >
          Se você reconhece algum desses no dia a dia, automação pode ajudar:
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3"
        >
          {pains.map((pain) => (
            <span
              key={pain}
              className="px-4 py-2 rounded-full border border-white/[0.10] bg-background text-muted text-sm"
            >
              {pain}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 text-muted text-sm"
        >
          Isso é exatamente o que a gente resolve.{" "}
          <a
            href="#contato"
            className="text-accent hover:text-accent-soft underline underline-offset-4 transition-colors"
          >
            Fale com a gente →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
