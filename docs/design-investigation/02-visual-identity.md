# 02 — Identidade visual

## Tokens CSS

Fonte principal: `src/index.css`, dentro de `@theme`. A interface é dark-first; não há implementação de light mode global. Existe uma superfície clara específica da redação/anotação.

### Cores semânticas

| Token | Hex original | Uso observado |
|---|---:|---|
| `bg` | `#0b0c12` | fundo global |
| `surface` | `#12131b` | cards, sheets, navbar |
| `surface-2` | `#1f2130` | superfície elevada/bordas |
| `control` | `#2c2f42` | controles e bordas |
| `border-subtle` | `#1f2130` | borda padrão |
| `border-hover` | `#3e5a85` | hover de cards |
| `text` | `#e6e8ef` | texto primário |
| `text-2` | `#b4b8c8` | texto secundário |
| `text-3` | `#8b8fa3` | texto terciário |
| `text-body` | `#cfd2dd` | corpo |
| `accent` | `#2f5bff` | CTA, seleção, links principais |
| `accent-hover` | `#2549e6` | hover de CTA |
| `accent-text` | `#7f9bff` | links/ícones em fundo escuro |
| `accent-text-hover` | `#a3b6ff` | hover e destaque |
| `accent-tint` | `#1a1f3d` | tint azul |
| `accent-subtle` | `#1b2638` | superfície azul suave |
| `accent-subtle-border` | `#2b4a7a` | borda azul suave |
| `accent-subtle-text` | `#b9c7dd` | texto azul suave |
| `accent-outline` | `#3d6bb3` | outline |
| `accent-outline-text` | `#cfe1ff` | texto outline |
| `nav-active` | `#1d2240` | item ativo de navegação |
| `success` | `#5dd39e` | sucesso |
| `success-bg` | `#1e3b2c` | fundo de sucesso |
| `danger` | `#f3727f` | erro/perda |
| `danger-bg` | `#3e2226` | fundo de erro |
| `warning` | `#f5b94a` | alerta |
| `warning-bg` | `#2e2a1f` | fundo de alerta |
| `c1` | `#7db8ff` | competência 1 |
| `c2` | `#b9a2fb` | competência 2 |
| `c3` | `#4fd1b5` | competência 3 |
| `c4` | `#f5b94a` | competência 4 |
| `c5` | `#f58db0` | competência 5 |
| `possivel` | `#a9b8ff` | temas possíveis |

### Superfície clara da redação

`paper-bg #f3f4f6`, `paper #ffffff`, `paper-ink #1c1e21`, `paper-body #3a3d42`, `paper-muted #9a9ea6`, `paper-muted-strong #6b6f76`, `paper-soft #5b5f66`, `paper-line #e1e3e7`, `paper-margin #f2c4ca`, `paper-accent #1f5fbf`.

### Julia, transparências e gradientes

Julia: `julia-de #e3e6ff`, `julia-ate #5468ff`, `julia-text #e8eaf3`, `julia-ink #0b0d16`.

Glass: `--glass-tint rgb(18 19 27 / 0.55)`, strong `rgb(18 19 27 / 0.86)`, blur `22px`, saturate `1.5`, rim com branco a 10%/6%, shadow preta a 30%. Há suporte a `prefers-reduced-transparency` e fallback sem `backdrop-filter`.

Landing hardcoded: hero usa `#04051a`, blobs `#1410c0`, `#4a1aa8`, `#10434d`; recursos, mobile e algumas telas usam cores hex inline em classes Tailwind. A redação usa também os valores RGB de `competenciaStyles` em `src/components/landing/data/redacaoScroll.ts`.

## Tipografia

- Figtree Variable (`@fontsource-variable/figtree`): `--font-sans`; corpo, navegação, labels e controles.
- Inter Tight Variable (`@fontsource-variable/inter-tight`): `--font-display`; `h1`, `h2`, títulos de landing e números expressivos.
- Geist Mono Variable (`@fontsource-variable/geist-mono`): `--font-mono`; metadados, indicadores, números de seção e microcopy.
- Fallbacks: `ui-sans-serif/system-ui/sans-serif`, `ui-monospace/monospace`.
- Carregamento: imports em `src/main.tsx`; os pesos são variáveis.
- Escalas: `display clamp(2.75rem, 1.9rem + 3.6vw, 4.5rem)`, `h2 clamp(2.125rem, 1.6rem + 2.2vw, 3.25rem)`, `h3 1.375rem`, `h3-lg clamp(1.625rem, 1.3rem + 1.2vw, 2.125rem)`, lead clamp 1.0625–1.25rem, body 1rem, small .875rem, eyebrow .75rem.
- Títulos display/h2: line-height `1.02`/`1.06`, letter-spacing `-0.035em`, peso 300. Body line-height `1.6`; small `1.5`; eyebrow letter-spacing `.14em`.

## Geometria, layout e assets

- Breakpoint customizado `desk: 60rem` (960px); navegação do produto usa `lg` (1024px) em alguns pontos.
- Radii: card `20px`, panel `28px`, inner `14px`, input `12px`, pill `999px`.
- Shadows: soft `0 1px 2px rgb(0 0 0 / .2)`, raised `0 4px 12px -2px rgb(0 0 0 / .22)`.
- Landing section: `padding-block: 6rem`, a partir de 640px `10rem`.
- Produto desktop: sidebar fixa de `248px`, conteúdo max `1200px`, margens e padding em `AppShell`; mobile: BottomNav com safe area.
- `body` tem `min-width: 320px`, `env(safe-area-inset-left/right)` e scrollbar thin.

Assets relevantes: `src/assets/brand/kelly-marca.svg`, `kelly-marca-fundo-escuro.svg`, `kelly-marca-mono-branca.svg`; `src/assets/kelly-logo-escuro.svg`, `kelly-icon.svg`; variantes em `src/assets/kelly-academy-svg/kelly-academy-svg/`; `src/assets/julia-avatar.webp`; `src/assets/julia-kellyacademy.png`; ícones públicos em `public/`.

## Inconsistências/hardcodes observados

Há uso legítimo de hardcodes específicos de composição (hero, landing mobile, papel da redação) além dos tokens. Exemplos: `#04051a`, `#1410c0`, `#4a1aa8`, `#10434d`, `#eef0f2`, `#1d8a72`, `#b8436b`, `#fbfaf6`. Não foi feita normalização nem proposta de alteração.
