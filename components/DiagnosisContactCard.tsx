"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import {
  PREDIAG_OPEN_EVENT,
  PREDIAG_OPEN_MANUAL_FORM_EVENT,
  PREDIAG_PREFILL_EVENT,
  type PreDiagnosticoPrefill,
} from "@/lib/pre-diagnostico-storage";
import { MOTION_EASE, useMotionPrefs } from "@/lib/motion";

const AGENT_STEPS = [
  "Entende a rotina",
  "Organiza o contexto",
  "Envia o resumo",
] as const;

function openPreDiagnostico() {
  window.dispatchEvent(new CustomEvent(PREDIAG_OPEN_EVENT));
}

function AgentStatusDot() {
  return (
    <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden>
      <span className="agent-status-pulse absolute inset-0 rounded-full bg-accent/40" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent/85" />
    </span>
  );
}

function AgentCore() {
  return (
    <div className="relative flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center sm:h-14 sm:w-14">
      <span
        className="agent-halo-breathe pointer-events-none absolute inset-[-4px] rounded-2xl bg-accent/[0.09] blur-md"
        aria-hidden
      />
      <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-accent/22 bg-accent/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:h-12 sm:w-12">
        <Sparkles
          size={20}
          className="text-accent"
          strokeWidth={1.65}
          aria-hidden
        />
      </span>
    </div>
  );
}

export function DiagnosisContactCard() {
  const { reduced } = useMotionPrefs();
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    function openForm(ev: Event) {
      setFormOpen(true);
      const detail = (ev as CustomEvent<PreDiagnosticoPrefill>).detail;
      if (detail) {
        requestAnimationFrame(() => {
          window.dispatchEvent(
            new CustomEvent(PREDIAG_PREFILL_EVENT, { detail })
          );
        });
      }
    }

    window.addEventListener(PREDIAG_OPEN_MANUAL_FORM_EVENT, openForm);
    return () =>
      window.removeEventListener(PREDIAG_OPEN_MANUAL_FORM_EVENT, openForm);
  }, []);

  const expandTransition = reduced
    ? { duration: 0 }
    : { duration: 0.32, ease: MOTION_EASE };

  return (
    <div className="flex flex-col gap-5">
      <div
        className={[
          "group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-surface/95 p-6 sm:p-8",
          "shadow-[0_2px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)]",
          "motion-ease-premium transition-[transform,border-color,box-shadow] duration-300",
          "hover:-translate-y-0.5 hover:border-white/[0.14]",
          "hover:shadow-[0_4px_40px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.05)]",
          "agent-card-breathe",
        ].join(" ")}
      >
        <span
          className="pointer-events-none absolute inset-x-0 top-0 block h-px bg-gradient-to-r from-transparent via-accent/22 to-transparent"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201,162,76,0.04) 0%, transparent 70%)",
          }}
          aria-hidden
        />

        <div className="relative flex items-center gap-2 text-[11px] font-medium tracking-wide text-muted/65 sm:text-xs">
          <AgentStatusDot />
          <span>Agente disponível agora</span>
        </div>

        <div className="relative mt-5 flex gap-4 sm:mt-6 sm:gap-5">
          <AgentCore />
          <div className="min-w-0 flex-1 pt-0.5">
            <h3 className="text-lg font-semibold text-foreground sm:text-xl">
              Pré-diagnóstico com a Ana
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
              Responda algumas perguntas rápidas. A Ana organiza o contexto,
              sugere um caminho inicial e envia o resumo com sua confirmação.
            </p>
          </div>
        </div>

        <ul className="relative mt-5 flex flex-wrap gap-2 sm:mt-6">
          {AGENT_STEPS.map((step) => (
            <li
              key={step}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5 text-[11px] font-medium text-foreground/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:text-xs"
            >
              <span
                className="h-1 w-1 shrink-0 rounded-full bg-accent/55"
                aria-hidden
              />
              {step}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openPreDiagnostico}
          className="relative mt-6 w-full rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-surface shadow-[0_2px_12px_rgba(201,162,76,0.18),inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-200 hover:bg-accent-soft hover:shadow-[0_2px_18px_rgba(201,162,76,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.99]"
        >
          Conversar com a Ana
        </button>

        <p className="relative mt-3 text-center text-xs leading-relaxed text-muted/55">
          Rápido, sem compromisso e com revisão humana quando necessário.
        </p>
      </div>

      <p className="text-center text-sm text-muted/55">
        Prefere enviar manualmente?{" "}
        <button
          type="button"
          onClick={() => setFormOpen((open) => !open)}
          className="text-accent underline-offset-4 transition-colors hover:text-accent-soft hover:underline focus:outline-none focus-visible:underline"
          aria-expanded={formOpen}
          aria-controls="formulario-contato-manual"
        >
          {formOpen ? "Fechar formulário" : "Abrir formulário"}
        </button>
      </p>

      <AnimatePresence initial={false}>
        {formOpen && (
          <motion.div
            id="formulario-contato-manual"
            key="contact-form-panel"
            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={expandTransition}
            className="overflow-hidden"
          >
            <div className="rounded-xl border border-white/[0.06] bg-background/20 px-5 py-6 sm:px-6 sm:py-7">
              <ContactForm />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
