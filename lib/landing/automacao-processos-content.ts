import {
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  Files,
  GitMerge,
  LayoutDashboard,
  Plug,
  Zap,
} from "lucide-react";
import type { LandingContent } from "@/lib/landing/types";

export const automacaoProcessosContent: LandingContent = {
  hero: {
    badge: "Automação de processos",
    title: "Automação de processos para pequenas empresas",
    titleHighlight: "processos",
    subtitle:
      "Transforme tarefas manuais, controles espalhados e rotinas repetitivas em fluxos mais simples, organizados e fáceis de acompanhar.",
    primaryCta: {
      label: "Avaliar meu processo gratuitamente",
      href: "#contato",
    },
    secondaryCta: {
      label: "Ver exemplos de automação",
      href: "#exemplos",
    },
    microcopy: "Diagnóstico inicial sem compromisso.",
  },

  trustBar: {
    eyebrow: "Confiança",
    title: "Comece automatizando o que realmente toma tempo.",
    description:
      "Pequenas empresas não precisam começar com sistemas complexos. Muitas vezes, o melhor primeiro passo é simplificar uma rotina específica, como um relatório, um alerta, um follow-up ou a atualização de uma planilha.",
    badges: [
      "Diagnóstico inicial",
      "Escopo claro",
      "Comece pequeno",
      "Sem compromisso",
      "IA com controle humano",
    ],
    caption: "Primeiro entendemos o processo. Depois indicamos o caminho mais simples.",
    image: "/automacao-processos-secao-confianca.png",
    imageAlt:
      "Profissional analisando processos e automação para pequenas empresas",
    imageAspect: "aspect-[4/3]",
  },

  painPoints: {
    eyebrow: "O problema",
    title: "Sua equipe ainda perde tempo com processos manuais e repetitivos?",
    subtitle:
      "Quando tarefas manuais se repetem toda semana, a operação perde velocidade, aumenta o risco de erros e fica dependente de conferências.",
    pains: [
      {
        n: "01",
        title: "Dados copiados entre planilhas",
        desc: "Informações são copiadas e coladas entre arquivos, abas, sistemas ou mensagens.",
      },
      {
        n: "02",
        title: "Relatórios montados à mão",
        desc: "Dados precisam ser reunidos manualmente para gerar relatórios semanais ou mensais.",
      },
      {
        n: "03",
        title: "Follow-ups esquecidos",
        desc: "Acompanhamentos dependem de memória, mensagens soltas ou controles paralelos.",
      },
      {
        n: "04",
        title: "Dados espalhados",
        desc: "Informações importantes ficam em WhatsApp, e-mail, Excel, Google Sheets ou sistemas desconectados.",
      },
    ],
    bridge:
      "Se uma rotina segue regras claras e se repete com frequência, provavelmente existe potencial de automação.",
    bridgeHighlight: true,
    closing: "",
    cta: { label: "Ver o que pode ser automatizado", href: "#o-que-automatizar" },
  },

  forWhom: {
    eyebrow: "Para quem é",
    title: "Para pequenas empresas que ainda dependem de processos manuais",
    description:
      "Se a operação depende de planilhas, mensagens, conferências e controles espalhados, provavelmente já existe algo que pode ser simplificado.",
    blockquote: {
      line1: "Comercial, financeiro, operação e gestão.",
      line2:
        "Toda área com rotina manual pode ganhar mais clareza e agilidade.",
    },
    chips: ["Comercial", "Financeiro", "Operação", "Gestão"],
    closing:
      "Follow-ups, vencimentos, alertas e indicadores costumam ser os primeiros pontos a simplificar.",
  },

  services: {
    eyebrow: "Soluções",
    title: "Soluções para automatizar processos manuais",
    subtitle:
      "A automação certa depende da rotina, das ferramentas usadas e do que a empresa precisa acompanhar.",
    services: [
      {
        icon: Zap,
        title: "Automação de tarefas e fluxos",
        description:
          "Organize etapas, regras e responsáveis para reduzir tarefas repetitivas, lembretes manuais e controles soltos.",
      },
      {
        icon: Plug,
        title: "Integração entre ferramentas",
        description:
          "Conecte planilhas, formulários, e-mails, sistemas internos e plataformas usadas no dia a dia.",
      },
      {
        icon: BarChart3,
        title: "Relatórios, dashboards e indicadores",
        description:
          "Transforme dados espalhados em relatórios recorrentes, painéis de controle e indicadores claros.",
      },
      {
        icon: Bot,
        title: "Documentos e IA aplicada",
        description:
          "Gere documentos recorrentes e use IA para apoiar triagens, resumos e consultas de informações.",
      },
    ],
  },

  whatCanBeAutomated: {
    eyebrow: "Escopo",
    title: "Exemplos de processos que podem ser automatizados",
    subtitle:
      "A automação pode começar pequena, resolvendo uma rotina específica antes de evoluir para fluxos mais completos.",
    items: [
      {
        icon: FileText,
        title: "Relatórios semanais",
        desc: "Consolidação automática de dados e envio recorrente para responsáveis.",
      },
      {
        icon: FileSpreadsheet,
        title: "Atualização de planilhas",
        desc: "Preenchimento, organização ou sincronização de dados entre arquivos e sistemas.",
      },
      {
        icon: GitMerge,
        title: "Follow-up comercial",
        desc: "Lembretes e etapas de acompanhamento para leads, propostas e clientes.",
      },
      {
        icon: Bell,
        title: "Alertas operacionais",
        desc: "Notificações sobre prazos, pendências, mudanças de status ou exceções.",
      },
      {
        icon: LayoutDashboard,
        title: "Consolidação de dados",
        desc: "Unificação de informações espalhadas em planilhas, formulários, e-mails ou sistemas.",
      },
      {
        icon: BarChart3,
        title: "Painéis de controle",
        desc: "Dashboards para acompanhar indicadores importantes sem montar relatórios manualmente.",
      },
      {
        icon: Files,
        title: "Automação de documentos",
        desc: "Geração de propostas, contratos, recibos ou documentos recorrentes a partir de dados já informados.",
      },
      {
        icon: ClipboardList,
        title: "Triagem de solicitações",
        desc: "Organização inicial de pedidos, mensagens ou demandas para direcionar cada caso ao fluxo correto.",
      },
    ],
  },

  examples: {
    eyebrow: "Na prática",
    title: "Exemplos de automação para pequenas empresas",
    subtitle:
      "Cenários comuns em pequenas empresas onde tarefas manuais podem ser simplificadas com automação.",
    examples: [
      {
        title: "Relatório semanal automático",
        before:
          "Dados reunidos manualmente de planilhas, e-mails e mensagens toda semana.",
        after:
          "Consolidação automática e envio recorrente para quem precisa acompanhar.",
      },
      {
        title: "Atualização de planilhas",
        before:
          "Cópia e conferência de informações entre arquivos, abas ou sistemas.",
        after:
          "Sincronização e organização dos dados com menos trabalho manual.",
      },
      {
        title: "Follow-up comercial",
        before:
          "Acompanhamentos dependem de memória ou mensagens soltas na equipe.",
        after:
          "Lembretes e etapas automáticas para leads, propostas e clientes.",
      },
      {
        title: "Alertas operacionais",
        before:
          "Prazos e pendências só aparecem quando alguém lembra de conferir.",
        after:
          "Notificações quando algo vence, muda de status ou precisa de atenção.",
      },
      {
        title: "Consolidação de dados",
        before:
          "Informações espalhadas em WhatsApp, e-mail, planilhas e formulários.",
        after:
          "Dados reunidos em uma visão mais organizada para consulta e decisão.",
      },
      {
        title: "Painel de controle",
        before:
          "Indicadores montados manualmente para cada reunião ou análise.",
        after:
          "Dashboard com dados atualizados conforme a rotina do processo.",
      },
    ],
    footer:
      "Cada empresa tem uma rotina diferente. O diagnóstico inicial ajuda a identificar o que vale priorizar.",
    cta: {
      label: "Avaliar meu processo gratuitamente →",
      href: "#contato",
    },
  },

  beforeAfter: {
    eyebrow: "A diferença na prática",
    title: "Antes manual. Depois automatizado com controle.",
    subtitle:
      "Uma automação bem definida pode reduzir etapas repetitivas, mantendo validações e pontos de conferência quando necessário.",
    rows: [
      {
        before:
          "Equipe copiando dados, conferindo planilhas, pedindo atualizações e montando relatórios manualmente.",
        after:
          "Fluxo organizado, dados atualizados, alertas automáticos e acompanhamento mais claro do status do processo.",
      },
    ],
    chartEyebrow: "Cenário de rotina automatizável",
    chartBeforeLabel: "Tarefas manuais recorrentes",
    chartAfterLabel: "Rotina automatizada com validação",
    chartBeforeValue: "10h / semana",
    chartAfterValue: "3h / semana",
    chartAfterBarWidthPercent: 30,
    chartBadge: "Processo repetitivo simplificado",
    chartDisclaimer:
      "O ganho real depende da frequência da tarefa, regras do processo, exceções e ferramentas envolvidas.",
  },

  authority: {
    eyebrow: "Honestidade",
    title: "Quando ainda não vale automatizar",
    description:
      "Nem todo processo precisa ser automatizado imediatamente. Em alguns casos, primeiro é necessário organizar melhor as etapas, padronizar informações ou entender se a rotina acontece com frequência suficiente.",
    description2:
      "O objetivo não é automatizar tudo. É identificar o que realmente vale ser simplificado.",
    cards: [
      {
        icon: AlertTriangle,
        title: "Processo ainda instável",
        desc: "Quando o processo ainda muda toda semana ou não existem regras claras.",
      },
      {
        icon: FileSpreadsheet,
        title: "Dados incompletos",
        desc: "Quando os dados estão incompletos, inconsistentes ou espalhados demais.",
      },
      {
        icon: Zap,
        title: "Rotina pouco frequente",
        desc: "Quando a tarefa acontece poucas vezes e não consome tempo relevante — ou quando organização simples já resolve.",
      },
    ],
  },

  howWeWork: {
    eyebrow: "Como trabalhamos",
    title: "Como funciona o diagnóstico de automação",
    subtitle:
      "Avaliamos primeiro a rotina manual para entender se vale automatizar, integrar ou apenas organizar melhor o processo.",
    steps: [
      {
        number: "01",
        title: "Entendemos o processo",
        description:
          "Você explica a rotina manual, as ferramentas usadas e o resultado esperado.",
      },
      {
        number: "02",
        title: "Identificamos o potencial de automação",
        description:
          "Avaliamos se o processo tem repetição, regras claras e dados disponíveis.",
      },
      {
        number: "03",
        title: "Sugerimos uma solução viável",
        description:
          "Indicamos se faz mais sentido criar uma automação, dashboard, integração, agente de IA ou sistema sob medida.",
      },
      {
        number: "04",
        title: "Definimos o próximo passo",
        description:
          "Se fizer sentido avançar, estruturamos escopo, prioridades e implementação.",
      },
    ],
  },

  safetyControl: {
    eyebrow: "Segurança e controle",
    title: "Automação com controle, não com improviso",
    description:
      "Automatizar não significa perder controle da operação. O objetivo é reduzir tarefas manuais mantendo clareza sobre regras, etapas, responsáveis e pontos de validação.",
    chips: [
      "Regras claras",
      "Validação em etapas",
      "Alertas quando necessário",
      "Controle humano",
      "Histórico do processo",
      "Escopo definido",
    ],
    closing:
      "Processos críticos podem ser automatizados com pontos de conferência, alertas e revisão humana quando necessário.",
  },

  trustDelivery: {
    eyebrow: "Resultados",
    title: "O que a automação pode melhorar na prática",
    subtitle:
      "Automação não é sobre complicar a empresa. É sobre simplificar rotinas que já tomam tempo demais.",
    chipLayout: "grid",
    chips: [
      "Menos tarefas repetitivas",
      "Menos erros de conferência",
      "Mais clareza sobre prazos",
      "Relatórios mais acessíveis",
      "Menos controles manuais",
      "Mais tempo para o que importa",
    ],
    closing:
      "Os resultados dependem do processo, volume de trabalho, ferramentas envolvidas e qualidade dos dados disponíveis.",
  },

  faq: {
    title: "Perguntas frequentes sobre automação de processos",
    description:
      "Respostas diretas sobre diagnóstico, implementação e automação de processos para pequenas empresas.",
    layout: "landing",
    includeJsonLd: true,
    faqs: [
      {
        question: "O que é automação de processos para pequenas empresas?",
        answer:
          "É o uso de tecnologia para simplificar tarefas manuais, organizar informações e reduzir rotinas repetitivas em áreas como vendas, financeiro, atendimento, operação e gestão.",
      },
      {
        question: "Que tipo de processo pode ser automatizado?",
        answer:
          "Processos repetitivos, com regras claras e dados disponíveis. Exemplos incluem relatórios, follow-ups, atualização de planilhas, alertas, consolidação de dados e dashboards.",
      },
      {
        question: "Preciso trocar os sistemas que já uso?",
        answer:
          "Nem sempre. Em muitos casos, é possível integrar ferramentas que a empresa já usa, como planilhas, e-mail, formulários, WhatsApp, CRM, ERP ou APIs.",
      },
      {
        question: "O diagnóstico inicial é gratuito?",
        answer:
          "Sim. O diagnóstico inicial pode ser feito sem compromisso para entender o processo e avaliar se existe potencial de automação.",
      },
      {
        question: "A implementação da automação é gratuita?",
        answer:
          "Não. O diagnóstico inicial pode ser gratuito, mas a implementação depende do escopo, ferramentas envolvidas, complexidade e prioridades do projeto.",
      },
      {
        question: "Quanto tempo leva para implementar uma automação?",
        answer:
          "Depende do processo. Algumas automações simples podem ser estruturadas mais rapidamente, enquanto integrações ou sistemas mais completos exigem uma análise maior.",
      },
      {
        question: "Automação substitui pessoas?",
        answer:
          "O foco é reduzir tarefas repetitivas e liberar tempo da equipe para atividades mais importantes. A automação deve apoiar a operação, não criar uma caixa-preta sem controle.",
      },
      {
        question: "Como sei se meu processo vale automatizar?",
        answer:
          "Se a tarefa é repetitiva, consome tempo, segue regras claras e depende de dados ou ferramentas digitais, ela pode ter potencial de automação.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Vamos começar",
    title: "Quer saber quais tarefas podem ser automatizadas?",
    description:
      "Envie uma descrição simples das tarefas manuais que consomem tempo hoje. Vamos avaliar se existe potencial de automação e qual caminho faz mais sentido.",
    sideDescription: "Diagnóstico inicial sem compromisso.",
    processPlaceholder:
      "Ex: preciso copiar dados, enviar mensagens, atualizar planilhas ou conferir informações manualmente.",
    trustPoints: [
      "Mapeamos tarefas manuais e repetitivas",
      "Avaliamos regras, exceções e pontos de validação",
      "Indicamos o que vale automatizar primeiro",
      "Projetos podem começar por uma rotina específica",
    ],
  },
};
