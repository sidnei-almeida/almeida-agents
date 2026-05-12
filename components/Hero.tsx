"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[88svh] sm:min-h-[92svh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(214,168,79,0.07)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(17,24,39,0.6)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-surface border border-white/[0.08] text-muted text-xs font-medium px-4 py-2 rounded-full mb-5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Automação e IA sob medida para pequenas empresas brasileiras
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[2rem] sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.15] sm:leading-[1.1] tracking-tight mb-4"
        >
          Automatize tarefas manuais e ganhe{" "}
          <span className="text-accent">mais clareza</span>
          <br className="hidden sm:block" /> para operar sua empresa.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-muted leading-relaxed mb-8"
        >
          Criamos agentes de IA, automações e dashboards sob medida para reduzir
          retrabalho, organizar informações e transformar processos repetitivos
          em fluxos simples de acompanhar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full sm:w-auto"
        >
          <a
            href="#contato"
            className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-accent text-surface font-semibold px-8 py-4 rounded-full hover:bg-accent-soft transition-all duration-200 text-base"
          >
            Quero automatizar um processo
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </a>
          <a
            href="#exemplos"
            className="flex items-center gap-2 text-muted hover:text-foreground transition-colors text-base"
          >
            Ver exemplos práticos
            <ChevronDown size={18} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/8 to-transparent" />
      </motion.div>
    </section>
  );
}
