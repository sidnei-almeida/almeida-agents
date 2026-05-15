"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

function FAQItem({
  faq,
  index,
  defaultOpen = false,
}: {
  faq: (typeof faqs)[number];
  index: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-white/[0.08]"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left gap-4 group"
        aria-expanded={open}
      >
        <span className="text-foreground font-medium text-sm sm:text-base group-hover:text-accent transition-colors duration-200">
          {faq.question}
        </span>
        <span className="shrink-0 w-8 h-8 rounded-full border border-white/[0.15] flex items-center justify-center text-muted">
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted text-sm leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-3xl mx-auto px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm type-eyebrow mb-4">
            Dúvidas frequentes
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Perguntas frequentes sobre automação e IA
          </h2>
          <p className="text-muted">
            Respostas diretas sobre automação de processos para pequenas
            empresas. Se faltar algo,{" "}
            <a
              href="#contato"
              className="text-accent underline underline-offset-4 hover:text-accent-soft transition-colors"
            >
              fale conosco
            </a>
            .
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem key={faq.question} faq={faq} index={i} defaultOpen={i === 0} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
