import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Bot,
  ClipboardList,
  FileText,
  Files,
  GitMerge,
  MessageSquare,
  Plug,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import type { LandingContent } from "@/lib/landing/types";

export const agentesIaContent: LandingContent = {
  hero: {
    badge: "IA aplicada para pequenas empresas",
    title: "Agentes de IA para apoiar sua operação",
    titleHighlight: "IA",
    subtitle:
      "Criamos agentes de IA para consultar informações, resumir documentos, responder dúvidas recorrentes e apoiar tarefas repetitivas com controle humano.",
    primaryCta: {
      label: "Avaliar uso de IA na empresa",
      href: "#contato",
    },
    secondaryCta: {
      label: "Ver exemplos de agentes",
      href: "#exemplos",
    },
    microcopy: "Diagnóstico inicial sem compromisso.",
  },

  trustBar: {
    eyebrow: "Confiança",
    title: "IA aplicada com clareza, controle e propósito",
    description:
      "Pequenas empresas não precisam adotar IA de forma confusa ou exagerada. O primeiro passo é entender onde um agente pode apoiar a equipe sem substituir decisões importantes ou criar dependência desnecessária.",
    badges: [
      "Diagnóstico inicial",
      "IA com controle humano",
      "Escopo claro",
      "Dados organizados",
      "Uso responsável",
    ],
    caption:
      "Primeiro entendemos a rotina. Depois indicamos onde a IA pode ajudar de forma prática.",
    image: "/ai-agents-confidence-workspace.png",
    imageAlt: "Ambiente de trabalho com assistente de IA e código em tela",
    imageAspect: "aspect-[4/3]",
  },

  painPoints: {
    eyebrow: "O problema",
    title:
      "Sua equipe perde tempo procurando, resumindo e repetindo informações?",
    subtitle:
      "Quando documentos, mensagens, planilhas e processos ficam espalhados, respostas simples viram consultas demoradas, conferências manuais e tarefas que poderiam ser apoiadas por IA.",
    subtitleNote:
      "IA útil não começa pelo modelo. Começa por uma rotina bem entendida.",
    refinedLayout: true,
    pains: [
      {
        n: "01",
        title: "Informações espalhadas",
        desc: "Documentos, planilhas, mensagens e arquivos ficam em lugares diferentes, dificultando consultas rápidas.",
      },
      {
        n: "02",
        title: "Perguntas repetitivas",
        desc: "A equipe responde dúvidas parecidas sobre processos, documentos, status ou regras internas.",
      },
      {
        n: "03",
        title: "Documentos difíceis de consultar",
        desc: "Contratos, manuais, propostas ou arquivos longos exigem leitura manual sempre que surge uma dúvida.",
      },
      {
        n: "04",
        title: "Leitura e triagem manual",
        desc: "Mensagens, solicitações e documentos precisam ser lidos, separados ou resumidos manualmente.",
      },
    ],
    bridge:
      "Se a equipe busca as mesmas respostas várias vezes, provavelmente existe potencial para um agente de IA.",
    bridgeHighlight: true,
    closing: "",
    cta: { label: "Ver exemplos práticos de agentes", href: "#exemplos" },
  },

  forWhom: {
    eyebrow: "Para quem é",
    title: "Para pequenas empresas que dependem de conhecimento interno",
    description:
      "Se a operação depende de documentos, planilhas, mensagens, e-mail, propostas ou bases internas consultadas com frequência, um agente de IA pode apoiar a rotina.",
    blockquote: {
      line1: "Documentos, dados e dúvidas internas",
      line2:
        "O objetivo é facilitar consultas e reduzir tarefas repetitivas sem tirar o controle da equipe.",
    },
    chips: [
      "Documentos",
      "PDFs",
      "Planilhas",
      "E-mail",
      "Atendimento",
      "Base interna",
    ],
    closing:
      "Agentes bem definidos ajudam a equipe a encontrar respostas e executar tarefas com mais consistência.",
  },

  services: {
    eyebrow: "Soluções",
    title: "Soluções com IA para consultas, resumos e atendimento",
    subtitle:
      "O uso certo depende das informações disponíveis, das tarefas recorrentes e do nível de controle necessário em cada processo.",
    services: [
      {
        icon: Bot,
        title: "Consulta interna",
        description:
          "Permita que a equipe consulte documentos, procedimentos, planilhas e bases internas usando linguagem natural.",
      },
      {
        icon: FileText,
        title: "Resumo e triagem",
        description:
          "Use IA para resumir textos, classificar solicitações, organizar mensagens e destacar pontos importantes.",
      },
      {
        icon: MessageSquare,
        title: "Apoio ao atendimento",
        description:
          "Apoie respostas iniciais, dúvidas frequentes e organização de solicitações sem perder o controle humano.",
      },
      {
        icon: GitMerge,
        title: "IA conectada a processos",
        description:
          "Combine agentes com automações, formulários, planilhas ou sistemas para apoiar fluxos operacionais específicos.",
      },
    ],
  },

  whatCanBeAutomated: {
    eyebrow: "Escopo",
    title: "Exemplos do que um agente de IA pode apoiar",
    subtitle:
      "Um agente pode começar por uma tarefa simples, como consultar documentos, resumir mensagens ou organizar solicitações, antes de evoluir para fluxos mais completos.",
    items: [
      {
        icon: FileText,
        title: "Consulta de documentos",
        desc: "Responder perguntas com base em PDFs, manuais, propostas, contratos ou materiais internos.",
      },
      {
        icon: Files,
        title: "Resumo de documentos",
        desc: "Gerar resumos de arquivos, mensagens, reuniões ou textos longos para acelerar a análise.",
      },
      {
        icon: ClipboardList,
        title: "Triagem de solicitações",
        desc: "Classificar pedidos, mensagens ou demandas para direcionar cada caso ao fluxo correto.",
      },
      {
        icon: BookOpen,
        title: "Base de conhecimento",
        desc: "Organizar respostas sobre processos internos, regras, produtos, serviços ou procedimentos.",
      },
      {
        icon: GitMerge,
        title: "Apoio comercial",
        desc: "Ajudar na preparação de respostas, propostas, follow-ups e análise de informações de leads.",
      },
      {
        icon: Workflow,
        title: "Apoio operacional",
        desc: "Consultar status, instruções, registros ou informações recorrentes usadas no dia a dia.",
      },
      {
        icon: BarChart3,
        title: "Apoio em relatórios",
        desc: "Apoiar a leitura de relatórios, resumos de indicadores e interpretação inicial de informações.",
      },
      {
        icon: Plug,
        title: "IA + automação",
        desc: "Conectar agentes a fluxos automatizados para apoiar tarefas específicas com mais contexto.",
      },
    ],
  },

  examples: {
    eyebrow: "Na prática",
    title: "Exemplos de agentes de IA para pequenas empresas",
    subtitle:
      "Cenários comuns em que a IA pode apoiar consultas, resumos, triagens e tarefas repetitivas sem tirar o controle da equipe.",
    examples: [
      {
        title: "Documentos internos",
        before:
          "Equipe procurando respostas manualmente em PDFs, arquivos e mensagens",
        after: "Consultas respondidas com base em documentos organizados",
      },
      {
        title: "Atendimento",
        before: "Dúvidas frequentes respondidas manualmente toda semana",
        after: "Assistente apoiando respostas iniciais com revisão humana",
      },
      {
        title: "Comercial",
        before: "Informações de leads e propostas revisadas manualmente",
        after: "Resumo de contexto e apoio na preparação de follow-ups",
      },
      {
        title: "Operação",
        before: "Procedimentos consultados em arquivos e mensagens soltas",
        after:
          "Agente apoiando consultas sobre processos e instruções internas",
      },
      {
        title: "Gestão",
        before: "Textos, relatórios e mensagens analisados manualmente",
        after: "Resumos organizados para acelerar leitura e decisão",
      },
      {
        title: "Documentação",
        before:
          "Conhecimento interno espalhado em arquivos, conversas e planilhas",
        after: "Base consultável para encontrar respostas com mais rapidez",
      },
    ],
    footer:
      "Cada empresa tem informações, riscos e rotinas diferentes. O diagnóstico inicial ajuda a identificar onde um agente realmente faz sentido.",
    cta: {
      label: "Avaliar uso de IA na empresa",
      href: "#contato",
    },
  },

  beforeAfter: {
    eyebrow: "Impacto",
    title: "Antes procurando. Depois apoiado pela Ana.",
    subtitle:
      "Um agente de IA pode apoiar consultas, resumos e triagens quando as informações estão organizadas e há revisão humana quando necessário.",
    rows: [
      {
        before:
          "Equipe procurando informações em documentos, mensagens, planilhas e arquivos para responder dúvidas recorrentes.",
        after:
          "Agente apoiando consultas, resumos e respostas com informações organizadas e revisão humana.",
      },
    ],
    chartEyebrow: "Cenário de consulta assistida",
    chartBeforeLabel: "Informações buscadas em documentos e mensagens",
    chartAfterLabel: "Consultas apoiadas por agente de IA",
    chartBeforeValue: "30 consultas manuais",
    chartAfterValue: "1 base consultável",
    chartAfterBarWidthPercent: 100 / 30,
    chartBadge: "Consulta interna assistida",
    chartDisclaimer:
      "O ganho real depende da qualidade das informações, escopo do agente, volume de consultas e revisão humana disponível.",
  },

  authority: {
    eyebrow: "Honestidade",
    title: "Quando ainda não vale usar um agente de IA",
    description:
      "Nem toda rotina precisa de um agente de IA imediatamente. Em alguns casos, primeiro é melhor organizar documentos, padronizar informações ou definir melhor o processo que o agente deve apoiar.",
    description2:
      "O objetivo não é usar IA por moda. É aplicar IA onde ela realmente reduz retrabalho, melhora o acesso à informação ou apoia decisões com mais clareza.",
    cards: [
      {
        icon: AlertTriangle,
        title: "Dados desorganizados",
        desc: "Quando documentos, planilhas e informações estão incompletos ou contraditórios, pode ser necessário organizar a base antes.",
      },
      {
        icon: ShieldCheck,
        title: "Sem critério de uso",
        desc: "Agentes precisam de escopo claro, limites e controle humano para evitar respostas fora de contexto.",
      },
      {
        icon: Zap,
        title: "Baixo volume",
        desc: "Se a tarefa acontece poucas vezes e não consome tempo relevante, talvez uma solução mais simples já resolva.",
      },
    ],
  },

  howWeWork: {
    eyebrow: "Como funciona",
    title: "Como funciona o diagnóstico para agentes de IA",
    subtitle:
      "Avaliamos quais informações já existem, quais dúvidas se repetem e quais tarefas podem ser apoiadas com segurança.",
    steps: [
      {
        number: "01",
        title: "Mapeamos as informações",
        description:
          "Entendemos quais documentos, planilhas, mensagens, bases internas ou procedimentos fazem parte da rotina.",
      },
      {
        number: "02",
        title: "Identificamos tarefas repetitivas",
        description:
          "Avaliamos quais perguntas, consultas, resumos ou triagens consomem tempo da equipe.",
      },
      {
        number: "03",
        title: "Verificamos riscos e limites",
        description:
          "Analisamos onde a IA pode apoiar, onde precisa de revisão humana e quais informações podem ou não ser usadas.",
      },
      {
        number: "04",
        title: "Definimos o caminho mais viável",
        description:
          "Indicamos se faz sentido criar um agente, organizar uma base de conhecimento, automatizar um fluxo ou desenvolver algo sob medida.",
      },
    ],
  },

  safetyControl: {
    eyebrow: "Segurança e controle",
    title: "Automação com controle, não com caixa-preta",
    description:
      "As soluções são pensadas para apoiar sua equipe, não para criar dependência de uma tecnologia que ninguém entende. Priorizamos escopo claro, validação, rastreabilidade e controle humano em cada etapa.",
    chips: [
      "Escopo definido",
      "Validação em etapas",
      "Controle humano",
      "Integração com ferramentas existentes",
      "Documentação do processo",
      "Soluções sob medida",
    ],
    closing:
      "Quando há IA envolvida em decisões críticas, a automação alerta em vez de decidir sozinha. Você mantém o controle do processo.",
  },

  trustDelivery: {
    eyebrow: "Resultados",
    title: "O que muda quando a IA apoia a rotina",
    subtitle:
      "IA bem aplicada não complica a operação. Ela facilita consultas, reduz tarefas repetitivas e deixa informações importantes mais acessíveis.",
    chipLayout: "grid",
    chips: [
      "Menos procura manual",
      "Resumos mais rápidos",
      "Mais clareza nas respostas",
      "Apoio a dúvidas frequentes",
      "Mais organização interna",
      "Menos retrabalho operacional",
    ],
    closing:
      "Os resultados dependem da qualidade dos dados, volume de informações, escopo do agente e revisão humana disponível.",
  },

  faq: {
    title: "Perguntas frequentes sobre agentes de IA para empresas",
    description:
      "Respostas diretas sobre agentes de IA, documentos, dados internos, automação e diagnóstico para pequenas empresas. Veja também automação de processos, integração de planilhas e sistemas ou volte à página inicial. Política de privacidade.",
    layout: "landing",
    includeJsonLd: true,
    faqs: [
      {
        question: "O que é um agente de IA para empresas?",
        answer:
          "É um assistente criado para apoiar tarefas específicas, como consultar documentos, responder dúvidas internas, resumir informações, classificar solicitações ou auxiliar processos com base em dados definidos.",
      },
      {
        question: "Um agente de IA substitui a minha equipe?",
        answer:
          "Não deveria. O objetivo é apoiar tarefas repetitivas, facilitar consultas e reduzir retrabalho, mantendo controle humano sobre decisões importantes.",
      },
      {
        question: "Quais informações um agente de IA pode usar?",
        answer:
          "Depende do projeto. Ele pode usar documentos, PDFs, planilhas, bases internas, perguntas frequentes, procedimentos, registros ou outras informações autorizadas pela empresa.",
      },
      {
        question: "Preciso ter muitos dados para usar IA?",
        answer:
          "Não necessariamente. Mas os dados precisam estar minimamente organizados e fazer sentido para a tarefa que o agente vai apoiar.",
      },
      {
        question: "O diagnóstico inicial é gratuito?",
        answer:
          "Sim. O diagnóstico inicial pode ser feito sem compromisso para entender a rotina, as informações disponíveis e o potencial de uso de IA.",
      },
      {
        question: "A implementação do agente de IA é gratuita?",
        answer:
          "Não. O diagnóstico inicial pode ser gratuito, mas a implementação depende do escopo, das integrações, dos dados envolvidos e da complexidade da solução.",
      },
      {
        question: "Agentes de IA servem para empresas pequenas?",
        answer:
          "Sim. Pequenas empresas podem usar agentes para consultas internas, organização de informações, atendimento inicial, resumos e apoio a rotinas repetitivas.",
      },
      {
        question: "Como sei se vale criar um agente de IA?",
        answer:
          "Se a equipe responde as mesmas dúvidas, procura informações nos mesmos documentos ou gasta tempo resumindo, classificando ou consultando dados, pode existir potencial para um agente de IA.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Vamos começar",
    title: "Quer saber se sua empresa pode usar agentes de IA?",
    description:
      "Envie uma descrição simples da rotina, documentos ou informações que sua equipe consulta hoje. Vamos avaliar se existe potencial para um agente de IA e qual caminho faz mais sentido.",
    sideDescription: "Diagnóstico inicial sem compromisso.",
    processPlaceholder:
      "Ex: minha equipe consulta documentos, mensagens ou planilhas para responder dúvidas recorrentes.",
    trustPoints: [
      "Conte quais informações sua equipe consulta",
      "Informe documentos ou bases usadas, se souber",
      "Avaliamos se existe potencial para um agente de IA",
      "Projetos podem começar por uma tarefa específica",
    ],
  },
};
