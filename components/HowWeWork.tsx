"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";

const defaultSteps = [
  {
    number: "01",
    title: "Mapeamos o processo",
    description:
      "Entendemos como a tarefa é feita hoje, quais ferramentas são usadas e onde ocorre o retrabalho ou a perda de tempo.",
  },
  {
    number: "02",
    title: "Identificamos o que vale automatizar",
    description:
      "Nem tudo precisa de IA. Às vezes uma automação simples ou um dashboard bem estruturado resolve melhor e mais rápido.",
  },
  {
    number: "03",
    title: "Construímos uma primeira versão",
    description:
      "Criamos um fluxo funcional, validamos com dados reais e ajustamos conforme a rotina da empresa.",
  },
  {
    number: "04",
    title: "Entregamos com clareza",
    description:
      "Você recebe uma solução documentada, simples de acompanhar e alinhada ao processo da equipe. Sem caixa-preta.",
  },
];

export function HowWeWork() {
  const content = useLandingContent()?.howWeWork;
  const steps = content?.steps ?? defaultSteps;

  return (
    <section id="como-funciona" className="relative overflow-hidden py-20 md:py-28 bg-surface-soft">
      <div className={landingSectionContainerClass}>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">

          {/* Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <LandingSectionHeader
                eyebrow={content?.eyebrow ?? "Como trabalhamos"}
                title={
                  content?.title ?? "Como funciona o diagnóstico de automação"
                }
                description={
                  content?.subtitle ??
                  "Um processo em 4 etapas para alinhar expectativas e escopo antes de avançar — com transparência em cada fase."
                }
              />
            </motion.div>

            <div className="relative">
              <div className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/40 via-accent/15 to-transparent" />

              <div className="flex flex-col gap-10">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="relative shrink-0 w-10 flex flex-col items-center">
                      <span className="w-[14px] h-[14px] rounded-full border-2 border-accent bg-surface-soft mt-1.5" />
                    </div>

                    <div className="pb-2">
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="text-accent/40 text-xs font-bold tabular-nums tracking-widest">
                          {step.number}
                        </span>
                        <h3 className="text-foreground font-semibold text-lg">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-muted text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Foto editorial */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full max-w-sm mx-auto md:max-w-none md:sticky md:top-28"
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_4px_32px_rgba(0,0,0,0.35)]">
              <Image
                src="/photo-consulting.png"
                alt="Profissional analisando processos e sistemas para automação empresarial"
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent"
                aria-hidden
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
