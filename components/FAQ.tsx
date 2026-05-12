"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Preciso saber de tecnologia para trabalhar com vocês?",
    answer:
      "Não. Cuidamos de toda a parte técnica. O que precisamos de você é entender seus processos, objetivos e o que trava o seu negócio hoje. Você foca no negócio, a gente cuida da tecnologia.",
  },
  {
    question: "Isso vai substituir minha equipe?",
    answer:
      "Não. Nosso objetivo é liberar o seu time das tarefas repetitivas e mecânicas para que possam focar no que realmente importa. Automação elimina retrabalho, não pessoas.",
  },
  {
    question: "Quanto tempo leva para ter a solução pronta?",
    answer:
      "Depende do escopo. Projetos menores — automações simples, dashboards — ficam prontos em 2 a 4 semanas. Soluções mais complexas podem levar de 6 a 12 semanas. Definimos o prazo junto com você antes de começar.",
  },
  {
    question: "Quanto custa?",
    answer:
      "Cada projeto é orçado de forma personalizada. Trabalhamos tanto com projetos pontuais quanto com contratos de retainer para suporte contínuo. O diagnóstico inicial é gratuito — é onde entendemos o que você precisa e apresentamos uma proposta com valores claros.",
  },
  {
    question: "Vocês atendem qual porte de empresa?",
    answer:
      "Focamos em PMEs com 10 a 500 funcionários. Empresas que já têm operação rodando mas precisam ganhar eficiência, organizar dados ou automatizar processos que ainda são feitos na mão.",
  },
  {
    question: "Vocês integram com as ferramentas que já usamos?",
    answer:
      "Sim. Integramos com as principais ferramentas de negócio: Google Workspace, Notion, Slack, WhatsApp, HubSpot, Pipedrive, sistemas ERP e muitas outras. Se a ferramenta tem API ou webhook, conseguimos trabalhar com ela. E mesmo quando não tem, existem alternativas viáveis.",
  },
  {
    question: "Como funciona a entrega?",
    answer:
      "Trabalhamos por etapas: diagnóstico, proposta, desenvolvimento, validação e entrega acompanhada. O escopo é definido antes de começar — sem surpresas no meio do projeto. Você acompanha e aprova cada parte antes de avançar, e nada vai para produção sem sua confirmação. Quando há IA envolvida em pontos críticos, a automação alerta em vez de decidir sozinha.",
  },
  {
    question: "E se a solução não funcionar para o meu negócio?",
    answer:
      "Por isso fazemos o diagnóstico antes de qualquer proposta. Se depois da análise entendermos que não somos o fit certo para o seu caso, dizemos isso com clareza. Preferimos honestidade a um projeto mal feito.",
  },
];

function FAQItem({
  faq,
  index,
  defaultOpen = false,
}: {
  faq: (typeof faqs)[0];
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
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Dúvidas frequentes
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Perguntas comuns
          </h2>
          <p className="text-muted">
            Se a sua dúvida não estiver aqui, é só entrar em contato.
          </p>
        </motion.div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={faq.question} faq={faq} index={i} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
