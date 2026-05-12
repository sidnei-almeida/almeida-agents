"use client";

import { motion } from "framer-motion";
import { Bot, Zap, BarChart3, Plug } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Agentes de IA",
    description:
      "Leem documentos, respondem dúvidas e qualificam leads — liberando o time das tarefas de triagem.",
  },
  {
    icon: Zap,
    title: "Automação de Processos",
    description:
      "Aprovações, notificações e envios que hoje dependem de alguém lembrar de fazer.",
  },
  {
    icon: BarChart3,
    title: "Dashboards & Dados",
    description:
      "Indicadores de vendas, estoque e operação reunidos em um painel, atualizados em tempo real.",
  },
  {
    icon: Plug,
    title: "Integrações",
    description:
      "Seus sistemas conversando entre si — CRM, ERP, planilhas e ferramentas favoritas.",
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
          className="mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Serviços
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-lg">
            Soluções sob medida para o seu negócio
          </h2>
          <p className="text-muted max-w-md leading-relaxed">
            Não vendemos software pronto. Entendemos o processo e construímos
            exatamente o que o negócio precisa.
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
              className="h-full bg-surface border border-white/[0.08] rounded-2xl p-6 hover:border-accent/30 transition-colors duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors duration-300">
                <service.icon size={20} className="text-accent" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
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
