"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";

const defaultExamples = [
  {
    title: "Relatório financeiro automático",
    before: "Alguém coleta dados manualmente, atualiza planilhas e monta o relatório toda semana.",
    after: "Um fluxo automatizado pode consolidar os dados e gerar um resumo para análise, com menos trabalho manual.",
  },
  {
    title: "Dashboard de vendas e estoque",
    before: "As informações ficam espalhadas em planilhas, mensagens e sistemas que não se falam.",
    after: "Gestores acompanham indicadores atualizados em um painel único, sem precisar perguntar.",
  },
  {
    title: "Agente para documentos internos",
    before: "A equipe perde tempo procurando informações em PDFs, manuais, contratos e arquivos antigos.",
    after: "Um agente apoia respostas com base nos documentos da empresa, com mais agilidade que a busca manual.",
  },
  {
    title: "Follow-up automático",
    before: "Clientes e leads ficam sem retorno porque tudo depende de alguém lembrar de entrar em contato.",
    after: "Alertas e mensagens automáticas reduzem o risco de acompanhamentos importantes ficarem sem retorno.",
  },
  {
    title: "Resumo diário da operação",
    before: "O gestor precisa perguntar para várias pessoas como foi o dia e o que está pendente.",
    after: "Um resumo automático mostra pendências, números e pontos de atenção no horário programado.",
  },
  {
    title: "Consolidação de planilhas",
    before: "Dados de vendas, estoque ou atendimento espalhados em arquivos diferentes, sem padrão.",
    after: "Todos os arquivos consolidados automaticamente em uma visão única e confiável.",
  },
];

export function Examples() {
  const content = useLandingContent()?.examples;
  const examples = content?.examples ?? defaultExamples;
  const footerCta = content?.cta ?? {
    label: "Descreva seu processo e veja o que é possível →",
    href: "#contato",
  };

  return (
    <section id="exemplos" className="relative overflow-hidden py-20 md:py-28">
      <div className={landingSectionContainerClass}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <LandingSectionHeader
            eyebrow={content?.eyebrow ?? "Na prática"}
            title={
              content?.title ?? "Exemplos de automação para pequenas empresas"
            }
            description={
              content?.subtitle ??
              "Cenários que costumam ter potencial de automação, dependendo do processo e das ferramentas."
            }
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {examples.map((ex, i) => (
            <motion.div
              key={ex.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex h-full flex-col bg-surface border border-white/[0.07] rounded-2xl p-6 shadow-[0_1px_16px_rgba(0,0,0,0.16)]"
            >
              <h3 className="mb-4 min-h-[2.25rem] text-sm font-semibold text-foreground leading-snug text-pretty">
                {ex.title}
              </h3>

              <div className="flex flex-1 flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/[0.14]">
                    <X size={8} className="text-muted/65" strokeWidth={2.5} />
                  </span>
                  <p className="text-xs leading-relaxed text-foreground/[0.58] line-through decoration-foreground/25 text-pretty">
                    {ex.before}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15">
                    <Check size={8} className="text-accent" strokeWidth={2.5} />
                  </span>
                  <p className="text-xs leading-relaxed text-foreground/[0.82] text-pretty">
                    {ex.after}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <p className="text-muted text-sm mb-4">
            {content?.footer ??
              "Esses são só exemplos. Cada empresa tem um processo diferente."}
          </p>
          <a
            href={footerCta.href}
            className="inline-flex items-center gap-2 text-accent hover:text-accent-soft text-sm font-semibold underline underline-offset-4 decoration-accent/40 transition-colors"
          >
            {footerCta.label}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
