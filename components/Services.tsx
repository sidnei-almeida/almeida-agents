"use client";

import { motion } from "framer-motion";
import { Bot, Zap, BarChart3, Plug } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Automações de processos",
    description:
      "Fluxos que reduzem tarefas manuais, atualizam informações, geram alertas e organizam rotinas repetitivas.",
  },
  {
    icon: Bot,
    title: "Agentes de IA",
    description:
      "Assistentes internos para consultar documentos, responder dúvidas, resumir informações e apoiar tarefas operacionais.",
  },
  {
    icon: BarChart3,
    title: "Dashboards gerenciais",
    description:
      "Painéis para acompanhar vendas, estoque, financeiro, atendimento ou operação com indicadores claros.",
  },
  {
    icon: Plug,
    title: "Integrações e relatórios",
    description:
      "Conexão entre planilhas, APIs, bancos de dados e ferramentas para gerar relatórios automáticos e dados mais confiáveis.",
  },
];

export function Services() {
  return (
    <section id="solucoes" className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Soluções
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-lg">
            Soluções práticas para processos reais
          </h2>
          <p className="text-muted max-w-lg leading-relaxed">
            Nem todo problema precisa de uma grande plataforma. Muitas vezes,
            uma automação bem feita, um dashboard claro ou um agente interno
            já muda a rotina da equipe.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="h-full bg-surface border border-white/[0.07] rounded-2xl p-6 shadow-[0_1px_16px_rgba(0,0,0,0.18)] hover:border-accent/25 hover:shadow-[0_4px_28px_rgba(0,0,0,0.28)] transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-accent/[0.08] flex items-center justify-center mb-5 group-hover:bg-accent/[0.14] transition-colors duration-300">
                <service.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2 leading-snug">
                {service.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
