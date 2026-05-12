"use client";

import { motion } from "framer-motion";

const categories = [
  {
    label: "Operação",
    items: [
      {
        title: "Resumo diário da operação",
        detail: "Receba os principais acontecimentos do dia por e-mail ou WhatsApp.",
      },
      {
        title: "Follow-up automático",
        detail: "Evite oportunidades esquecidas com lembretes e mensagens automatizadas.",
      },
      {
        title: "Classificação de pedidos, mensagens ou chamados",
        detail: "Organize solicitações automaticamente e reduza triagem manual.",
      },
    ],
  },
  {
    label: "Dados",
    items: [
      {
        title: "Relatório financeiro automático",
        detail: "Pare de montar relatórios copiando dados entre planilhas.",
      },
      {
        title: "Consolidação de planilhas",
        detail: "Vários arquivos espalhados em uma visão única e confiável.",
      },
      {
        title: "Dashboard de vendas, estoque ou atendimento",
        detail: "Seus números principais em um só painel, sempre atualizados.",
      },
    ],
  },
  {
    label: "IA",
    items: [
      {
        title: "Agente para documentos internos",
        detail: "Pergunte sobre PDFs, contratos, propostas ou manuais e encontre respostas rápido.",
      },
      {
        title: "Resumos automáticos",
        detail: "De mensagens, arquivos ou relatórios — sem precisar ler tudo.",
      },
      {
        title: "Busca inteligente em arquivos",
        detail: "Encontre informações importantes sem procurar documento por documento.",
      },
    ],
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
          className="mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-lg">
            Exemplos do que podemos automatizar
          </h2>
          <p className="text-muted leading-relaxed max-w-md">
            Não teoria — exemplos concretos que podem ser aplicados em operações
            reais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-5">
                {cat.label}
              </p>
              <ul className="flex flex-col gap-5">
                {cat.items.map((item) => (
                  <li key={item.title} className="flex flex-col gap-1">
                    <span className="text-foreground text-sm font-medium leading-snug">
                      {item.title}
                    </span>
                    <span className="text-muted/70 text-xs leading-relaxed">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
