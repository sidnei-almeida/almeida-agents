export type DiagnosisNeedType =
  | "automacao"
  | "integracao"
  | "agente_ia"
  | "dashboard"
  | "indefinido";

export type PreDiagnosticoLead = {
  nome: string;
  empresa?: string;
  contato: string;
  necessidade_principal: string;
  ferramentas?: string;
  tipo_necessidade: DiagnosisNeedType;
};

export type ChatDiagnosis = {
  potencial: "baixo" | "medio" | "alto";
  tipo_solucao: string;
  por_que_faz_sentido: string;
  pontos_validar: string[];
  proximo_passo: string;
  ferramentas_resumo?: string;
  lead: PreDiagnosticoLead;
};
