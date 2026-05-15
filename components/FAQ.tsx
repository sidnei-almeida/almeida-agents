"use client";

import { FAQSection } from "@/components/FAQSection";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

export const faqs = [
  {
    question: "O que é automação de processos para pequenas empresas?",
    answer:
      "É usar software, integrações e, quando faz sentido, IA para reduzir trabalho manual em rotinas repetitivas — como relatórios, planilhas, alertas e follow-ups. O foco é simplificar a operação sem exigir uma grande estrutura de TI.",
  },
  {
    question: "Que tarefas manuais podem ser automatizadas?",
    answer:
      "Costumam ter potencial relatórios periódicos, planilhas e controles internos, consolidação de dados, alertas, dashboards, integrações entre ferramentas e triagem com IA. O que vale a pena depende do processo, do volume e das ferramentas que você já usa.",
  },
  {
    question: "Vocês automatizam planilhas, relatórios e Google Sheets?",
    answer:
      "Sim, quando o processo permite. Trabalhamos com Excel, Google Sheets e fluxos de relatórios manuais. Na avaliação inicial verificamos acessos, qualidade dos dados e se automação ou dashboard resolve melhor.",
  },
  {
    question: "Dá para integrar WhatsApp, e-mail e sistemas internos?",
    answer:
      "Em muitos casos, sim — desde que as ferramentas permitam integração (API, conectores ou exportações). Avaliamos o que você já usa e indicamos o caminho mais simples, sem obrigar troca de sistema.",
  },
  {
    question: "A automação serve para empresas pequenas?",
    answer:
      "Sim. Muitas vezes o melhor começo é um processo específico (um relatório, uma planilha, um fluxo de follow-up), validar o ganho e evoluir depois. Não é necessário ter equipe de TI dedicada.",
  },
  {
    question: "Como funciona o diagnóstico gratuito?",
    answer:
      "Você descreve uma tarefa manual ou um processo repetitivo. Mapeamos como funciona hoje, indicamos se há potencial de automação e qual tipo de solução faria sentido. O diagnóstico inicial é gratuito e sem compromisso; implementação e valores entram em proposta separada.",
  },
  {
    question: "A implementação da automação é gratuita?",
    answer:
      "Não. O que pode ser gratuito é o diagnóstico ou a avaliação inicial do processo. A implementação — fluxos, dashboards, integrações ou agentes — depende de escopo, integrações e complexidade, com proposta clara antes de começar.",
  },
  {
    question: "Como a IA entra no processo?",
    answer:
      "A IA entra quando agrega valor: consulta a documentos, resumos, triagem inicial ou apoio operacional. Nem todo caso precisa de IA; muitas rotinas se resolvem com automação tradicional ou dashboards bem estruturados.",
  },
  {
    question: "Preciso trocar os sistemas que já uso?",
    answer:
      "Na maioria dos projetos, não. Priorizamos integrar planilhas, e-mail, WhatsApp e sistemas que a equipe já utiliza. Novas ferramentas só entram quando realmente simplificam o processo.",
  },
  {
    question: "Quanto tempo leva para implementar uma automação?",
    answer:
      "Depende do escopo. Automações mais simples costumam ser planejadas e entregues em cerca de 2 a 4 semanas. Projetos com dashboards ou agentes mais completos podem levar na faixa de 6 a 12 semanas. A estimativa é alinhada antes do início.",
  },
] as const;

export function FAQ() {
  const faqContent = useLandingContent()?.faq;

  if (faqContent) {
    return (
      <FAQSection
        layout={faqContent.layout}
        alignStart={faqContent.layout !== "landing"}
        eyebrow="Dúvidas frequentes"
        title={faqContent.title}
        description={faqContent.description}
        faqs={faqContent.faqs}
        includeJsonLd={faqContent.includeJsonLd}
      />
    );
  }

  return (
    <FAQSection
      title="Perguntas frequentes sobre automação e IA"
      description={
        <>
          Respostas diretas sobre automação de processos para pequenas empresas.
          Se faltar algo,{" "}
          <a
            href="#contato"
            className="text-accent underline underline-offset-4 hover:text-accent-soft transition-colors"
          >
            fale conosco
          </a>
          .
        </>
      }
      faqs={faqs}
    />
  );
}
