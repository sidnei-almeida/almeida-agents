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

const items = [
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

export function WhatCanBeAutomated() {
  return (
    <section
      id="o-que-automatizar"
      className="relative overflow-hidden py-20 md:py-28 border-y border-white/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-6xl mx-auto px-6"
      >
        <p className="text-accent text-sm type-eyebrow mb-4">Escopo</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-2xl leading-tight">
          O que pode ser automatizado
        </h2>
        <p className="text-muted max-w-2xl leading-relaxed mb-10">
          Cada empresa tem uma rotina diferente. Na avaliação inicial, mapeamos
          processos repetitivos e indicamos o que costuma ter potencial de
          automação — sem prometer que tudo se aplica ao seu caso.
        </p>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="bg-surface border border-white/[0.07] rounded-2xl p-5 shadow-[0_1px_16px_rgba(0,0,0,0.16)]"
            >
              <motion.div
                className="w-10 h-10 rounded-xl bg-accent/[0.08] flex items-center justify-center mb-4"
                aria-hidden
              >
                <item.icon size={20} className="text-accent" />
              </motion.div>
              <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-muted text-xs leading-relaxed">{item.desc}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
