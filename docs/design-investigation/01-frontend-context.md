# 01 — Contexto do frontend

## Escopo e fonte de verdade

Investigação estática do repositório `C:\Users\eduar\redacao-sm-frontend`, complementada por execução local da landing pública em `http://127.0.0.1:5173/`. Nenhum arquivo de aplicação foi alterado.

## Stack declarada e instalada

| Área | Declarado | Instalado (`package-lock.json`) |
|---|---|---|
| Runtime | React `^19.1.1` / React DOM `^19.1.1` | React/DOM `19.3.0` |
| Linguagem | TypeScript `~5.9.3` | `5.9.3` |
| Build | Vite `^7.1.7` | `7.3.6` |
| CSS | Tailwind `^4.1.14`, `@tailwindcss/vite` `^4.1.14` | `4.3.3` / `4.3.3` |
| Rotas | React Router DOM `^7.9.3` | `7.18.4` |
| Dados remotos | TanStack React Query `^5.90.2` | `5.104.0` |
| Formulários | React Hook Form `^7.63.0`, Zod `^4.1.11` | `7.89.0`, `4.6.5` |
| Motion | GSAP `^3.15.0`, `@gsap/react` `^2.1.2`, Lenis `^1.3.26`, Motion `^14.1.0` | mesmas versões declaradas |
| UI | Radix Dialog/Slot/Tooltip, lucide-react, Sonner, CVA | Radix `1.1.23/1.3.3/1.2.16`, lucide `0.544.0`, Sonner `2.0.8`, CVA `0.7.1` |
| Gráficos | Recharts `^3.10.1` | `3.10.1` |
| Qualidade | ESLint, Prettier, Vitest, Testing Library | ESLint `9.39.5`, Prettier `3.9.9`, Vitest `3.2.7` |

## Arquitetura

- Vite serve uma SPA React com `createBrowserRouter`.
- `src/main.tsx` carrega fontes Figtree, Inter Tight e Geist Mono, depois `src/index.css`.
- `src/App.tsx` compõe `QueryClientProvider`, `AuthProvider`, `RouterProvider`, consentimento de analytics e Sonner. `VITE_MAINTENANCE_MODE=true` substitui a aplicação por `MaintenancePage`.
- Dados de API ficam em hooks TanStack Query (`src/hooks`) e o cliente está em `src/lib/api.ts`; telas não fazem `fetch` direto.
- Formulários usam React Hook Form + Zod.
- Rotas de produto usam `RequireAuth` e `AppShell`; rotas admin usam `RequireAdmin` + `AdminShell`; páginas públicas de login usam `PublicOnlyRoute`.
- A homepage é um gate: visitante vê `pages/Landing.tsx`; usuário autenticado vê o histórico dentro de `AppShell` (`src/components/landing/HomeGate.tsx`).

## Árvore relevante

```text
src/
├─ App.tsx, main.tsx, index.css, routes.tsx
├─ pages/
│  ├─ Landing.tsx, Entrar.tsx, CriarConta.tsx
│  ├─ Historico.tsx, NovaRedacao.tsx, Editor.tsx, Transcricao.tsx
│  ├─ Resultado.tsx, Temas.tsx, TemasPossiveis.tsx, Repertorio.tsx
│  ├─ Evolucao.tsx, Planos.tsx, AssinaturaSucesso.tsx
│  └─ admin/{AdminVisaoGeral,AdminUsuarios,AdminUsuarioDetalhe}.tsx
├─ components/
│  ├─ landing/              # landing desktop/mobile, dados e efeitos
│  ├─ layout/               # AppShell, Sidebar, BottomNav, sheets
│  ├─ redacao/, transcricao/, repertorio/, temas/, evolucao/, julia/
│  ├─ auth/, admin/, planos/, consent/, brand/, routing/
│  └─ ui/                   # Button, Input, Skeleton, ScoreRing, glass navbar
├─ hooks/                   # dados, auth, Lenis, media queries, plano
├─ lib/                     # API, sessão, analytics, motion, regras
├─ features/tour/           # TourProvider, overlay e steps
├─ content/legal/           # cookies, privacidade e termos
├─ types/                   # contratos API/admin
└─ assets/                  # logos, ícones, Julia e ícones de app
```

## Rotas

Públicas: `/`, `/entrar`, `/criar-conta`, `/verificar-email`, `/esqueci-senha`, `/redefinir-senha`, `/cookies`, `/privacidade`, `/termos`.

Autenticadas: `/` (histórico), `/planos`, `/assinatura/sucesso`, `/temas`, `/nova-redacao/:temaId?`, `/temas/possiveis`, `/repertorio/:codigo?`, `/evolucao`, `/conta/senha`, `/redacoes/:id`, `/temas/:temaId/escrever`, `/temas/:temaId/foto`.

Admin: `/admin`, `/admin/usuarios`, `/admin/usuarios/:id`. Fallback: `*` → `NotFound`.

Páginas são lazy-loaded em `src/routes.tsx`, com fallbacks específicos para auth, repertório e evolução.

## Estado, flags e analytics

- Sessão: `src/lib/auth.tsx` + `src/lib/session.ts`; sincroniza evento customizado, `storage`, expiração e `visibilitychange`.
- Servidor: React Query; `queryClient` central em `src/lib/queryClient.ts`.
- Estado local: hooks React, contextos `SheetStateProvider` e `TourProvider`, stores locais da landing.
- Flags de ambiente identificadas: `VITE_API_URL`, `VITE_API_PROXY_TARGET`, `VITE_GOOGLE_CLIENT_ID`, `VITE_GA_MEASUREMENT_ID`, `VITE_JULIA_HABILITADA`, `VITE_PAGAMENTO_HABILITADO`, `VITE_MAINTENANCE_MODE`.
- Analytics: Google Analytics 4 só com consentimento concedido, build de produção e hostname `kellyacademy.com.br`; eventos declarados em `src/lib/eventos.ts`: `upsell_visto`, `upsell_clicado`, `planos_visto`, `checkout_iniciado`, `assinatura_concluida`.

## Verificações

- `npm.cmd run build`: concluído com sucesso; TypeScript e Vite transformaram 3934 módulos.
- Avisos do build: `NotFound.tsx` é lazy e também importado estaticamente; chunks minificados acima de 500 kB; comentários de pure annotation em Zod.
- `npm.cmd run lint`: concluído sem erros.
- `npm.cmd test`: 100 arquivos, 582 testes; 99 arquivos/579 testes passaram. 3 falharam em `src/components/landing/Recursos.test.tsx` por queries Testing Library ambíguas (`getByRole`/`getByTestId` encontrando múltiplas instâncias). Nenhuma falha foi corrigida.
- O build não alterou arquivos rastreados (`git status` sem mudanças antes da criação desta documentação).
