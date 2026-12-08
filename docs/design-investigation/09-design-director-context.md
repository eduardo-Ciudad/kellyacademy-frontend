# 09 — Contexto consolidado para o CiudadLab Design Director

## Identidade atual

Kelly Academy é uma SPA React/Vite de treino de redação ENEM. A identidade visual é dark-first, editorial e técnica: fundo `#0b0c12`, superfícies `#12131b`/`#1f2130`, texto `#e6e8ef`, secundário `#b4b8c8`, acento azul `#2f5bff` e cinco cores de competência: C1 `#7db8ff`, C2 `#b9a2fb`, C3 `#4fd1b5`, C4 `#f5b94a`, C5 `#f58db0`. A redação usa superfície clara `#f3f4f6/#ffffff` e marca rosa de margem `#f2c4ca`.

Tipografia: Figtree Variable para interface, Inter Tight Variable para headings e Geist Mono Variable para indicadores. Títulos são leves, compactos e com tracking negativo; corpo usa 1rem/1.6. Tokens, radii e sombras completos estão em [`02-visual-identity.md`](02-visual-identity.md) e `src/index.css`.

## Arquitetura

React 19 + TypeScript + Vite 7 + Tailwind 4. Rotas em `src/routes.tsx`; layouts em `src/components/layout`; dados remotos em React Query; forms em React Hook Form/Zod; Recharts para evolução; Radix para dialogs; Motion para interações pontuais; GSAP/ScrollTrigger/Lenis para landing. Fontes entram em `src/main.tsx`.

## Landing

Visitantes veem `HomeGate → pages/Landing.tsx`. Desktop: Nav, Hero, correção pinada, marquee de temas, repertório, ciclo, recursos, competências, planos, FAQ, CTA e footer. Mobile: header, hero, correção tabulada, ciclo, repertório, recursos, planos, competências, FAQ/CTA/footer e sticky CTA. Conteúdo integral e arquivos estão em [`03-landing-page-context.md`](03-landing-page-context.md).

## Componentes e produto

Produto autenticado usa Sidebar desktop/BottomNav mobile e cobre histórico, nova redação, editor, foto/transcrição, resultado, temas, repertório, evolução, planos e admin. Componentes base: Button, Input, Skeleton, ScoreRing, LiquidNavbar, sheets/dialogs Radix, Sonner, tours e cards de competência.

## Motion existente

GSAP compartilha `useLandingDepth` e `RedacaoScroll`; Lenis usa `lerp .12` e ticker GSAP somente desktop. Redação desktop é pinada por `+=360%`, scrub true, paper com perspective/rotate/drift, troca de painéis, highlights, score até 880 e CTA final. Mobile usa tabs e CSS/Motion mais simples. Reduced motion é tratado por media queries, gates GSAP e versão estática.

## Evidências técnicas e visuais

- Build local bem-sucedido; chunks e avisos registrados em [`08-performance-accessibility.md`](08-performance-accessibility.md).
- Screenshots reais em [`evidence/`](evidence/README.md).
- Arquivos-fonte prioritários: `src/index.css`, `src/routes.tsx`, `src/components/landing/LandingDesktop.tsx`, `LandingMobile.tsx`, `RedacaoScroll.tsx`, `fx/useLandingDepth.ts`, `fx/redacaoMotion.ts`, `hooks/useLenis.ts`, `pages/Resultado.tsx`, `components/layout/AppShell.tsx`.

## Problemas identificados

- Build alerta chunk principal acima de 500 kB.
- `NotFound.tsx` é importado de modo lazy e estático.
- Snapshot mobile de 390px mostrou recorte horizontal do hero.
- A redação concentra pin longo, scrub, Lenis e múltiplas transformações concorrentes; isso é uma possível fonte de sensação de travamento, mas não foi medido como bug.

## Restrições e informações não verificadas

Esta investigação não redesenha, não sugere paleta/tipografia, não corrige motion, não altera componentes, não acessa credenciais e não inspeciona interfaces autenticadas em execução. Disponibilidade de Julia, checkout, dados de usuário e estados de API depende de ambiente/flags. A referência Money Flow não pôde ser acessada tecnicamente; nenhum fato sobre ela foi inferido.

## Referências

Use os oito documentos anteriores para aprofundamento e consulte os caminhos originais indicados em cada seção. A única escrita nova deste trabalho está em `docs/design-investigation/` e em suas evidências.
