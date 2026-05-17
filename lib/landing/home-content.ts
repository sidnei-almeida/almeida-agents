import { Bot, Plug, Zap, BarChart3 } from "lucide-react";
import type { LandingContent } from "@/lib/landing/types";

/** Conteúdo da página inicial — geral Almeida & Nunes Tech (não duplicar a landing de automação). */
export const homeContent: LandingContent = {
  hero: {
    badge: "Automação e IA sob medida para pequenas empresas",
    title: "",
    subtitle:
      "Criamos automações, agentes de IA e dashboards para pequenas empresas que querem reduzir retrabalho, organizar informações e simplificar processos repetitivos.",
    primaryCta: {
      label: "Avaliar meu processo gratuitamente",
      href: "#contato",
    },
    secondaryCta: {
      label: "Ver exemplos práticos",
      href: "#exemplos",
    },
    microcopy: "Diagnóstico inicial sem compromisso.",
  },

  trustBar: {
    eyebrow: "Confiança",
    title: "Comece pelo que mais trava a operação hoje.",
    description:
      "Não é preciso reformular tudo de uma vez. Muitas empresas começam com um relatório, um alerta, um follow-up ou a organização de uma planilha — e evoluem a partir daí.",
    badges: [
      "Diagnóstico inicial gratuito",
      "Sem compromisso",
      "Comece pequeno",
      "Escopo claro",
      "IA com controle humano",
    ],
    caption: "Primeiro entendemos a rotina. Depois indicamos o caminho mais simples.",
    image: "/photo-team.png",
    imageAlt:
      "Ambiente de trabalho com computadores, dados e automação para pequenas empresas",
    imageAspect: "aspect-[5/6]",
  },

  painPoints: {
    eyebrow: "O problema",
    title: "Tarefas manuais que travam a operação da sua empresa",
    subtitle:
      "Relatórios manuais, planilhas desatualizadas e processos repetitivos consomem horas da equipe e dificultam decisões com dados confiáveis.",
    pains: [
      {
        n: "01",
        title: "Relatórios feitos à mão",
        desc: "Toda semana alguém coleta dados de lugares diferentes e monta o mesmo relatório novamente.",
      },
      {
        n: "02",
        title: "Dados espalhados",
        desc: "Informações divididas entre planilhas, WhatsApp, e-mail e sistemas que não se falam.",
      },
      {
        n: "03",
        title: "Follow-ups esquecidos",
        desc: "Clientes, leads e tarefas ficam sem retorno porque tudo depende de controle manual.",
      },
    ],
    bridge: "Se isso se repete toda semana, provavelmente dá para simplificar.",
    cta: { label: "Ver soluções possíveis", href: "#solucoes" },
  },

  forWhom: {
    eyebrow: "Para quem é",
    title: "Para empresas que ainda dependem demais do manual",
    description:
      "Se a operação depende de planilhas, mensagens, conferências e controles espalhados, provavelmente existe algo que pode ser simplificado.",
    blockquote: {
      line1: "Não é sobre substituir sua equipe.",
      line2: "É sobre tirar peso das tarefas que travam a rotina.",
    },
    chips: [
      "Processos em planilhas",
      "Equipe sobrecarregada",
      "Dados espalhados",
      "Gestão sem visibilidade",
    ],
    closing:
      "Se alguma dessas situações parece familiar, as soluções abaixo mostram por onde começar.",
  },

  services: {
    eyebrow: "Soluções",
    title: "Soluções em automação de processos, dados e IA",
    subtitle:
      "Consultoria e implementação em automação de processos para pequenas empresas: integração de planilhas e sistemas, dashboards automáticos e agentes de IA quando o caso pede.",
    gridColumns: 4,
    services: [
      {
        icon: Zap,
        title: "Automações de processos",
        description:
          "Fluxos que reduzem tarefas manuais, atualizam informações, geram alertas e organizam rotinas repetitivas.",
        href: "/automacao-de-processos-para-pequenas-empresas",
        linkLabel: "Entender automação de processos",
      },
      {
        icon: Bot,
        title: "Agentes de IA",
        description:
          "Assistentes internos para consultar documentos, responder dúvidas, resumir informações e apoiar tarefas operacionais.",
        href: "/agentes-de-ia-para-empresas",
        linkLabel: "Entender agentes de IA",
      },
      {
        icon: BarChart3,
        title: "Dashboards gerenciais",
        description:
          "Painéis para acompanhar vendas, estoque, financeiro, atendimento ou operação com indicadores claros.",
      },
      {
        icon: Plug,
        title: "Integrações e relatórios",
        description:
          "Conexão entre planilhas, APIs, bancos de dados e ferramentas para gerar relatórios automáticos e dados mais confiáveis.",
        href: "/integracao-de-planilhas-e-sistemas",
        linkLabel: "Entender integração de ferramentas",
      },
    ],
  },

  beforeAfter: {
    eyebrow: "A diferença na prática",
    title: "Antes espalhado. Depois conectado.",
    subtitle:
      "Não se trata de substituir sua operação. A ideia é tirar peso das tarefas repetitivas e dar mais clareza para quem precisa decidir.",
    rows: [
      {
        before:
          "Planilhas atualizadas manualmente",
        after: "Fluxos automatizados e recorrentes",
      },
      {
        before: "Informações espalhadas em sistemas diferentes",
        after: "Dados centralizados em um único painel",
      },
      {
        before: "Relatórios demorados e propensos a erro",
        after: "Relatórios gerados automaticamente",
      },
      {
        before: "Follow-ups esquecidos",
        after: "Alertas e acompanhamentos automáticos",
      },
      {
        before: "Decisões sem visibilidade clara",
        after: "Dashboards com indicadores atualizados conforme a fonte de dados",
      },
      {
        before: "Dependência de uma pessoa específica",
        after: "Processo documentado e mais fácil de repetir",
      },
    ],
    chartEyebrow: "Cenário operacional de referência",
    chartBeforeLabel: "Antes espalhado",
    chartAfterLabel: "Depois conectado",
    chartBeforeValue: "8h / semana",
    chartAfterValue: "2h / semana",
    chartAfterBarWidthPercent: 25,
    chartBadge: "Rotina operacional simplificada",
    chartDisclaimer:
      "O ganho real depende do processo, volume de trabalho, qualidade dos dados e ferramentas envolvidas.",
  },

  examples: {
    eyebrow: "Na prática",
    title: "Exemplos de automação para pequenas empresas",
    subtitle:
      "Cenários reais em que automação, dashboards e IA reduzem trabalho manual e dão mais clareza para a equipe.",
    examples: [
      {
        title: "Relatório financeiro automático",
        before:
          "Alguém coleta dados manualmente, atualiza planilhas e monta o relatório toda semana.",
        after:
          "Um fluxo automatizado pode consolidar os dados e gerar um resumo para análise, com menos trabalho manual.",
      },
      {
        title: "Dashboard de vendas e estoque",
        before:
          "As informações ficam espalhadas em planilhas, mensagens e sistemas que não se falam.",
        after:
          "Gestores acompanham indicadores atualizados em um painel único, sem precisar perguntar.",
      },
      {
        title: "Agente para documentos internos",
        before:
          "A equipe perde tempo procurando informações em PDFs, manuais, contratos e arquivos antigos.",
        after:
          "Um agente apoia respostas com base nos documentos da empresa, com mais agilidade que a busca manual.",
      },
      {
        title: "Follow-up automático",
        before:
          "Clientes e leads ficam sem retorno porque tudo depende de alguém lembrar de entrar em contato.",
        after:
          "Alertas e mensagens automáticas reduzem o risco de acompanhamentos importantes ficarem sem retorno.",
      },
      {
        title: "Resumo diário da operação",
        before:
          "O gestor precisa perguntar para várias pessoas como foi o dia e o que está pendente.",
        after:
          "Um resumo automático mostra pendências, números e pontos de atenção no horário programado.",
      },
      {
        title: "Consolidação de planilhas",
        before:
          "Dados de vendas, estoque ou atendimento espalhados em arquivos diferentes, sem padrão.",
        after:
          "Todos os arquivos consolidados automaticamente em uma visão única e confiável.",
      },
    ],
    footer: "Esses são só exemplos. Cada empresa tem um processo diferente.",
    cta: {
      label: "Descreva seu processo e veja o que é possível →",
      href: "#contato",
    },
  },

  howWeWork: {
    eyebrow: "Como trabalhamos",
    title: "Como funciona o diagnóstico de automação",
    subtitle:
      "Um processo em 4 etapas para alinhar expectativas e escopo antes de avançar — com transparência em cada fase.",
    steps: [
      {
        number: "01",
        title: "Mapeamos o processo",
        description:
          "Entendemos como a tarefa é feita hoje, quais ferramentas são usadas e onde ocorre o retrabalho ou a perda de tempo.",
      },
      {
        number: "02",
        title: "Identificamos o que vale automatizar",
        description:
          "Nem tudo precisa de IA. Às vezes uma automação simples ou um dashboard bem estruturado resolve melhor e mais rápido.",
      },
      {
        number: "03",
        title: "Construímos uma primeira versão",
        description:
          "Criamos um fluxo funcional, validamos com dados reais e ajustamos conforme a rotina da empresa.",
      },
      {
        number: "04",
        title: "Entregamos com clareza",
        description:
          "Você recebe uma solução documentada, simples de acompanhar e alinhada ao processo da equipe. Sem caixa-preta.",
      },
    ],
  },

  safetyControl: {
    eyebrow: "Segurança e controle",
    title: "Automação com clareza, não com caixa-preta",
    description:
      "As soluções são pensadas para apoiar sua equipe, não para criar dependência de uma tecnologia que ninguém entende. Priorizamos escopo claro, validação, rastreabilidade e controle humano quando necessário.",
    chips: [
      "Escopo definido",
      "Validação em etapas",
      "Controle humano",
      "Integração com ferramentas existentes",
      "Documentação do processo",
      "Soluções sob medida",
    ],
    closing:
      "Quando uma automação envolve decisões importantes, ela deve apoiar o processo, não decidir sozinha.",
  },

  faq: {
    title: "Perguntas frequentes sobre automação e IA",
    description:
      "Respostas diretas sobre automação, dados e IA aplicada. Se faltar algo, use o formulário de contato abaixo.",
    faqs: [
      {
        question: "O que a Almeida & Nunes Tech faz?",
        answer:
          "Desenvolvemos automações, dashboards, integrações e soluções com IA aplicada para reduzir trabalho manual, organizar dados e apoiar decisões em pequenas empresas — sempre com escopo claro e foco no processo real da operação.",
      },
      {
        question: "Que tarefas manuais podem ser automatizadas?",
        answer:
          "Costumam ter potencial relatórios periódicos, planilhas e controles internos, consolidação de dados, alertas, dashboards, integrações entre ferramentas e triagem com IA. O que vale a pena depende do processo, do volume e das ferramentas que você já usa.",
      },
      {
        question: "Vocês automatizam planilhas, relatórios e Google Sheets?",
        answer:
          "Sim, quando o processo permite. Trabalhamos com Excel, Google Sheets e fluxos de relatórios manuais. Na avaliação inicial verificamos acessos, qualidade dos dados e se automação ou dashboard resolve melhor.",
      },
      {
        question: "Dá para integrar WhatsApp, e-mail e sistemas internos?",
        answer:
          "Em muitos casos, sim — desde que as ferramentas permitam integração (API, conectores ou exportações). Avaliamos o que você já usa e indicamos o caminho mais simples, sem obrigar troca de sistema.",
      },
      {
        question: "A automação serve para empresas pequenas?",
        answer:
          "Sim. Muitas vezes o melhor começo é um processo específico (um relatório, uma planilha, um fluxo de follow-up), validar o ganho e evoluir depois. Não é necessário ter equipe de TI dedicada.",
      },
      {
        question: "Como funciona o diagnóstico gratuito?",
        answer:
          "Você descreve uma tarefa manual ou um processo repetitivo. Mapeamos como funciona hoje, indicamos se há potencial de automação e qual tipo de solução faria sentido. O diagnóstico inicial é gratuito e sem compromisso; implementação e valores entram em proposta separada.",
      },
      {
        question: "A implementação é gratuita?",
        answer:
          "Não. O que pode ser gratuito é o diagnóstico ou a avaliação inicial do processo. A implementação — fluxos, dashboards, integrações ou agentes — depende de escopo, integrações e complexidade, com proposta clara antes de começar.",
      },
      {
        question: "Como a IA entra no processo?",
        answer:
          "A IA entra quando agrega valor: consulta a documentos, resumos, triagem inicial ou apoio operacional. Nem todo caso precisa de IA; muitas rotinas se resolvem com automação tradicional ou dashboards bem estruturados.",
      },
      {
        question: "Preciso trocar os sistemas que já uso?",
        answer:
          "Na maioria dos projetos, não. Priorizamos integrar planilhas, e-mail, WhatsApp e sistemas que a equipe já utiliza. Novas ferramentas só entram quando realmente simplificam o processo.",
      },
      {
        question: "Quanto tempo leva para implementar uma solução?",
        answer:
          "Depende do escopo. Automações mais simples costumam ser planejadas e entregues em cerca de 2 a 4 semanas. Projetos com dashboards ou agentes mais completos podem levar na faixa de 6 a 12 semanas. A estimativa é alinhada antes do início.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Vamos começar",
    title: "Quer entender onde sua operação pode ganhar eficiência?",
    description:
      "Envie uma descrição simples da sua rotina, processo ou necessidade. Vamos avaliar onde automação, dados ou IA podem ajudar com mais clareza.",
    sideDescription: "Diagnóstico inicial sem compromisso.",
    processPlaceholder:
      "Ex: toda semana preciso juntar dados, conferir informações ou enviar relatórios manualmente.",
    trustPoints: [
      "Entendemos sua rotina atual",
      "Identificamos gargalos e oportunidades",
      "Indicamos caminhos simples antes de soluções complexas",
      "Projetos podem começar por um escopo específico",
    ],
  },
};
