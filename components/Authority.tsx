"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Database, Workflow } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";

const defaultCards = [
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

const defaultIcons = defaultCards.map((card) => card.icon);

export function Authority() {
  const content = useLandingContent()?.authority;
  const cards = content?.cards ?? defaultCards;

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_20%_50%,rgba(201,162,76,0.028)_0%,transparent_68%)]" />

      <div className={landingSectionContainerClass}>
        <motion.div
          className="relative z-10 grid items-start gap-10 md:grid-cols-[1fr_1fr] md:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 xl:gap-20"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="min-w-0">
            <LandingSectionHeader
              className="mb-6 max-w-none md:mb-7"
              eyebrow={content?.eyebrow ?? "Base técnica"}
              title={content?.title ?? "IA aplicada com visão prática de negócio"}
              description={
                content?.description ??
                "A Almeida & Nunes Tech reúne profissionais com experiência em projetos de machine learning, visão computacional, dashboards, APIs, automações e sistemas aplicados a problemas reais de operação."
              }
            />
            <p className="max-w-xl text-sm leading-[1.7] text-pretty text-foreground/[0.78] sm:text-[0.9375rem] lg:max-w-lg">
              {content?.description2 ??
                "A proposta não é usar tecnologia pela tecnologia. Cada solução nasce de uma dor operacional específica e é construída para apoiar clareza, reduzir trabalho repetitivo e facilitar decisões quando o processo e os dados permitem."}
            </p>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-4 sm:gap-5">
            {cards.map((card, i) => {
              const Icon = card.icon ?? defaultIcons[i] ?? BrainCircuit;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-white/[0.07] bg-surface p-5 shadow-[0_1px_16px_rgba(0,0,0,0.16)] sm:gap-5 sm:p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/[0.08] sm:h-11 sm:w-11">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1.5 text-sm font-semibold text-foreground sm:text-[0.9375rem]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground/[0.68]">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
