export type ChatDiagnosis = {
  potencial: "baixo" | "medio" | "alto";
  tipo_solucao: string;
  por_que_faz_sentido: string;
  pontos_validar: string[];
  proximo_passo: string;
  ferramentas_resumo?: string;
};
