# Almeida & Nunes Tech — Website Development Brief

## Project Overview

Build the official landing page for **Almeida & Nunes Tech**, a premium business automation and AI agents studio.

The website should present the company clearly and quickly: the visitor must understand what Almeida & Nunes Tech does within the first few seconds.

The company offers:

- Custom AI agents
- Business process automation
- Dashboards and data solutions
- Workflow integrations
- Practical AI solutions for small and medium-sized businesses

The goal of the website is conversion: get potential clients to click the main CTA and request a diagnostic/consultation.

---

## Brand Positioning

**Almeida & Nunes Tech** helps businesses automate repetitive tasks, organize operational data, and create custom AI agents that work with their real processes.

The brand should feel:

- Premium
- Minimalist
- Modern
- Trustworthy
- Practical
- Business-oriented
- Not overly futuristic
- Not gamer/cyberpunk
- Not generic SaaS white/blue

The visual direction should be:

> Dark, elegant, minimal, B2B premium.

Think: executive dark interface, subtle gold/champagne accents, clean cards, strong typography, and clear calls to action.

---

## Core Message

Main idea:

> Automate repetitive tasks with custom AI agents.

Alternative supporting idea:

> We create AI agents, automations, dashboards, and data workflows that help businesses reduce manual work and operate better.

The website must avoid vague AI hype. Focus on practical outcomes:

- Save time
- Reduce manual work
- Organize data
- Improve decision-making
- Automate reports
- Connect tools
- Make processes clearer

---

## Tech Stack

Use the following stack:

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Vercel-ready deployment
- Framer Motion for subtle animations
- Lucide React for icons

The project was created with `create-next-app`.

Use clean component-based architecture.

---

## Design Direction

### General Style

Use a dark premium design with good contrast and plenty of whitespace.

Recommended palette:

```css
--background: #080B0F;
--surface: #111827;
--surface-soft: #151A23;
--border: rgba(255, 255, 255, 0.08);
--text-main: #F5F5F0;
--text-muted: #A1A1AA;
--accent: #D6A84F;
--accent-soft: #F3D58A;
--off-white: #F7F5EF;
--dark-text: #111827;
```

---

## Nota sobre o estado do repositório

Atualmente o repositório contém apenas este brief (`data.md`), `README.md` e `.gitattributes` — **não há código do site** (pastas `app/`, componentes ou config Next.js). As melhorias abaixo são **requisitos e recomendações** para quando o projeto for inicializado conforme o stack descrito neste próprio arquivo, priorizadas para **conversão de leads (diagnóstico/consulta)** e **SEO sustentável** (técnico + conteúdo).

---

## Estratégia de conversão (CRO)

### Objetivo primário mensurável

- Defina um único CTA macro (ex.: *“Pedir diagnóstico gratuito”* / *“Agendar chamada de 15 min”*) e **métricas**: taxa de clique no hero, taxa de conclusão do formulário, tempo até primeiro contato, origem por canal.

### Hierarquia de CTAs

- **Primário**: um botão destacado repetido estrategicamente (hero, após bloco de valor, antes do rodapé), sempre com texto orientado ao **resultado** (não “Entre em contato” genérico).
- **Secundário**: opções de baixo atrito (ex.: ver casos, ver serviços) sem competir visualmente com o primário.

### Redução de fricção

- Formulário curto no primeiro passo (nome, email, empresa, “qual processo quer melhorar?” em uma linha). Campos extras em passo 2 ou na reunião.
- Explicar **o que acontece depois** do envio (tempo de resposta, próximo passo) — reduz ansiedade e abandono.
- Oferecer **alternativa** ao formulário: link para agenda (Cal.com, Calendly, etc.) ou WhatsApp comercial, se fizer sentido para o público-alvo brasileiro.

### Prova e credibilidade (essencial em B2B premium)

- Logos de clientes (com permissão), depoimentos com **cargo + empresa**, números concretos quando possível (ex.: “X horas/semana recuperadas”).
- Mini “cases” ou bullets de **antes/depois do processo** (sem jargon de IA).
- **Sobre a equipe** ou fundador(a): foto, experiência relevante — humaniza e aumenta confiança mais que slogans sobre IA.

### Objeções frequentes — antecipe no próprio site

- “Isso vai substituir minha equipe?” → foco em **liberar tempo** e reduzir erro operacional.
- “Quanto tempo leva?” → faixas realistas ou “primeira entrega em X semanas quando escopo X”.
- “Quanto custa?” → mesmo sem preço fixo, **orientar faixa**, modelo (projeto vs retainer) ou “a partir de” para qualificar leads e evitar curiosos desalinhados.

### Seção “Como trabalhamos” / processo em etapas

- Bloco com 3–4 passos claros (ex.: diagnóstico → proposta → implementação → acompanhamento) reduz **incerteza** e aumenta a taxa de clique no CTA ao deixar explícito o que esperar antes do primeiro contato.

### Conversão após o envio do formulário

- Email ou tela de **confirmação imediata** (“Recebemos — retornamos em X horas”).
- SLA interno de resposta alinhado com vendas; quando for cumprível de forma consistente, esse prazo vira **microcopy** junto ao CTA (aumenta confiança).

### Landing vs site institucional

- Considere **páginas de destino** por serviço (automações, dashboards, agentes, integrações) para anúncios e SEO de cauda média — cada uma com CTA próprio e copy específico.

---

## Copy e primeira impressão (“above the fold”)

- Headline deve combinar **categoria compreensível** + **benefício tangible** em segundos (evitar apenas “agents” sem contexto para quem não é técnico).
- Subheadline: **para quem** (PMEs, operações, comercial…) + **transformação**.
- Opcional: barra discreta “Atendemos X / Y vertical” se ajudar a qualificar sem poluir.

---

## SEO técnico (Next.js App Router)

### Metadados e compartilhamento

- `metadata`/`generateMetadata`: `title` únicos por página, `description` com proposta de valor e CTA implícito, `openGraph` e `twitter` (imagem OG 1200×630 alinhada à marca).
- URL canônica (`alternates.canonical`) em páginas que possam ter duplicatas.
- `robots.txt` e `sitemap.xml` gerados (ex.: `app/sitemap.ts`, `app/robots.ts` no Next).

### Internacionalização e mercado

- Se o foco for **Brasil**: `lang="pt-BR"`, conteúdo principal em português; `hreflang` só se houver versões reais em outros idiomas.
- Hospedagem e domínio com **HTTPS** (padrão na Vercel).

### Conteúdo indexável

- Texto real em HTML (não depender só de imagens ou animações para a mensagem principal).
- Estrutura de headings lógica: um `h1` por página, `h2`/`h3` para seções.

### Imagens e mídia

- `next/image` com tamanhos e formatos modernos; `alt` descritivo (acessibilidade + contexto para busca).
- Evitar LCP lento: hero com imagem otimizada ou tipografia forte sem asset pesado.

---

## SEO de conteúdo e intenção de busca

### Palavras-chave e página

Planejar páginas alinhadas a intenções, por exemplo:

- Marca (`Almeida & Nunes Tech`)
- Serviços: automação para PMEs, integração ferramentas, dashboards empresariais, agentes de IA sob medida *(ajustar à linguagem real do cliente brasileiro)*
- Informacional (blog/guides): apenas se houver **cadência real** (“como automatizar planilhas e aprovações”, “ERP + CRM integrados”) — páginas esquecidas prejudicam percepção e crawl budget.

### FAQ na própria home ou página dedicada

- Perguntas e respostas curtas aumentam conversão **e** permitem marcação **FAQ** nos resultados quando aplicável.

### Títulos e descrições

- Evitar títulos idênticos em todas as páginas; incluir diferencial (“automação e agentes sob medida para PMEs”).

### Ligação entre páginas (interno)

- Linkar da home para cada página de **serviço** com texto âncora descritivo (ex.: “automação de workflows”, não só “saiba mais”).
- Breadcrumbs em páginas internas ajudam orientação **e** rastros de links internos para o Google — útil em `/servicos/...`.
- Ao publicar um blog opcional, vincule posts a **páginas-pilares** de serviço (fortalece tópico e conversão).

### Ferramentas e propriedades

- Registrar o domínio no **Google Search Console** e no **Bing Webmaster Tools** para inspeção de indexação e erros.

---


## Dados estruturados (Schema.org)

Implementar JSON-LD adequado ao negócio, por exemplo:

- `Organization` (nome, URL, logo, redes se relevante)
- `LocalBusiness` ou `ProfessionalService` se atuarem regionalmente ou com escritório físico — melhora eligibility em painéis locais/Google Business Profile em conjunto.
- `WebSite` + `potentialAction SearchAction` se houver busca interna (opcional)
- `FAQPage` onde houver FAQ
- `Service` nos serviços principais

Validar no [Rich Results Test](https://search.google.com/test/rich-results) antes do go-live.

---

## Autoridade e confiança em buscas (E-E-A-T)

Útil mesmo em nichos B2B: o Google associa páginas a **experiência, especialidade, autoridade e confiança**.

- `/sobre` com trajetória concreta, não só slogan; projetos marcantes e stack que dominam quando fizer sentido.
- Cases com **nome do cliente/autorização** e resultados específicos vencem textos vagos sobre “inteligência artificial”.
- Citações, parcerias, ou aparições (podcast, artigo técnico) podem aparecer nesta página com links — reforço de autoridade.
- Se usar blog, autor com mini-bio ao fim do post aumenta ligamento humano‑conteúdo.

---

## Performance e experiência (impacta SEO e conversão)

- Métricas: **LCP, INP, CLS** dentro de thresholds aceitáveis; mobile-first — grande parte dos form fills vem do celular.
- Fontes: subset/limit weights; preferir menos variantes tipográficas.
- Scripts de terceiros (analytics, chat, pixels): carregar de forma **consentida** e enxuta — cada script a mais pesa LCP e privacidade.

---

## Analytics, atribuição e experimentação

- Eventos claros: `cta_click`, `form_start`, `form_submit`, `schedule_click`.
- UTMs consistentes em campanhas; integração CRM ou planilha para não perder lead.
- Após estável no ar: testes A/B pontuais (texto do CTA, ordem das seções) — sempre com uma hipótese por vez.

---

## Acessibilidade, LGPD e confiança digital

- Contraste compatível com a paleta dark premium (accent dourado sobre fundo escuro pode falhar WCAG — validar contrast ratios).
- Foco visível, labels em inputs, navegação por teclado.
- Política de privacidade e aviso nos formulários (base legal, uso dos dados).
- Cookies/tracking apenas com fluxo de consentimento se usar pixels não essenciais.
- Páginas **Termos de uso** ou **Prestação de serviços** são recomendadas em B2B com contratos e escopo sob medida — aumenta transparência e reduz atrito jurídico em negociação.

---

## Arquitetura de informação sugerida

| Rota sugerida        | Função principal                          |
|----------------------|--------------------------------------------|
| `/`                  | Conversão principal + overview de serviços |
| `/servicos/...`      | SEO + qualificação por linha de oferta      |
| `/casos` ou `/portfolio` | Prova social                    |
| `/sobre`             | Credibilidade da equipe                    |
| `/contato`           | Form alternativo longo ou reforço do CTA   |
| `/privacidade`       | Base legal LGPD / uso de dados                     |
| `/termos` *(opcional)* | Transparência comercial / condições gerais   |
| `/blog` *(opcional)* | Tráfego orgânico de médio/longo prazo      |

Blog só se houver recurso para manter qualidade — prefira menos posts excelentes que muitos genéricos.

---

## Microdetalhes que elevam conversão sem “efeito gimmick”

- Microcopy no botão de envio (“Enviar pedido — respondemos em até 24h”).
- Badge de segurança ("Conexão segura") apenas se factual.
- Opcional: prova contextual no hero (“+X projetos”, “YG em integrações”).
- Footer com email, cidade (se físico), e link para redes profissionais.

---

## Checklist pré-lançamento (conversão + SEO)

- [ ] Um `h1` claro e único por página
- [ ] Title + meta description únicos
- [ ] OG image e favicon apple-touch
- [ ] Sitemap e robots configurados
- [ ] Canonicals corretos
- [ ] JSON-LD validado
- [ ] Core Web Vitals OK no mobile (Field + Lab)
- [ ] Form funcional + notificação interna/email
- [ ] Teste de formulário sem JS (progressive enhancement onde possível)
- [ ] 404 amigável com link para CTA/home
- [ ] Lighthouse / acessibilidade básico corrigido
- [ ] Redirect www ↔ apex e HTTPS
- [ ] Propriedade verificada no Search Console (e Bing se desejado)
- [ ] Metas de conversão ou eventos-chave configurados no analytics (ex.: envio de lead)

Este documento complementa as seções originais (brand, stack, paleta): use-as em conjunto no desenvolvimento; **não substituem** a definição visual e de produto já descritas acima.
