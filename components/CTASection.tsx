"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 sm:py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-surface border border-accent/20 rounded-3xl px-6 py-10 sm:p-12 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,168,79,0.07)_0%,transparent_70%)] pointer-events-none" />
          <div className="relative z-10">
            <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
              Pronto para começar?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Agende um diagnóstico gratuito
            </h2>
            <p className="text-muted max-w-lg mx-auto mb-10 leading-relaxed">
              Uma conversa de 30 minutos para entender seus processos e mostrar
              como podemos ajudar. Sem compromisso, sem enrolação.
            </p>
            <a
              href="#contato"
              className="group inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-accent text-surface font-semibold px-8 py-4 rounded-full hover:bg-accent-soft transition-all duration-200 text-base"
            >
              Pedir diagnóstico gratuito
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
