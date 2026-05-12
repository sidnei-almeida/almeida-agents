"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Entendemos seus processos, gargalos e objetivos. Uma conversa de 30 minutos já traz clareza sobre os próximos passos.",
  },
  {
    number: "02",
    title: "Proposta",
    description:
      "Desenhamos a solução sob medida: escopo definido, prazo realista e entregáveis claros. Sem surpresas no meio do caminho.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Construímos, testamos e entregamos. Você acompanha o progresso e valida cada etapa antes do go-live.",
  },
  {
    number: "04",
    title: "Acompanhamento",
    description:
      "Suporte contínuo após a entrega. Ajustamos, evoluímos e garantimos que a solução funciona para o seu negócio.",
  },
];

export function HowWeWork() {
  return (
    <section id="como-funciona" className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Como trabalhamos
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Simples, transparente, sem enrolação
          </h2>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Um processo em 4 etapas para você saber exatamente o que esperar
            desde o primeiro contato até a solução em produção.
          </p>
        </motion.div>

        <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Linha vertical timeline só no mobile */}
          <div className="md:hidden absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              {/* Connector horizontal no desktop */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-full w-6 h-px bg-gradient-to-r from-accent/25 to-transparent" />
              )}
              {/* Dot da timeline no mobile */}
              <div className="md:hidden absolute left-0 top-7 w-[14px] h-[14px] rounded-full border-2 border-accent/60 bg-background" />

              <div className="bg-surface border border-white/[0.08] rounded-2xl p-6 h-full md:ml-0 ml-8">
                <span className="text-3xl font-bold text-accent/30 tabular-nums">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold text-foreground mt-3 mb-3">
                  {step.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
