"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Package,
  Bot,
  Mail,
  AlignLeft,
  ClipboardList,
  Tags,
  Search,
} from "lucide-react";

const examples = [
  {
    icon: BarChart3,
    title: "Relatório financeiro automático",
    description:
      "Pare de montar relatórios mensais copiando dados entre planilhas.",
  },
  {
    icon: Package,
    title: "Dashboard de vendas e estoque",
    description:
      "Veja seus números principais em um só painel, sem abrir vários arquivos.",
  },
  {
    icon: Bot,
    title: "Agente para documentos internos",
    description:
      "Faça perguntas sobre PDFs, contratos, propostas ou manuais e encontre respostas mais rápido.",
  },
  {
    icon: ClipboardList,
    title: "Resumo diário da operação",
    description:
      "Receba os principais acontecimentos do dia por e-mail ou WhatsApp.",
  },
  {
    icon: Tags,
    title: "Classificação de leads, pedidos ou chamados",
    description:
      "Organize solicitações automaticamente e reduza triagem manual.",
  },
  {
    icon: AlignLeft,
    title: "Consolidação de planilhas",
    description:
      "Transforme vários arquivos espalhados em uma visão única e confiável.",
  },
  {
    icon: Mail,
    title: "Follow-up automático",
    description:
      "Evite oportunidades esquecidas com lembretes e mensagens automatizadas.",
  },
  {
    icon: Search,
    title: "Busca inteligente em arquivos",
    description:
      "Encontre informações importantes sem procurar manualmente documento por documento.",
  },
];

export function Examples() {
  return (
    <section id="exemplos" className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Exemplos do que podemos automatizar
          </h2>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Não teoria — exemplos concretos de soluções que podem ser aplicadas
            em operações reais.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {examples.map((example, i) => (
            <motion.div
              key={example.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="h-full bg-surface border border-white/[0.08] rounded-xl p-6 hover:border-accent/25 transition-colors duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <example.icon size={20} className="text-accent" />
              </div>
              <h3 className="text-foreground font-semibold text-sm mb-2 leading-snug">
                {example.title}
              </h3>
              <p className="text-muted text-xs leading-relaxed">
                {example.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
