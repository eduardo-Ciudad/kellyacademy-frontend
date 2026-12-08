# 07 — Investigação de responsividade

## Breakpoints e composição

- Breakpoint de landing: `desk` em 960px; motion desktop e Lenis usam o mesmo limiar.
- Componentes de produto também usam `lg` em 1024px para Sidebar/BottomNav e `min-[641px]` para painel de repertório.
- `body` declara `min-width: 320px`; landing mobile ajusta padding para abaixo de 360px.
- Safe areas aparecem em body, BottomNav, MobileStickyCta, cookie banner e sheets.

## Diferenças estruturais

Desktop tem navegação horizontal, landing com pin de correção, repertório em composição mais larga, planos lado a lado e footer completo. Mobile usa header fixo de 56px, CTA sticky de 64px, seção de correção tabulada, cards empilhados, sheets e conteúdo específico.

## Evidências capturadas

Arquivos em `evidence/`: seis screenshots reais do servidor local nos tamanhos 1920×1080, 1440×900, 1280×800, 390×844, 375×812 e 360×800.

Observações do snapshot:

- Desktop 1440×900: header/nav e CTA estão presentes; shader ocupa toda a área hero; banner de cookies aparece no canto inferior esquerdo; o conteúdo hero animado não estava completamente visível no frame headless inicial.
- Mobile 390×844: header compacto, hero com card de redação e CTA full-width; banner de cookies ocupa a base; o título e microcopy apresentam recorte horizontal no frame capturado.
- O recorte é evidência do frame, não diagnóstico definitivo: pode depender do estágio de animação, viewport efetivo do Chrome ou overflow/clipping intencional.

## Estratégias observadas

- Tipografia mobile usa tamanhos explícitos de 30–36px para headings e 15–16px para corpo.
- Touch targets usam frequentemente `min-h-11`, `min-h-12` ou `52px`.
- Navegação mobile usa `LiquidNavbar`; CTA central fica elevado sobre a barra.
- `overflow-x-clip` é aplicado na landing; várias seções usam `overflow-hidden`.
- Conteúdo de desktop e mobile não é sempre o mesmo: desktop tem `ComoFunciona`, `Recursos` e `TemasMarquee` próprios; mobile substitui por `MobileCiclo`, `MobileRecursos` etc.
- Motion mobile é reduzido: não há Lenis/pin da redação; há reveals, scan line, sheet e depth mobile.

## Problemas identificados

1. Recorte horizontal visível no screenshot de 390px no hero.
2. Cookie banner reduz a área útil e oculta o sticky CTA mobile por regra explícita.
3. Existem vários breakpoints próximos (360, 641, 960, 1024) e tokens hardcoded em componentes mobile.

Nenhuma proposta de redesign ou correção foi feita.
