"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Preciso saber exatamente o que quero automatizar?",
    answer:
      "Não. Basta descrever uma tarefa manual ou um problema recorrente. A partir disso, avaliamos se faz sentido usar automação, dashboard, IA ou uma solução mais simples. O diagnóstico inicial ajuda a identificar o melhor caminho.",
  },
  {
    question: "Minha empresa precisa ter sistemas avançados?",
    answer:
      "Não necessariamente. Muitas soluções começam com planilhas, arquivos, e-mails, formulários ou ferramentas que a empresa já usa. Integramos com o que você tem — e só adicionamos novas ferramentas quando isso fizer sentido.",
  },
  {
    question: "Toda automação precisa de IA?",
    answer:
      "Não. Em muitos casos, uma automação tradicional ou um dashboard bem estruturado resolve melhor e com mais previsibilidade. A IA é usada quando realmente agrega valor — não como padrão.",
  },
  {
    question: "Vocês trabalham com projetos pequenos?",
    answer:
      "Sim. A recomendação é começar por um processo específico, validar o ganho e evoluir depois. Pequenas automações podem liberar horas toda semana e já justificam o investimento.",
  },
  {
    question: "Quanto custa?",
    answer:
      "O valor depende do escopo, integrações e complexidade. O primeiro passo é entender o processo e indicar uma solução viável. O diagnóstico inicial é gratuito — é onde apresentamos uma proposta com valores claros, sem surpresas.",
  },
  {
    question: "Os dados da empresa ficam seguros?",
    answer:
      "Cada projeto é desenhado considerando acessos, permissões, ferramentas usadas e necessidade de privacidade. A proposta é criar soluções controladas, com escopo claro e adequadas à operação. Quando há IA envolvida em decisões críticas, ela alerta em vez de decidir sozinha.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Depende do escopo. Automações simples podem ser planejadas e entregues em 2 a 4 semanas. Dashboards e agentes mais completos exigem mais etapas de validação e podem levar de 6 a 12 semanas. O prazo é definido antes de começar.",
  },
  {
    question: "O que acontece depois que a solução é entregue?",
    answer:
      "A entrega inclui explicação do funcionamento, documentação básica e possibilidade de ajustes conforme o uso real. Trabalhamos tanto com entregas pontuais quanto com contratos de suporte contínuo.",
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
