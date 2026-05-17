import type {
  DiagnosisNeedType,
  PrivacyRequestCategory,
} from "@/lib/pre-diagnostico-types";

export function diagnosisNeedTypeLabel(type: DiagnosisNeedType): string {
  const map: Record<DiagnosisNeedType, string> = {
    automacao: "Automação de processo",
    integracao: "Integração de planilhas/sistemas",
    agente_ia: "Agente de IA",
    dashboard: "Dashboard/relatório",
    indefinido: "Ainda não definido",
  };
  return map[type];
}

export function potencialLabel(p: "baixo" | "medio" | "alto"): string {
  if (p === "baixo") return "Baixo";
  if (p === "medio") return "Médio";
  return "Alto";
}

export function privacyRequestCategoryLabel(
  category: PrivacyRequestCategory
): string {
  const map: Record<PrivacyRequestCategory, string> = {
    duvida_privacidade: "Dúvida sobre privacidade",
    acesso_dados: "Acesso a dados",
    correcao_dados: "Correção de dados",
    exclusao_dados: "Exclusão de dados",
    reclamacao: "Reclamação",
    outro: "Outro",
  };
  return map[category];
}
