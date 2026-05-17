"use server";

import { postToFormspree } from "@/lib/formspree";
import { privacyRequestCategoryLabel } from "@/lib/pre-diagnostico-labels";
import type {
  ChatDiagnosis,
  DiagnosisNeedType,
  PrivacyRequestLead,
} from "@/lib/pre-diagnostico-types";

export type PreDiagnosticoSubmitPayload = {
  lead: ChatDiagnosis["lead"];
  diagnosis: Omit<ChatDiagnosis, "lead">;
  sourcePage: string;
  conversationSummary?: string;
};

function isValidContact(contact: string): boolean {
  const t = contact.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return true;
  const digits = t.replace(/\D/g, "");
  return digits.length >= 10;
}

function needTypeLabel(type: DiagnosisNeedType): string {
  const map: Record<DiagnosisNeedType, string> = {
    automacao: "Automação de processo",
    integracao: "Integração de planilhas/sistemas",
    agente_ia: "Agente de IA",
    dashboard: "Dashboard/relatório",
    indefinido: "Ainda não definido",
  };
  return map[type];
}

function potencialLabel(p: ChatDiagnosis["potencial"]): string {
  if (p === "baixo") return "Baixo";
  if (p === "medio") return "Médio";
  return "Alto";
}

function buildAiSummary(
  diagnosis: Omit<ChatDiagnosis, "lead">,
  conversationSummary?: string
): string {
  const lines = [
    `Potencial estimado: ${potencialLabel(diagnosis.potencial)}`,
    `Tipo de solução indicada: ${diagnosis.tipo_solucao}`,
    `Por que pode fazer sentido: ${diagnosis.por_que_faz_sentido}`,
    "Pontos a validar:",
    ...diagnosis.pontos_validar.map((p) => `- ${p}`),
    `Próximo passo sugerido: ${diagnosis.proximo_passo}`,
  ];
  if (conversationSummary?.trim()) {
    lines.push("", "Resumo da conversa:", conversationSummary.trim());
  }
  return lines.join("\n");
}

function buildProcessMessage(
  lead: ChatDiagnosis["lead"],
  diagnosis: Omit<ChatDiagnosis, "lead">,
  aiSummary: string
): string {
  return [
    "## Pré-diagnóstico de processo (IA — análise inicial, não vinculante)",
    "",
    "Enviado pela Ana (assistente virtual) no site. A validação técnica final depende de processo, ferramentas, dados e permissões reais.",
    "",
    "### Necessidade principal",
    lead.necessidade_principal,
    "",
    "### Leitura sugerida (pré-diagnóstico)",
    aiSummary,
  ].join("\n");
}

export type PrivacyRequestSubmitPayload = {
  lead: PrivacyRequestLead;
  sourcePage: string;
  conversationSummary?: string;
};

export async function submitPrivacyRequestAI(
  payload: PrivacyRequestSubmitPayload
): Promise<{ ok: boolean; message: string }> {
  const { lead, sourcePage, conversationSummary } = payload;

  if (!lead.nome?.trim() || !lead.contato?.trim() || !lead.descricao?.trim()) {
    return {
      ok: false,
      message:
        "Dados incompletos. Volte à conversa e informe nome, contato e descrição do pedido.",
    };
  }

  if (!isValidContact(lead.contato)) {
    return {
      ok: false,
      message: "Informe um e-mail válido ou WhatsApp com DDD para retorno.",
    };
  }

  const categoryLabel = privacyRequestCategoryLabel(lead.categoria);
  const aiSummary = [
    `Tipo: ${categoryLabel}`,
    `Descrição: ${lead.descricao.trim()}`,
    conversationSummary?.trim()
      ? `\nResumo da conversa:\n${conversationSummary.trim()}`
      : "",
  ]
    .join("\n")
    .trim();

  const processMessage = [
    "## Solicitação de privacidade / dados pessoais (Ana — assistente virtual)",
    "",
    "Encaminhado pela Ana no site para análise da equipe Almeida & Nunes.",
    "",
    `**Tipo de solicitação:** ${categoryLabel}`,
    "",
    "### Descrição do pedido",
    lead.descricao.trim(),
    "",
    "### Resumo",
    aiSummary,
  ].join("\n");

  const body: Record<string, string> = {
    name: lead.nome.trim(),
    email: lead.contato.trim(),
    contact: lead.contato.trim(),
    company: "—",
    tools: "—",
    processo: processMessage,
    message: lead.descricao.trim(),
    requestType: "privacy_request",
    privacyRequestCategory: categoryLabel,
    sourcePage: sourcePage || "/",
    diagnosisType: categoryLabel,
    aiSummary,
    submittedVia: "ana-privacy-request",
    _subject: `Solicitação privacidade (Ana) — ${lead.nome.trim()}`,
    _replyto: lead.contato.includes("@")
      ? lead.contato.trim()
      : "contato@almeidaenunes.app",
  };

  const result = await postToFormspree(body);
  if (!result.ok) return result;

  return {
    ok: true,
    message:
      "Registrei sua solicitação e encaminhei para a equipe Almeida & Nunes analisar. Normalmente retornamos em até 24h úteis pelo contato informado.",
  };
}

export async function submitPreDiagnosticoAI(
  payload: PreDiagnosticoSubmitPayload
): Promise<{ ok: boolean; message: string }> {
  const { lead, diagnosis, sourcePage, conversationSummary } = payload;

  if (!lead.nome?.trim() || !lead.contato?.trim() || !lead.necessidade_principal?.trim()) {
    return {
      ok: false,
      message: "Dados incompletos. Volte à conversa e informe nome, contato e necessidade.",
    };
  }

  if (!isValidContact(lead.contato)) {
    return {
      ok: false,
      message: "Informe um e-mail válido ou WhatsApp com DDD para retorno.",
    };
  }

  const aiSummary = buildAiSummary(diagnosis, conversationSummary);
  const processMessage = buildProcessMessage(lead, diagnosis, aiSummary);
  const tools =
    (lead.ferramentas || diagnosis.ferramentas_resumo || "").trim() || "—";
  const diagnosisType = needTypeLabel(lead.tipo_necessidade);

  const body: Record<string, string> = {
    name: lead.nome.trim(),
    email: lead.contato.trim(),
    company: lead.empresa?.trim() || "—",
    tools,
    processo: processMessage,
    message: lead.necessidade_principal.trim(),
    sourcePage: sourcePage || "/",
    diagnosisType,
    aiSummary,
    submittedVia: "ana-ai-pre-diagnosis",
    _subject: `Pré-diagnóstico (Ana) — ${lead.nome.trim()}`,
    _replyto: lead.contato.includes("@")
      ? lead.contato.trim()
      : "contato@almeidaenunes.app",
  };

  const result = await postToFormspree(body);
  if (!result.ok) return result;

  return {
    ok: true,
    message:
      "Pronto, recebi seu pré-diagnóstico e enviei para a equipe 😊 Normalmente retornamos em até 24h úteis pelo contato informado.",
  };
}
