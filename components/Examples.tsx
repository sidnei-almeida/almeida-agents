"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const examples = [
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
  return (
    <section id="exemplos" className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent text-sm type-eyebrow mb-4">
            Na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-xl leading-tight">
            Exemplos de automação para pequenas empresas
          </h2>
          <p className="text-muted leading-relaxed max-w-md">
            Cenários que costumam ter potencial de automação, dependendo do
            processo e das ferramentas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {examples.map((ex, i) => (
            <motion.div
              key={ex.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-surface border border-white/[0.07] rounded-2xl p-6 shadow-[0_1px_16px_rgba(0,0,0,0.16)] flex flex-col gap-4"
            >
              <h3 className="text-sm font-semibold text-foreground leading-snug">
                {ex.title}
              </h3>

              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-4 h-4 rounded-full border border-white/[0.14] flex items-center justify-center shrink-0">
                    <X size={8} className="text-muted/50" strokeWidth={2.5} />
                  </span>
                  <p className="text-muted/70 text-xs leading-relaxed line-through decoration-white/15">
                    {ex.before}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                    <Check size={8} className="text-accent" strokeWidth={2.5} />
                  </span>
                  <p className="text-foreground/90 text-xs leading-relaxed">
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
            Esses são só exemplos. Cada empresa tem um processo diferente.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-soft text-sm font-medium underline underline-offset-4 transition-colors"
          >
            Descreva seu processo e veja o que é possível →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
