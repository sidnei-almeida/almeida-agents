import {
  AlertTriangle,
  BarChart3,
  Bell,
  ClipboardList,
  FileSpreadsheet,
  Files,
  GitMerge,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Plug,
  Zap,
} from "lucide-react";
import type { LandingContent } from "@/lib/landing/types";

export const integracaoPlanilhasContent: LandingContent = {
  hero: {
    badge: "Integração de ferramentas",
    title: "Integração de planilhas e sistemas",
    titleHighlight: "sistemas",
    subtitle:
      "Conecte planilhas, e-mails, formulários, sistemas internos e APIs para reduzir retrabalho, evitar dados espalhados e acompanhar informações com mais clareza.",
    primaryCta: {
      label: "Avaliar minhas planilhas e sistemas",
      href: "#contato",
    },
    secondaryCta: {
      label: "Ver exemplos de integração",
      href: "#exemplos",
    },
    microcopy: "Diagnóstico inicial sem compromisso.",
  },

  trustBar: {
    eyebrow: "Confiança",
    title: "Conecte o que sua empresa já usa antes de trocar tudo.",
    description:
      "Pequenas empresas nem sempre precisam trocar sistemas ou começar do zero. Muitas vezes, o primeiro passo é conectar planilhas, formulários, e-mail e ferramentas que já fazem parte da rotina.",
    badges: [
      "Diagnóstico inicial",
      "Integrações viáveis",
      "Menos retrabalho",
      "Dados conectados",
      "Escopo claro",
    ],
    caption:
      "Primeiro entendemos onde os dados estão. Depois indicamos como conectar o que faz sentido.",
    image: "/integracao-planilhas-secao-confianca.png",
    imageAlt:
      "Profissional analisando integração de planilhas e sistemas para pequenas empresas",
    imageAspect: "aspect-[4/3]",
  },

  painPoints: {
    eyebrow: "O problema",
    title:
      "Seus dados ainda estão espalhados entre planilhas, e-mail e sistemas?",
    subtitle:
      "Quando informações importantes ficam em ferramentas diferentes, a equipe perde tempo copiando, conferindo e atualizando dados manualmente.",
    subtitleNote:
      "Integrar não é trocar tudo. É conectar melhor o que já existe.",
    refinedLayout: true,
    pains: [
      {
        n: "01",
        title: "Planilhas desconectadas",
        desc: "Dados importantes ficam separados em arquivos, abas ou versões diferentes.",
      },
      {
        n: "02",
        title: "Copia e cola manual",
        desc: "A equipe precisa transferir informações entre planilhas, sistemas, e-mails ou formulários.",
      },
      {
        n: "03",
        title: "Atualizações fora de sincronia",
        desc: "Gestores dependem de controles manuais para enxergar o status real da operação.",
      },
      {
        n: "04",
        title: "Números que não batem",
        desc: "Relatórios variam conforme a fonte usada, dificultando acompanhamento e decisão.",
      },
    ],
    bridge:
      "Se a mesma informação precisa ser atualizada em mais de um lugar, provavelmente existe potencial de integração.",
    bridgeHighlight: true,
    closing: "",
    cta: { label: "Ver exemplos práticos de integração", href: "#exemplos" },
  },

  forWhom: {
    eyebrow: "Para quem é",
    title: "Para pequenas empresas com ferramentas desconectadas",
    description:
      "Se a operação depende de planilhas, formulários, e-mail, WhatsApp ou sistemas internos que não conversam entre si, a integração pode reduzir retrabalho e organizar melhor os dados.",
    blockquote: {
      line1: "Planilhas, sistemas e dados conectados",
      line2:
        "O objetivo é reduzir retrabalho sem obrigar a empresa a trocar tudo de uma vez.",
    },
    chips: [
      "Excel",
      "Google Sheets",
      "Formulários",
      "E-mail",
      "APIs",
      "Sistemas internos",
    ],
    closing:
      "Integrações bem pensadas conectam dados úteis sem criar complexidade desnecessária.",
  },

  services: {
    eyebrow: "Soluções",
    title: "Soluções para conectar ferramentas e organizar dados",
    subtitle:
      "A integração certa depende das ferramentas usadas, de onde os dados estão e do que a empresa precisa acompanhar.",
    services: [
      {
        icon: FileSpreadsheet,
        title: "Integração de planilhas",
        description:
          "Conecte Excel, Google Sheets ou outras bases para evitar cópias manuais e versões desencontradas.",
      },
      {
        icon: GitMerge,
        title: "Conexão entre ferramentas",
        description:
          "Conecte formulários, e-mail, planilhas, sistemas internos e APIs em fluxos mais simples.",
      },
      {
        icon: BarChart3,
        title: "Dados para relatórios e dashboards",
        description:
          "Organize informações de diferentes fontes para alimentar relatórios recorrentes e painéis de acompanhamento.",
      },
      {
        icon: Bell,
        title: "Alertas e sincronizações",
        description:
          "Receba avisos ou atualize dados automaticamente quando uma informação muda, um prazo vence ou uma etapa avança.",
      },
    ],
  },

  whatCanBeAutomated: {
    eyebrow: "Escopo",
    title: "Exemplos do que pode ser integrado",
    subtitle:
      "A integração pode começar por um fluxo simples, conectando duas ou três ferramentas antes de evoluir para algo mais completo.",
    items: [
      {
        icon: ClipboardList,
        title: "Planilha + formulário",
        desc: "Enviar respostas de formulários diretamente para planilhas organizadas e prontas para análise.",
      },
      {
        icon: Mail,
        title: "Planilha + e-mail",
        desc: "Enviar alertas, mensagens ou relatórios a partir de dados atualizados em uma planilha.",
      },
      {
        icon: LayoutDashboard,
        title: "Sistema + dashboard",
        desc: "Levar dados de sistemas internos para painéis de acompanhamento mais claros.",
      },
      {
        icon: GitMerge,
        title: "CRM + follow-up",
        desc: "Organizar etapas comerciais, lembretes e atualização de status de leads ou propostas.",
      },
      {
        icon: MessageSquare,
        title: "WhatsApp + controle interno",
        desc: "Registrar solicitações ou informações importantes recebidas por mensagem em um fluxo mais organizado.",
      },
      {
        icon: Plug,
        title: "API + planilha",
        desc: "Buscar ou enviar dados entre ferramentas que oferecem acesso via API.",
      },
      {
        icon: Files,
        title: "Arquivos + consolidação",
        desc: "Consolidar informações de arquivos recorrentes para gerar relatórios de forma mais previsível.",
      },
      {
        icon: Bell,
        title: "Dados + alertas",
        desc: "Criar notificações quando um valor muda, um prazo se aproxima ou uma condição precisa de atenção.",
      },
    ],
  },

  examples: {
    eyebrow: "Na prática",
    title: "Exemplos de integração para pequenas empresas",
    subtitle:
      "Cenários comuns em que dados espalhados podem ser conectados para reduzir conferências, cópias manuais e retrabalho.",
    examples: [
      {
        title: "Controle comercial",
        before: "Leads atualizados manualmente em planilhas",
        after:
          "Formulários e planilhas conectados ao acompanhamento comercial",
      },
      {
        title: "Relatórios recorrentes",
        before: "Dados buscados manualmente em várias fontes",
        after: "Informações consolidadas automaticamente para análise",
      },
      {
        title: "Financeiro",
        before: "Vencimentos e cobranças acompanhados em controles separados",
        after: "Alertas e listas atualizadas com dados centralizados",
      },
      {
        title: "Operação",
        before: "Status de tarefas perguntado manualmente",
        after: "Atualizações registradas e visíveis em um fluxo único",
      },
      {
        title: "Atendimento",
        before: "Solicitações perdidas em mensagens e e-mail",
        after: "Demandas organizadas em uma base acompanhável",
      },
      {
        title: "Gestão",
        before: "Indicadores conferidos em arquivos diferentes",
        after: "Dados reunidos para relatórios e dashboards mais claros",
      },
    ],
    footer:
      "Cada empresa usa ferramentas diferentes. O diagnóstico inicial ajuda a identificar quais integrações realmente valem priorizar.",
    cta: {
      label: "Avaliar minhas integrações gratuitamente",
      href: "#contato",
    },
  },

  beforeAfter: {
    eyebrow: "Impacto",
    title: "Antes disperso. Depois consolidado.",
    subtitle:
      "Conectar planilhas e sistemas pode reduzir cópias manuais e facilitar o acompanhamento das informações importantes.",
    rows: [
      {
        before:
          "Equipe copiando dados entre planilhas, e-mail, formulários e sistemas para manter controles atualizados.",
        after:
          "Fluxo conectado, dados mais consistentes, menos retrabalho e acompanhamento mais claro das informações.",
      },
    ],
    chartEyebrow: "Cenário de consolidação de dados",
    chartBeforeLabel: "Dados conferidos em fontes separadas",
    chartAfterLabel: "Informações reunidas para acompanhamento",
    chartBeforeValue: "5 fontes",
    chartAfterValue: "1 fluxo consolidado",
    chartAfterBarWidthPercent: 20,
    chartBadge: "Dados conectados com rastreabilidade",
    chartDisclaimer:
      "O ganho real depende das ferramentas usadas, permissões disponíveis, qualidade dos dados e frequência de atualização.",
  },

  authority: {
    eyebrow: "Honestidade",
    title: "Quando ainda não vale integrar",
    description:
      "Nem toda ferramenta precisa ser conectada imediatamente. Em alguns casos, primeiro é melhor organizar dados, padronizar campos ou confirmar se a rotina acontece com frequência.",
    description2:
      "O objetivo não é conectar tudo. É integrar o que realmente reduz retrabalho e melhora a clareza da operação.",
    cards: [
      {
        icon: AlertTriangle,
        title: "Dados desorganizados",
        desc: "Quando cada fonte usa nomes, formatos ou regras diferentes, pode ser necessário padronizar antes de integrar.",
      },
      {
        icon: Plug,
        title: "Sem acesso aos dados",
        desc: "Algumas integrações dependem de APIs, permissões, exportações ou recursos disponíveis em cada sistema.",
      },
      {
        icon: Zap,
        title: "Baixo volume",
        desc: "Se a tarefa acontece poucas vezes e não consome tempo relevante, talvez uma organização simples já resolva.",
      },
    ],
  },

  howWeWork: {
    eyebrow: "Como funciona",
    title: "Como funciona o diagnóstico de integração",
    subtitle:
      "Avaliamos primeiro onde os dados estão, quais ferramentas a empresa usa e o que precisa ser automatizado ou conectado.",
    steps: [
      {
        number: "01",
        title: "Mapeamos as ferramentas",
        description:
          "Entendemos quais planilhas, sistemas, formulários, e-mail ou plataformas fazem parte da rotina.",
      },
      {
        number: "02",
        title: "Identificamos os dados importantes",
        description:
          "Avaliamos quais informações precisam ser copiadas, atualizadas, consolidadas ou acompanhadas.",
      },
      {
        number: "03",
        title: "Verificamos possibilidades de integração",
        description:
          "Analisamos se há APIs, exportações, automações, conectores ou fluxos simples que possam resolver o problema.",
      },
      {
        number: "04",
        title: "Definimos o caminho mais viável",
        description:
          "Indicamos se faz mais sentido integrar ferramentas, organizar dados, criar uma automação ou desenvolver algo sob medida.",
      },
    ],
  },

  safetyControl: {
    eyebrow: "Segurança e controle",
    title: "Dados conectados sem perder rastreabilidade",
    description:
      "Integrar ferramentas não significa perder visibilidade sobre a origem das informações. O objetivo é conectar dados com clareza, reduzir cópias manuais e manter acompanhamento sobre o que foi atualizado.",
    chips: [
      "Origem dos dados",
      "Menos cópia manual",
      "Atualizações rastreáveis",
      "Validação de informações",
      "Integração gradual",
      "Controle da operação",
    ],
    closing:
      "Quando os dados vêm de lugares diferentes, a integração precisa facilitar o acompanhamento, não criar mais confusão.",
  },

  trustDelivery: {
    eyebrow: "Resultados",
    title: "O que muda quando os dados ficam conectados",
    subtitle:
      "Integrar não é complicar a operação. É reduzir cópias manuais e deixar dados importantes mais fáceis de acompanhar.",
    chipLayout: "grid",
    chips: [
      "Menos cópia manual",
      "Menos dados duplicados",
      "Mais clareza sobre dados e status",
      "Relatórios mais consistentes",
      "Ferramentas mais conectadas",
      "Menos retrabalho operacional",
    ],
    closing:
      "Os resultados dependem das ferramentas usadas, volume de dados, permissões disponíveis e qualidade das informações.",
  },

  faq: {
    title: "Perguntas frequentes sobre integração de planilhas e sistemas",
    description:
      "Respostas diretas sobre integração, dados espalhados, ferramentas e diagnóstico para pequenas empresas.",
    layout: "landing",
    includeJsonLd: true,
    faqs: [
      {
        question: "O que é integração de planilhas e sistemas?",
        answer:
          "É conectar ferramentas usadas pela empresa para que informações circulem com menos cópia manual, menos retrabalho e mais consistência.",
      },
      {
        question: "Preciso trocar minhas planilhas ou sistemas atuais?",
        answer:
          "Nem sempre. Em muitos casos, é possível conectar ou organizar melhor ferramentas que a empresa já usa, como Excel, Google Sheets, formulários, e-mail, CRMs, ERPs ou APIs.",
      },
      {
        question: "Que tipo de ferramenta pode ser integrada?",
        answer:
          "Depende dos recursos disponíveis em cada ferramenta. Planilhas, formulários, e-mail, APIs, sistemas internos, CRMs e plataformas com exportação de dados costumam ser bons candidatos.",
      },
      {
        question: "Toda ferramenta permite integração?",
        answer:
          "Não. Algumas ferramentas possuem APIs e conectores, enquanto outras exigem exportações, automações alternativas ou organização manual parcial.",
      },
      {
        question: "O diagnóstico inicial é gratuito?",
        answer:
          "Sim. O diagnóstico inicial pode ser feito sem compromisso para entender as ferramentas usadas, os dados envolvidos e o potencial de integração.",
      },
      {
        question: "A implementação da integração é gratuita?",
        answer:
          "Não. O diagnóstico inicial pode ser gratuito, mas a implementação depende do escopo, das ferramentas envolvidas, das permissões disponíveis e da complexidade do fluxo.",
      },
      {
        question: "Integração serve para empresas pequenas?",
        answer:
          "Sim. Pequenas empresas costumam se beneficiar quando reduzem cópias manuais, controles paralelos e dados espalhados entre ferramentas do dia a dia.",
      },
      {
        question: "Como sei se vale integrar minhas ferramentas?",
        answer:
          "Se a equipe copia os mesmos dados entre lugares diferentes, confere informações manualmente ou depende de várias fontes para acompanhar a operação, pode existir potencial de integração.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Vamos começar",
    title: "Quer saber se suas ferramentas podem ser integradas?",
    description:
      "Envie uma descrição simples das planilhas, sistemas ou ferramentas que sua empresa usa hoje. Vamos avaliar se existe potencial de integração e qual caminho faz mais sentido.",
    sideDescription: "Diagnóstico inicial sem compromisso.",
    processPlaceholder:
      "Ex: uso planilhas, sistemas ou formulários separados e preciso juntar informações manualmente.",
    trustPoints: [
      "Entendemos onde os dados estão hoje",
      "Mapeamos planilhas, sistemas e ferramentas usadas",
      "Avaliamos se existe potencial de integração",
      "Projetos podem começar por uma conexão específica",
    ],
  },
};
