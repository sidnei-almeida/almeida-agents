"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Zap, BarChart3, Plug } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

const defaultServices = [
  {
    icon: Zap,
    title: "Automações de processos",
    description:
      "Fluxos que reduzem tarefas manuais, atualizam informações, geram alertas e organizam rotinas repetitivas.",
    href: "/automacao-de-processos-para-pequenas-empresas",
    linkLabel: "Entender automação de processos",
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

const defaultIcons = defaultServices.map((s) => s.icon);

export function Services() {
  const content = useLandingContent()?.services;
  const services = content?.services ?? defaultServices;
  const useThreeColumns = content?.gridColumns === 3;
  const gridClassName = useThreeColumns
    ? "grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5 md:gap-y-6 items-stretch auto-rows-fr"
    : "grid w-full grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-5 xl:gap-x-4 xl:gap-y-6 items-stretch auto-rows-fr";

  return (
    <section id="solucoes" className="relative overflow-hidden py-20 md:py-28 bg-surface-soft">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-12 w-full"
        >
          <p className="text-accent text-sm type-eyebrow mb-4">
            {content?.eyebrow ?? "Soluções"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-[1.2] tracking-tight mb-4 max-w-2xl text-pretty text-balance">
            {content?.title ?? "Soluções em automação de processos, dados e IA"}
          </h2>
          <p className="text-sm sm:text-[0.9375rem] leading-[1.65] text-foreground/[0.72] max-w-2xl text-pretty">
            {content?.subtitle ??
              "Consultoria e implementação em automação de processos para pequenas empresas: integração de planilhas e sistemas, dashboards automáticos e agentes de IA quando o caso pede."}
          </p>
        </motion.div>

        <div className={gridClassName}>
          {services.map((service, i) => {
            const Icon = service.icon ?? defaultIcons[i] ?? Zap;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex h-full flex-col bg-surface border border-white/[0.07] rounded-2xl p-5 shadow-[0_1px_16px_rgba(0,0,0,0.18)] hover:border-accent/25 hover:shadow-[0_4px_28px_rgba(0,0,0,0.28)] transition-all duration-300 group"
              >
                <div className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/[0.08] transition-colors duration-300 group-hover:bg-accent/[0.14]">
                  <Icon size={20} className="text-accent" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-[0.9375rem] font-semibold leading-snug text-foreground sm:text-base text-pretty text-balance">
                  {service.title}
                </h3>
                <p className="text-sm leading-[1.6] text-foreground/[0.72] text-pretty">
                  {service.description}
                </p>
                {"href" in service && service.href && (
                  <Link
                    href={service.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-soft transition-colors group/link"
                  >
                    {"linkLabel" in service ? service.linkLabel : "Ver detalhes"}
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover/link:translate-x-0.5"
                    />
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
