"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  fadeInHidden,
  fadeUpHidden,
  fadeUpVisible,
  imageHidden,
  imageVisible,
  motionTransition,
} from "@/lib/motion";
import { Sparkles, X, Loader2, Send, RotateCcw } from "lucide-react";
import {
  submitPreDiagnosticoAI,
  submitPrivacyRequestAI,
} from "@/app/actions/pre-diagnostico";
import {
  diagnosisNeedTypeLabel,
  potencialLabel,
  privacyRequestCategoryLabel,
} from "@/lib/pre-diagnostico-labels";
import {
  PREDIAG_OPEN_EVENT,
  PREDIAG_OPEN_MANUAL_FORM_EVENT,
  PREDIAG_OPEN_PRIVACY_EVENT,
  PREDIAG_STORAGE_KEY,
  type PreDiagnosticoPrefill,
} from "@/lib/pre-diagnostico-storage";
import type {
  ChatDiagnosis,
  ChatPrivacyRequest,
} from "@/lib/pre-diagnostico-types";

type ChatMsg = { id: string; role: "user" | "assistant"; content: string };

const MIN_ASSISTANT_MS = 980;
const ANA_OPENING =
  "Oi! Eu sou a Ana, assistente virtual da Almeida & Nunes 😊\n\nVou te ajudar com um pré-diagnóstico rápido.\n\nPara começar, qual é o seu nome?";

const ANA_OPENING_PRIVACY =
  "Oi! Eu sou a Ana, assistente virtual da Almeida & Nunes 😊\n\nVou registrar sua solicitação sobre privacidade para a equipe analisar.\n\nPara começar, qual é o seu nome?";

type ChatMode = "diagnosis" | "privacy";

type ReadyPayload =
  | { kind: "pre_diagnosis"; data: ChatDiagnosis }
  | { kind: "privacy_request"; data: ChatPrivacyRequest };

function genId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID)
    return crypto.randomUUID();
  return `m-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

type FlowPhase = "chat" | "confirm" | "success" | "error";

function buildProcessFromChat(
  messages: ChatMsg[],
  d: ChatDiagnosis
): string {
  const userBlocks = messages
    .filter((m) => m.role === "user")
    .map((m, i) => `**Mensagem ${i + 1}:**\n${m.content}`)
    .join("\n\n");
  const lines = [
    "## Pré-diagnóstico de processo (IA — análise inicial, não vinculante)",
    "",
    "Conversa registrada pela Ana (assistente virtual) no site. A validação técnica final depende de processo, ferramentas, dados e permissões reais.",
    "",
    "### Transcrição resumida (visitante)",
    userBlocks || "_(sem mensagens do visitante)_",
    "",
    "### Leitura sugerida (pré-diagnóstico)",
    `**Potencial de automação (estimativa):** ${potencialLabel(d.potencial)}`,
    `**Tipo de solução indicada:** ${d.tipo_solucao}`,
    "",
    `**Por que pode fazer sentido:** ${d.por_que_faz_sentido}`,
    "",
    "**Pontos que precisam ser validados:**",
    ...d.pontos_validar.map((x) => `- ${x}`),
    "",
    `**Próximo passo sugerido:** ${d.proximo_passo}`,
  ];
  return lines.join("\n");
}

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

function TypingIndicator() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={fadeUpHidden(reduced, 6)}
      animate={fadeUpVisible(reduced)}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
      transition={motionTransition(reduced, { duration: 0.25 })}
      className="mr-8 flex max-w-[92%] flex-col gap-2"
      aria-live="polite"
      aria-label="Assistente está respondendo"
    >
      <div className="rounded-2xl rounded-bl-md border border-white/[0.07] bg-surface-soft/90 px-3.5 py-3">
        <p className="text-[11px] font-medium tracking-wide text-muted/55 mb-2">
          Ana está respondendo…
        </p>
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-accent/55"
              animate={
                reduced
                  ? { opacity: 0.7 }
                  : { opacity: [0.25, 1, 0.25], scale: [0.92, 1, 0.92] }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      duration: 1.05,
                      repeat: Infinity,
                      delay: i * 0.16,
                      ease: "easeInOut",
                    }
              }
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const textareaClass =
  "min-h-[2.75rem] max-h-28 w-full resize-none rounded-xl border border-white/[0.10] bg-surface-soft/90 px-3 py-2.5 text-sm text-foreground placeholder:text-muted/40 focus:outline-none focus:border-accent/35 focus:bg-background/40 transition-colors";

export function PreDiagnosticoAgent() {
  const reduced = useReducedMotion();
  const panelId = useId();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState("");
  const [awaiting, setAwaiting] = useState(false);
  const [readyPayload, setReadyPayload] = useState<ReadyPayload | null>(null);
  const [chatMode, setChatMode] = useState<ChatMode>("diagnosis");
  const chatModeRef = useRef<ChatMode>("diagnosis");
  const [phase, setPhase] = useState<FlowPhase>("chat");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [pendingSubmit, setPendingSubmit] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevOpen = useRef(false);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
  }, []);

  useEffect(() => setMounted(true), []);

  const [mobileFabVisible, setMobileFabVisible] = useState(false);

  useEffect(() => {
    if (!mounted) return;

    function updateMobileFabVisibility() {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setMobileFabVisible(rect.bottom < window.innerHeight * 0.42);
        return;
      }
      setMobileFabVisible(window.scrollY >= window.innerHeight * 0.4);
    }

    updateMobileFabVisibility();
    window.addEventListener("scroll", updateMobileFabVisibility, { passive: true });
    window.addEventListener("resize", updateMobileFabVisibility);

    return () => {
      window.removeEventListener("scroll", updateMobileFabVisibility);
      window.removeEventListener("resize", updateMobileFabVisibility);
    };
  }, [mounted]);

  useEffect(() => {
    function onOpenRequest() {
      chatModeRef.current = "diagnosis";
      setChatMode("diagnosis");
      setOpen(true);
    }
    function onPrivacyOpenRequest() {
      chatModeRef.current = "privacy";
      setChatMode("privacy");
      setOpen(true);
    }
    function onHashOpen() {
      if (window.location.hash === "#pre-diagnostico") {
        setOpen(true);
      }
    }
    window.addEventListener(PREDIAG_OPEN_EVENT, onOpenRequest);
    window.addEventListener(PREDIAG_OPEN_PRIVACY_EVENT, onPrivacyOpenRequest);
    onHashOpen();
    window.addEventListener("hashchange", onHashOpen);
    return () => {
      window.removeEventListener(PREDIAG_OPEN_EVENT, onOpenRequest);
      window.removeEventListener(
        PREDIAG_OPEN_PRIVACY_EVENT,
        onPrivacyOpenRequest
      );
      window.removeEventListener("hashchange", onHashOpen);
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, awaiting, readyPayload, scrollToBottom]);

  const playOpeningGreeting = useCallback((mode: ChatMode = "diagnosis") => {
    const content = mode === "privacy" ? ANA_OPENING_PRIVACY : ANA_OPENING;
    setMessages([{ id: genId(), role: "assistant", content }]);
  }, []);

  useEffect(() => {
    if (open && !prevOpen.current) {
      setReadyPayload(null);
      setPhase("chat");
      setSubmitError(null);
      setSuccessMessage(null);
      setPendingSubmit(false);
      setErrorBanner(null);
      setDraft("");
      playOpeningGreeting(chatModeRef.current);
    }
    prevOpen.current = open;
  }, [open, playOpeningGreeting]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const resetConversation = useCallback(() => {
    setReadyPayload(null);
    setPhase("chat");
    setSubmitError(null);
    setSuccessMessage(null);
    setPendingSubmit(false);
    setErrorBanner(null);
    setDraft("");
    setAwaiting(false);
    playOpeningGreeting(chatModeRef.current);
  }, [playOpeningGreeting]);

  const close = useCallback(() => {
    setOpen(false);
    setTimeout(() => {
      setMessages([]);
      setReadyPayload(null);
      chatModeRef.current = "diagnosis";
      setChatMode("diagnosis");
      setPhase("chat");
      setSubmitError(null);
      setSuccessMessage(null);
      setPendingSubmit(false);
      setDraft("");
      setAwaiting(false);
      setErrorBanner(null);
    }, 280);
  }, []);

  const sendChat = async () => {
    const text = draft.trim();
    if (!text || awaiting || phase !== "chat") return;
    if (text.length > 3500) {
      setErrorBanner("Mensagem longa demais. Resuma em partes menores.");
      return;
    }
    setErrorBanner(null);
    const userMsg: ChatMsg = { id: genId(), role: "user", content: text };
    setDraft("");
    setMessages((prev) => [...prev, userMsg]);

    const apiPayload = [...messages, userMsg].map(({ role, content }) => ({
      role,
      content,
    }));

    setAwaiting(true);
    try {
      const [res] = await Promise.all([
        fetch("/api/pre-diagnostico/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiPayload }),
        }),
        sleep(MIN_ASSISTANT_MS),
      ]);

      const data = (await res.json()) as {
        reply?: string;
        ready?: boolean;
        intent?: "pre_diagnosis" | "privacy_request";
        diagnosis?: ChatDiagnosis | null;
        privacyRequest?: ChatPrivacyRequest | null;
        error?: string;
      };

      const replyText =
        typeof data.reply === "string" ? data.reply.trim() : "";
      if (!res.ok || !replyText) {
        const err =
          data.error ||
          "Não consegui processar agora. Pode tentar de novo em instantes?";
        setMessages((prev) => [
          ...prev,
          {
            id: genId(),
            role: "assistant",
            content: err,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: genId(), role: "assistant", content: replyText },
      ]);

      if (data.ready) {
        if (data.intent === "privacy_request" && data.privacyRequest) {
          setReadyPayload({
            kind: "privacy_request",
            data: data.privacyRequest,
          });
          setPhase("confirm");
        } else if (data.diagnosis) {
          setReadyPayload({ kind: "pre_diagnosis", data: data.diagnosis });
          setPhase("confirm");
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: genId(),
          role: "assistant",
          content:
            "Parece que houve um problema de conexão. Verifique a internet e envie de novo.",
        },
      ]);
    } finally {
      setAwaiting(false);
    }
  };

  const confirmAndSubmit = async () => {
    if (!readyPayload || pendingSubmit) return;
    setPendingSubmit(true);
    setSubmitError(null);
    const conversationSummary = messages
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .join("\n---\n");
    const sourcePage =
      typeof window !== "undefined" ? window.location.pathname : "/";

    try {
      const result =
        readyPayload.kind === "privacy_request"
          ? await submitPrivacyRequestAI({
              lead: readyPayload.data.lead,
              sourcePage,
              conversationSummary,
            })
          : await (() => {
              const { lead, ...diagRest } = readyPayload.data;
              return submitPreDiagnosticoAI({
                lead,
                diagnosis: diagRest,
                sourcePage,
                conversationSummary,
              });
            })();

      if (result.ok) {
        setSuccessMessage(result.message);
        setPhase("success");
      } else {
        setSubmitError(result.message);
        setPhase("error");
      }
    } catch {
      setSubmitError(
        readyPayload.kind === "privacy_request"
          ? "Não consegui enviar automaticamente agora. Tente novamente em instantes."
          : "Não consegui enviar automaticamente agora. Você pode tentar novamente ou abrir o formulário manual."
      );
      setPhase("error");
    } finally {
      setPendingSubmit(false);
    }
  };

  const openManualFormWithPrefill = () => {
    if (!readyPayload || readyPayload.kind !== "pre_diagnosis") return;
    const diagnosis = readyPayload.data;
    const { lead } = diagnosis;
    const process = buildProcessFromChat(messages, diagnosis);
    const payload: PreDiagnosticoPrefill = {
      process,
      tools: (lead.ferramentas || diagnosis.ferramentas_resumo || "").slice(
        0,
        800
      ),
      name: lead.nome,
      company: lead.empresa,
      email: lead.contato,
    };
    try {
      sessionStorage.setItem(PREDIAG_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(
      new CustomEvent(PREDIAG_OPEN_MANUAL_FORM_EVENT, { detail: payload })
    );
    close();
    const el = document.getElementById("contato");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const diagnosisData =
    readyPayload?.kind === "pre_diagnosis" ? readyPayload.data : null;
  const privacyData =
    readyPayload?.kind === "privacy_request" ? readyPayload.data : null;

  const potencialTone =
    diagnosisData?.potencial === "alto"
      ? "text-accent border-accent/35 bg-accent/[0.08]"
      : diagnosisData?.potencial === "medio"
        ? "text-accent-soft border-accent/25 bg-accent/[0.06]"
        : "text-muted border-white/[0.12] bg-surface-soft";

  const panelTitle =
    chatMode === "privacy" || readyPayload?.kind === "privacy_request"
      ? "Ana — privacidade"
      : "Ana — pré-diagnóstico";
  const confirmButtonLabel =
    readyPayload?.kind === "privacy_request"
      ? "Confirmar e enviar solicitação"
      : "Confirmar e enviar pré-diagnóstico";

  const canSend =
    draft.trim().length > 0 &&
    !awaiting &&
    phase === "chat" &&
    draft.length <= 3500;

  const ui = (
    <>
      {/* Desktop — atalho global com texto */}
      <button
        type="button"
        onClick={() => {
          chatModeRef.current = "diagnosis";
          setChatMode("diagnosis");
          setOpen(true);
        }}
        className={`
          group fixed bottom-5 right-5 z-[60]
          hidden lg:flex
          w-[min(calc(100vw-2rem),17.75rem)] min-h-[4.75rem] max-h-[5.5rem] items-center gap-3
          rounded-xl border border-white/[0.06]
          bg-[#0e0e0e]/82 backdrop-blur-sm
          px-3.5 py-2.5 text-left
          shadow-[0_2px_12px_rgba(0,0,0,0.22)]
          transition-[border-color,box-shadow,background-color] duration-200 ease-out
          hover:border-white/[0.12] hover:bg-[#111]/88
          hover:shadow-[0_4px_18px_rgba(0,0,0,0.28)]
          focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/20
          focus-visible:ring-offset-2 focus-visible:ring-offset-background
        `}
        aria-label="Falar com a Ana — pré-diagnóstico gratuito"
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span
          className="
            flex h-10 w-10 shrink-0 items-center justify-center rounded-lg
            border border-white/[0.10] bg-white/[0.03]
            transition-[border-color,background-color] duration-200
            group-hover:border-white/[0.14] group-hover:bg-white/[0.05]
          "
          aria-hidden
        >
          <Sparkles
            className="h-[18px] w-[18px] text-accent/70 group-hover:text-accent/85 transition-colors duration-200"
            strokeWidth={1.65}
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
          <span className="text-[13px] font-medium leading-tight tracking-tight text-foreground/90 sm:text-sm">
            Falar com a Ana
          </span>
          <span className="text-[11px] font-medium leading-snug text-muted/65 sm:text-[12px] sm:leading-snug">
            Pré-diagnóstico gratuito
          </span>
        </span>
      </button>

      {/* Mobile — ícone compacto após sair do hero */}
      <button
        type="button"
        onClick={() => {
          chatModeRef.current = "diagnosis";
          setChatMode("diagnosis");
          setOpen(true);
        }}
        aria-label="Abrir pré-diagnóstico com a Ana"
        aria-expanded={open}
        aria-controls={panelId}
        className={[
          "lg:hidden fixed z-[60] flex h-12 w-12 items-center justify-center rounded-full",
          "border border-white/[0.10] bg-[#0e0e0e]/90 backdrop-blur-sm",
          "shadow-[0_2px_14px_rgba(0,0,0,0.28)]",
          "transition-[opacity,transform,border-color,box-shadow] duration-300 ease-out",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30",
          "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "bottom-[max(1rem,env(safe-area-inset-bottom))] right-4",
          mobileFabVisible && !open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0",
        ].join(" ")}
      >
        <Sparkles
          className="h-5 w-5 text-accent prediag-fab-icon-pulse"
          strokeWidth={1.65}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={fadeInHidden(reduced)}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={motionTransition(reduced, { duration: 0.25 })}
              className="fixed inset-0 z-[65] bg-black/55 backdrop-blur-[2px]"
              aria-label="Fechar fundo"
              onClick={close}
            />
            <motion.div
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${panelId}-title`}
              initial={imageHidden(reduced)}
              animate={imageVisible(reduced)}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.99 }
              }
              transition={motionTransition(reduced, { duration: 0.35 })}
              className={`
                fixed z-[70] flex flex-col overflow-hidden
                inset-3 sm:inset-auto sm:bottom-5 sm:right-5 sm:top-auto sm:left-auto
                sm:h-[min(580px,calc(100vh-2.5rem))] sm:w-[min(100vw-2rem,26rem)]
                rounded-2xl border border-white/[0.10] bg-background
                shadow-[0_20px_50px_-14px_rgba(0,0,0,0.62)]
              `}
            >
              <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3">
                <div className="min-w-0">
                  <p className="type-eyebrow text-accent text-[10px] mb-1">
                    Almeida &amp; Nunes Tech
                  </p>
                  <h2
                    id={`${panelId}-title`}
                    className="truncate text-[0.95rem] font-bold text-foreground tracking-tight"
                  >
                    {panelTitle}
                  </h2>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {messages.length > 0 && phase === "chat" && (
                    <button
                      type="button"
                      onClick={resetConversation}
                      className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium text-muted hover:bg-white/[0.06] hover:text-foreground transition-colors"
                      title="Recomeçar conversa"
                    >
                      <RotateCcw size={13} />
                      <span className="hidden sm:inline">Recomeçar</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={close}
                    className="rounded-lg p-1.5 text-muted hover:text-foreground hover:bg-white/[0.06] transition-colors"
                    aria-label="Fechar"
                  >
                    <X size={18} />
                  </button>
                </div>
              </header>

              <div
                ref={scrollRef}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3.5 py-3 space-y-3"
              >
                {errorBanner && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300/95"
                  >
                    {errorBanner}
                  </p>
                )}

                <AnimatePresence initial={false}>
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      layout
                      initial={fadeUpHidden(reduced, 8)}
                      animate={fadeUpVisible(reduced)}
                      exit={{ opacity: 0 }}
                      transition={motionTransition(reduced, { duration: 0.25 })}
                      className={
                        m.role === "user"
                          ? "ml-7 flex justify-end"
                          : "mr-5 flex justify-start"
                      }
                    >
                      <div
                        className={
                          m.role === "user"
                            ? "max-w-[92%] rounded-2xl rounded-br-md border border-accent/22 bg-accent/[0.09] px-3.5 py-2.5 text-sm leading-relaxed text-foreground"
                            : "max-w-[92%] rounded-2xl rounded-bl-md border border-white/[0.08] bg-surface-soft/85 px-3.5 py-2.5 text-sm leading-relaxed text-muted/90"
                        }
                      >
                        <p className="whitespace-pre-wrap break-words">{m.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <AnimatePresence>
                  {awaiting && <TypingIndicator key="typing" />}
                </AnimatePresence>

                {readyPayload && phase === "confirm" && (
                  <motion.div
                    initial={fadeUpHidden(reduced, 10)}
                    animate={fadeUpVisible(reduced)}
                    transition={motionTransition(reduced, { duration: 0.3 })}
                    className="space-y-3 rounded-xl border border-accent/15 bg-surface-soft/40 p-3.5"
                  >
                    <p className="text-[11px] font-semibold text-foreground/90">
                      Antes de enviar, confirme se está tudo certo:
                    </p>
                    {privacyData ? (
                      <ul className="space-y-2 text-[13px] leading-relaxed text-muted/88">
                        <li>
                          <span className="text-muted/55">Nome: </span>
                          {privacyData.lead.nome}
                        </li>
                        <li>
                          <span className="text-muted/55">Contato: </span>
                          {privacyData.lead.contato}
                        </li>
                        <li>
                          <span className="text-muted/55">Tipo de solicitação: </span>
                          {privacyRequestCategoryLabel(privacyData.lead.categoria)}
                        </li>
                        <li>
                          <span className="text-muted/55">Descrição: </span>
                          {privacyData.lead.descricao}
                        </li>
                      </ul>
                    ) : diagnosisData ? (
                      <>
                        <ul className="space-y-2 text-[13px] leading-relaxed text-muted/88">
                          <li>
                            <span className="text-muted/55">Nome: </span>
                            {diagnosisData.lead.nome}
                          </li>
                          <li>
                            <span className="text-muted/55">Empresa: </span>
                            {diagnosisData.lead.empresa || "—"}
                          </li>
                          <li>
                            <span className="text-muted/55">Contato: </span>
                            {diagnosisData.lead.contato}
                          </li>
                          <li>
                            <span className="text-muted/55">Principal necessidade: </span>
                            {diagnosisData.lead.necessidade_principal}
                          </li>
                          <li>
                            <span className="text-muted/55">
                              Ferramentas ou dados usados hoje:{" "}
                            </span>
                            {diagnosisData.lead.ferramentas ||
                              diagnosisData.ferramentas_resumo ||
                              "—"}
                          </li>
                          <li>
                            <span className="text-muted/55">Possível caminho inicial: </span>
                            {diagnosisNeedTypeLabel(
                              diagnosisData.lead.tipo_necessidade
                            )}
                          </li>
                        </ul>
                        <div
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${potencialTone}`}
                        >
                          Potencial estimado:{" "}
                          {potencialLabel(diagnosisData.potencial)}
                        </div>
                      </>
                    ) : null}
                    <p className="text-[11px] leading-relaxed text-muted/58 border-t border-white/[0.06] pt-2.5">
                      {privacyData
                        ? "Ao confirmar, a Ana encaminha esta solicitação para a equipe Almeida & Nunes analisar e retornar pelo contato informado."
                        : "Ao confirmar, a Ana encaminha estes dados para a equipe Almeida & Nunes analisar e retornar pelo contato informado. Leitura preliminar, sem garantia de resultado."}
                    </p>
                  </motion.div>
                )}

                {phase === "success" && (
                  <motion.div
                    initial={fadeUpHidden(reduced, 8)}
                    animate={fadeUpVisible(reduced)}
                    className="rounded-xl border border-accent/20 bg-accent/[0.06] p-4 text-center"
                  >
                    <p className="text-sm font-medium text-foreground mb-2">
                      {successMessage}
                    </p>
                    <p className="text-xs leading-relaxed text-muted/75">
                      A equipe Almeida &amp; Nunes vai analisar as informações e
                      retornar pelo contato informado.
                    </p>
                  </motion.div>
                )}

                {phase === "error" && submitError && (
                  <motion.div
                    role="alert"
                    initial={fadeUpHidden(reduced, 8)}
                    animate={fadeUpVisible(reduced)}
                    className="rounded-xl border border-red-500/25 bg-red-500/10 p-3.5"
                  >
                    <p className="text-sm text-red-200/95 leading-relaxed">
                      {submitError}
                    </p>
                  </motion.div>
                )}
              </div>

              {phase === "chat" ? (
                <div className="shrink-0 border-t border-white/[0.06] bg-background/95 p-3">
                  <div className="flex items-end gap-2">
                    <textarea
                      rows={2}
                      className={textareaClass}
                      placeholder="Escreva sua mensagem…"
                      value={draft}
                      disabled={awaiting}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          void sendChat();
                        }
                      }}
                      aria-label="Mensagem para a Ana"
                    />
                    <button
                      type="button"
                      disabled={!canSend}
                      onClick={() => void sendChat()}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-surface shadow-[0_1px_10px_rgba(201,162,76,0.2)] transition-all duration-200 hover:bg-accent-soft disabled:opacity-35 disabled:shadow-none"
                      aria-label="Enviar mensagem"
                    >
                      {awaiting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" strokeWidth={2.2} />
                      )}
                    </button>
                  </div>
                  <p className="mt-2 text-center text-[10px] text-muted/45">
                    Enter envia · Shift+Enter nova linha
                  </p>
                </div>
              ) : phase === "confirm" ? (
                <motion.div
                  initial={fadeUpHidden(reduced, 6)}
                  animate={fadeUpVisible(reduced)}
                  transition={motionTransition(reduced, { duration: 0.25 })}
                  className="shrink-0 border-t border-white/[0.07] bg-background/95 px-3 py-3 space-y-2"
                >
                  <button
                    type="button"
                    disabled={pendingSubmit}
                    onClick={() => void confirmAndSubmit()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-bold text-surface shadow-[0_2px_14px_rgba(201,162,76,0.18)] transition-all duration-200 hover:bg-accent-soft disabled:opacity-60"
                  >
                    {pendingSubmit ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        {confirmButtonLabel}
                        <Send className="h-4 w-4" strokeWidth={2.2} />
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={pendingSubmit}
                    onClick={resetConversation}
                    className="w-full rounded-xl border border-white/[0.08] py-2.5 text-xs font-medium text-muted/90 transition-colors hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-foreground disabled:opacity-50"
                  >
                    Ajustar informações
                  </button>
                </motion.div>
              ) : phase === "success" ? (
                <motion.div
                  initial={fadeUpHidden(reduced, 6)}
                  animate={fadeUpVisible(reduced)}
                  className="shrink-0 border-t border-white/[0.07] bg-background/95 px-3 py-3"
                >
                  <button
                    type="button"
                    onClick={resetConversation}
                    className="w-full rounded-xl border border-white/[0.08] py-2.5 text-xs font-medium text-muted/90 transition-colors hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-foreground"
                  >
                    Nova conversa
                  </button>
                </motion.div>
              ) : phase === "error" ? (
                <motion.div
                  initial={fadeUpHidden(reduced, 6)}
                  animate={fadeUpVisible(reduced)}
                  className="shrink-0 border-t border-white/[0.07] bg-background/95 px-3 py-3 space-y-2"
                >
                  <button
                    type="button"
                    disabled={pendingSubmit}
                    onClick={() => void confirmAndSubmit()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-bold text-surface disabled:opacity-60"
                  >
                    {pendingSubmit ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Tentar enviar novamente"
                    )}
                  </button>
                  {readyPayload?.kind === "pre_diagnosis" && (
                    <button
                      type="button"
                      onClick={openManualFormWithPrefill}
                      className="w-full rounded-xl border border-white/[0.08] py-2.5 text-xs font-medium text-muted/90 transition-colors hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-foreground"
                    >
                      Abrir formulário manual
                    </button>
                  )}
                </motion.div>
              ) : null}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );

  if (!mounted) return null;
  return createPortal(ui, document.body);
}
