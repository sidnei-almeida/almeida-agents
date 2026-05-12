"use client";

import { motion } from "framer-motion";
import { Bot, Zap, BarChart3, Plug } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Agentes de IA",
    description:
      "Agentes que leem documentos, respondem dúvidas, qualificam leads e registram informações — liberando o time das tarefas de triagem e resposta repetitiva.",
    tags: ["Atendimento", "Triagem", "Base de conhecimento"],
  },
  {
    icon: Zap,
    title: "Automação de Processos",
    description:
      "Aprovações, notificações, preenchimentos e envios que hoje dependem de alguém lembrar de fazer. Passam a acontecer automaticamente.",
    tags: ["Workflows", "Aprovações", "Notificações"],
  },
  {
    icon: BarChart3,
    title: "Dashboards & Dados",
    description:
      "Painéis com os indicadores que importam para você: vendas, estoque, financeiro, operação. Atualizados em tempo real, sem trabalho manual.",
    tags: ["Relatórios", "KPIs", "BI"],
  },
  {
    icon: Plug,
    title: "Integrações",
    description:
      "Fazemos seus sistemas conversarem entre si. CRM, ERP, planilhas e ferramentas favoritas trocando dados sem você precisar copiar nada.",
    tags: ["CRM", "ERP", "APIs"],
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Serviços
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Soluções sob medida para o seu negócio
          </h2>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Não vendemos software pronto. Entendemos o seu processo e
            construímos exatamente o que o seu negócio precisa — sem enrolação.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full bg-surface border border-white/[0.08] rounded-2xl p-6 sm:p-8 hover:border-accent/30 transition-colors duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <service.icon size={24} className="text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted leading-relaxed mb-6 text-sm">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-muted bg-surface-soft border border-white/[0.06] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
