"use client";

import { motion } from "framer-motion";

const chips = [
  "Processos em planilhas",
  "Equipe sobrecarregada",
  "Dados espalhados",
  "Gestão sem visibilidade",
];

export function ForWhom() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 border-y border-white/[0.06]">
      {/* Gradiente ambiental sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_60%_50%,rgba(201,162,76,0.032)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Coluna esquerda — identificação */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.18em] mb-5">
              Para quem é
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight mb-5">
              Para empresas que ainda dependem{" "}
              <span className="text-muted font-normal">demais do manual</span>
            </h2>
            <p className="text-muted leading-relaxed max-w-sm mb-0">
              Se a operação depende de planilhas, mensagens, conferências e
              controles espalhados, provavelmente existe algo que pode ser
              simplificado.
            </p>
          </motion.div>

          {/* Coluna direita — statement + chips */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            {/* Statement tipográfico com linha vertical dourada */}
            <div className="flex gap-5 items-start">
              <div className="w-px self-stretch bg-gradient-to-b from-accent/60 via-accent/30 to-transparent shrink-0 mt-1" />
              <blockquote>
                <p className="text-xl sm:text-2xl font-semibold text-foreground leading-snug tracking-tight mb-0">
                  Não é sobre substituir sua equipe.
                </p>
                <p className="text-xl sm:text-2xl font-normal text-muted leading-snug tracking-tight">
                  É sobre tirar peso das tarefas que travam a rotina.
                </p>
              </blockquote>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-lg border border-white/[0.09] bg-surface/60 text-muted/75 text-xs font-medium tracking-wide"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Fechamento */}
            <p className="text-muted/45 text-xs leading-relaxed max-w-xs">
              Se alguma dessas situações parece familiar, as soluções abaixo
              mostram por onde começar.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
