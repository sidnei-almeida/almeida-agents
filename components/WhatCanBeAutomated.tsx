"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Bot,
  FileSpreadsheet,
  GitMerge,
  LayoutDashboard,
  MessageSquare,
  FileText,
} from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";

const defaultItems = [
  {
    icon: FileText,
    title: "Relatórios semanais",
    desc: "Automação de relatórios que hoje são montados à mão, com dados reunidos de várias fontes.",
  },
  {
    icon: FileSpreadsheet,
    title: "Planilhas e controles internos",
    desc: "Rotinas em Excel ou Google Sheets: atualização, validação e consolidação de planilhas manuais.",
  },
  {
    icon: MessageSquare,
    title: "Follow-ups comerciais",
    desc: "Lembretes e acompanhamentos para reduzir esquecimentos em vendas e atendimento.",
  },
  {
    icon: Bell,
    title: "Alertas e notificações",
    desc: "Avisos quando um indicador muda, um prazo vence ou uma etapa fica pendente.",
  },
  {
    icon: GitMerge,
    title: "Consolidação de dados",
    desc: "Juntar informações de planilhas, e-mails e sistemas em uma visão mais confiável.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards gerenciais",
    desc: "Painéis para pequenas empresas acompanharem vendas, estoque, financeiro ou operação.",
  },
  {
    icon: BarChart3,
    title: "Integração entre ferramentas",
    desc: "Conexão entre planilhas, APIs, WhatsApp, e-mail e sistemas que hoje não se comunicam.",
  },
  {
    icon: Bot,
    title: "Atendimento ou triagem com IA",
    desc: "Agentes de IA para apoiar consultas internas ou triagem inicial, com controle humano.",
  },
];

const defaultIcons = defaultItems.map((item) => item.icon);

export function WhatCanBeAutomated() {
  const content = useLandingContent()?.whatCanBeAutomated;
  const items = content?.items ?? defaultItems;

  return (
    <section
      id="o-que-automatizar"
      className="relative overflow-hidden py-20 md:py-28 border-y border-white/[0.06]"
    >
      <div className={landingSectionContainerClass}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <LandingSectionHeader
            eyebrow={content?.eyebrow ?? "Escopo"}
            title={content?.title ?? "O que pode ser automatizado"}
            description={
              content?.subtitle ??
              "Cada empresa tem uma rotina diferente. Na avaliação inicial, mapeamos processos repetitivos e indicamos o que costuma ter potencial de automação — sem prometer que tudo se aplica ao seu caso."
            }
          />
        </motion.div>

        <ul className="grid w-full grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-5 items-stretch">
          {items.map((item, i) => {
            const Icon = item.icon ?? defaultIcons[i] ?? FileText;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="flex h-full flex-col bg-surface border border-white/[0.07] rounded-2xl p-5 shadow-[0_1px_16px_rgba(0,0,0,0.16)]"
              >
                <div
                  className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/[0.08]"
                  aria-hidden
                >
                  <Icon size={20} className="text-accent" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground leading-snug text-pretty">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-foreground/[0.68] text-pretty">
                  {item.desc}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
