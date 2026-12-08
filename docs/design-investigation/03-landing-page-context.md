# 03 — Contexto da landing page

## Entrada e ordem desktop

`src/pages/Landing.tsx` escolhe `LandingDesktop` ou `LandingMobile` via `useLandingLayout`; `HomeGate` entrega a landing apenas quando não há sessão.

Desktop (`src/components/landing/LandingDesktop.tsx`):

1. `LandingNav` — logo, âncoras Repertório/Como funciona/Recursos/Competências/Planos/Dúvidas, Entrar e CTA.
2. `Hero` — promessa principal, CTA, microcopy, shader e mockup.
3. `RedacaoScroll` — correção de redação real, seção pinada e sincronizada ao scroll.
4. `TemasMarquee` — faixa de temas ENEM.
5. `RepertorioSection` — repertório por eixo/problema, stats e card de Paulo Freire.
6. `ComoFunciona` — ciclo/fluxo de diagnóstico, estudo, prática e nova avaliação.
7. `Recursos` — foto, possíveis temas, Julia e evolução.
8. `Competencias` — cinco competências ENEM em tabs/cards.
9. `Planos` — Grátis/Pro, ciclo mensal/anual e comparativo.
10. `Faq` — quatro perguntas frequentes.
11. `CtaFinal` — CTA final.
12. `LandingFooter` — marca, links legais, preferências de cookies e disclaimer.

## Mobile

`src/components/landing/mobile/LandingMobile.tsx` usa composição específica: `MobileHeader`, `MobileHero`, `MobileCorrecao`, `MobileCiclo`, `MobileRepertorio`, `MobileRecursos`, `MobilePlanos`, `MobileCompetencias`, `MobileFinal` e `MobileStickyCta`. Não é apenas uma redução do desktop: a ordem e a composição são diferentes e a correção é tabulada, não pinada.

## Conteúdo comercial extraído

- Hero: “Descubra onde sua redação perde pontos.” / “Correção competência por competência, com o trecho exato que segurou sua nota.” / “Corrigir minha redação grátis →” / “4 grátis por mês · sem cartão · entre com Google”.
- Correção: “Veja onde a nota cai. Numa redação real.”; nota demonstrativa 880; CTA “Ver onde a minha perde pontos →”; “4 correções grátis por mês · sem cartão”.
- Ciclo: “Um ciclo que aprende com você.” / “Cada redação mostra onde treinar a próxima.”; Diagnóstico, Estudo, Prática, Nova avaliação.
- Repertório: “Repertório que você sabe usar. Não só decorar.”; 113 repertórios, 13 eixos, 56 problemas sociais; exemplo Paulo Freire.
- Recursos: “Além da correção. Escreveu à mão? Não precisa digitar.”; foto, Julia e possíveis temas.
- Planos: “Comece de graça. Evolua quando quiser.”; Grátis R$ 0; Pro R$ 30/mês ou R$ 21/mês no anual; “Assinar Pro”, “Começar grátis”.
- Competências: “Como a nota é calculada.” / “As 5 competências do ENEM, até 200 pontos cada. A Kelly corrige pela mesma matriz.”
- FAQ: “A correção substitui um professor?”, “Como a nota é calculada?”, “Posso enviar uma redação escrita à mão?”, “Quantas correções posso fazer?”.
- Final: “Sua próxima redação pode ser a melhor.” / “Descubra em minutos o que separa você da nota que quer.”

## Dados e comportamento

Conteúdo reside em `src/components/landing/data/`: `redacaoScroll.ts`, `ciclo.ts`, `competenciasLanding.ts`, `demoCorrecao.ts`, `faqs.ts`, `landingProof.ts`, `planos.ts`, `recursosDesktop.ts`, `recursosMobile.ts`, `repertorioDestaque.ts`, `temasEnem.ts`, `heroMobile.ts`.

CTAs usam `LandingCtaLink` e `trackLandingCtaClick`; planos usam `usePlanoActions`; CTA contextual considera origem e layout. O banner de cookies aparece por padrão quando não há consentimento e oculta o sticky CTA mobile.

## Eventos e condições

Eventos de produto documentados em `src/lib/eventos.ts` e hooks de assinatura. Analytics só carrega com consentimento, produção e domínio de produção. Julia e pagamento dependem de flags; no snapshot local a landing exibiu o plano Pro e conteúdo Julia, mas a disponibilidade final depende de ambiente.

## Responsabilidades dos arquivos principais

`Landing.tsx`: seleção de layout. `LandingDesktop.tsx`/`LandingMobile.tsx`: composição e ordem. `Hero.tsx`/`MobileHero.tsx`: entrada. `RedacaoScroll.tsx` e `MobileCorrecao.tsx`: correção demonstrativa. `useLandingDepth.ts`: ScrollTrigger compartilhado. `LandingNav`, `LandingFooter`, `MobileHeader`, `MobileStickyCta`: chrome e conversão. `data/*`: conteúdo factual da landing. `fx/*`: shader, reveal, marquee, depth, motion e helpers.

## Evidência de execução

Capturas locais em [`evidence/`](evidence/README.md) mostram viewports 1920×1080, 1440×900, 1280×800, 390×844, 375×812 e 360×800. A execução pública não usa autenticação; o banner de cookies ficou visível nas capturas.
