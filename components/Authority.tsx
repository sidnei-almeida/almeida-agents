"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrainCircuit, Database, Workflow } from "lucide-react";

const cards = [
  {
    icon: BrainCircuit,
    title: "IA aplicada",
    desc: "Experiência com Machine Learning, modelos preditivos, agentes, análise de documentos e visão computacional.",
  },
  {
    icon: Database,
    title: "Dados e dashboards",
    desc: "Criação de painéis, pipelines, análise de indicadores, APIs e visualizações para apoiar decisões.",
  },
  {
    icon: Workflow,
    title: "Fluxos integrados",
    desc: "Desenvolvimento de fluxos que conectam ferramentas, tratam dados e reduzem tarefas manuais no escopo combinado.",
  },
];

export function Authority() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">

          {/* Coluna esquerda — texto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logomagro.png"
                alt=""
                width={1254}
                height={1254}
                className="h-9 w-9 object-contain shrink-0 opacity-90"
                aria-hidden
              />
              <p className="text-accent text-sm type-eyebrow mb-0">
                Base técnica
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5 leading-tight">
              IA aplicada com visão prática de negócio
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              A Almeida & Nunes Tech reúne profissionais com experiência em projetos
              de machine learning, visão computacional, dashboards, APIs,
              automações e sistemas aplicados a problemas reais de operação.
            </p>
            <p className="text-muted leading-relaxed">
              A proposta não é usar tecnologia pela tecnologia. Cada solução
              nasce de uma dor operacional específica e é construída para
              apoiar clareza, reduzir trabalho repetitivo e facilitar decisões
              quando o processo e os dados permitem.
            </p>
          </motion.div>

          {/* Coluna direita — cards de autoridade */}
          <div className="flex flex-col gap-4">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-surface border border-white/[0.07] rounded-2xl p-6 flex gap-4 shadow-[0_1px_16px_rgba(0,0,0,0.16)]"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/[0.08] flex items-center justify-center shrink-0">
                  <card.icon size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-muted/80 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
