# Almeida & Nunes Tech — site

Landing e site institucional da **Almeida & Nunes Tech** (automação, agentes de IA sob medida, dashboards e integrações para PMEs).

O brief de marca, objetivos de conversão, SEO e stack está em **[`data.md`](./data.md)**.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Deploy pensado para Vercel (`next build`)

## Comandos

```bash
npm install          # dependências já no lockfile após clone
npm run dev          # desenvolvimento (Turbopack)
npm run build        # build de produção
npm run start        # servir produção localmente
npm run lint         # ESLint
```

## Estrutura principal

- `app/` — rotas e layout (App Router)
- `public/` — assets estáticos
- `data.md` — briefing do projeto (não é código)
