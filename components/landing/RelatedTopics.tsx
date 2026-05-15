"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LandingSection } from "./LandingSection";

const topics = [
  {
    href: "/",
    label: "Página inicial",
    description: "Visão geral de automação, IA e soluções para pequenas empresas.",
    available: true,
  },
  {
    href: "/#contato",
    label: "Diagnóstico gratuito",
    description: "Avaliação inicial do seu processo, sem compromisso.",
    available: true,
  },
  {
    href: "/dashboards-para-pequenas-empresas",
    label: "Dashboards para pequenas empresas",
    description: "Em breve — painéis e indicadores para gestão.",
    available: false,
  },
  {
    href: "/integracao-de-planilhas-e-sistemas",
    label: "Integração de planilhas e sistemas",
    description: "Em breve — conectar Excel, Sheets, e-mail e APIs.",
    available: false,
  },
  {
    href: "/automacao-de-relatorios",
    label: "Automação de relatórios",
    description: "Em breve — relatórios recorrentes com menos trabalho manual.",
    available: false,
  },
] as const;

export function RelatedTopics() {
  return (
    <LandingSection variant="soft">
      <p className="text-accent text-sm type-eyebrow mb-4">Continuar explorando</p>
      <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
        Temas relacionados
      </h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {topics.map((topic) => (
          <li key={topic.href}>
            {topic.available ? (
              <Link
                href={topic.href}
                className="group flex h-full flex-col rounded-xl border border-white/[0.08] bg-surface/60 px-4 py-4 transition-colors hover:border-accent/22 hover:bg-surface"
              >
                <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {topic.label}
                  <ArrowUpRight
                    size={14}
                    className="opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                </span>
                <span className="mt-1.5 text-xs text-muted leading-relaxed">
                  {topic.description}
                </span>
              </Link>
            ) : (
              <div className="flex h-full flex-col rounded-xl border border-white/[0.06] bg-surface/30 px-4 py-4 opacity-80">
                <span className="text-sm font-medium text-foreground/70">
                  {topic.label}
                </span>
                <span className="mt-1.5 text-xs text-muted/80 leading-relaxed">
                  {topic.description}
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}
