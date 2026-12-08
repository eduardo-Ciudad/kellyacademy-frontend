# 04 — Investigação de Motion Design

## Bibliotecas e coexistência

- GSAP + `@gsap/react`: landing, ScrollTrigger, timelines, batches, `matchMedia` e `useGSAP`.
- Lenis: somente desktop ≥960px e `prefers-reduced-motion: no-preference`, em `src/hooks/useLenis.ts`.
- Motion (`motion/react`): BottomNav, sheets, tours e animação numérica do resultado.
- CSS: keyframes para blobs, cookie banner/panel, correction note, fade de seções, editorial, sheet, scan line e repertório panel; transitions para cards, accordions, glass e controles.
- Não foi identificado Framer Motion como pacote separado; o pacote instalado é `motion`.

## Landing compartilhada

`useLandingDepth.ts` cria `ScrollTrigger.batch` para line reveals (`start: top 86%`, once) e cards de planos (`top 88%`, once), ambos com `y` e easing `power3.out`. Também cria:

- parallax do hero e blobs entre `top top` e `bottom top`, scrub;
- transição de cobertura entre seções com escala, lift, raio, overlay e marquee;
- profundidade dos cards de repertório com `yPercent` e scrub;
- watermark do CTA e profundidade mobile do repertório.

`HeroShaderBg.tsx` usa blobs CSS com blur e animação desabilitada em desktop por CSS; o movimento principal vem de GSAP. Mobile/reduced motion remove a animação dos blobs.

## Redação — implementação completa

Arquivo: `src/components/landing/RedacaoScroll.tsx`; constantes: `src/components/landing/fx/redacaoMotion.ts`.

- Desktop: ativo em `(min-width: 960px) and (prefers-reduced-motion: no-preference)`.
- Seção pinada: trigger `redacao-desktop`, `start: top top`, `end: +=360%`, `scrub: true`, `anticipatePin: 1`.
- Stage de 1320×900, escalado por `min(1, innerHeight/900, (innerWidth-48)/1320)`, com `transformOrigin: center center`.
- Papel entra com `yPercent 35→0`, rotação `-7→-1.5`, escala `.92→1`, perspective 1600.
- Conteúdo do papel sobe `y: 0→-420`; número grande vai `-210→-282`.
- Papel sai em `y -15vh`, rotação `-3`, a partir de `0.88`.
- Cada parágrafo tem rotação `[−1.5,1.2,−0.8,0]`, `rotateX [0,4,−3,2]`, drift X `[0,18,−14,6]`, drift Y `[0,−10,8,−4]`.
- Highlights usam `backgroundSize 0%→100%` e voltam a zero no fim de cada etapa; parágrafos fora de foco têm opacidade `0.28`.
- Painéis trocam `autoAlpha`; títulos e reveals entram com `yPercent 100→0`, duração `.2`, stagger `.04` e `.06`.
- Conclusão: ícones `scale .6→1`, `autoAlpha 0→1`, score interpolado até 880; CTA entra no progresso final.
- Clique nos passos calcula alvo no trigger e usa `lenis.scrollTo(target,{duration:.8})`, com fallback `window.scrollTo({behavior:'smooth'})`.
- `document.fonts.ready` chama `ScrollTrigger.refresh()`.
- Cleanup remove resize listener, timeout, props de will-change e `mm.revert()` via useGSAP.

Mobile usa `MobileCorrecao.tsx` com tabs e animação CSS de notas; não usa o pin desktop.

## Lenis / GSAP ticker / ScrollTrigger

`useLenis` cria Lenis com `lerp: 0.12`, `anchors: true`, atualiza ScrollTrigger no evento `scroll`, chama `lenis.raf(time*1000)` no `gsap.ticker`, desativa lag smoothing durante uso e restaura `500,33` no cleanup. O estado da instância fica em `lenisInstance.ts`.

## Reduced motion

Há media queries `prefers-reduced-motion: reduce`, `motion-reduce:*`, `useReducedMotion()` do Motion e gates GSAP por media query. A redação tem `StaticVersion` visível via `motion-reduce:block`; a timeline desktop não é criada quando reduced motion está ativo.

## Problemas e hipóteses sobre sensação de travamento

### Comprovado no código

- A redação combina uma timeline scrubbada por `ScrollTrigger` com múltiplos tweens concorrentes sobre o mesmo `paper`: entrada no início, quatro rotações/drifts por etapa e saída em `0.88`.
- `updateStep` dispara micro-timelines não scrubbadas (`duration .06` + `.1`) em cada troca de etapa; elas usam `overwrite: true` no número, enquanto a timeline principal é scrubbada.
- O mesmo scroll alimenta `useLandingDepth` e a timeline da redação, além de Lenis atualizar ScrollTrigger via ticker.
- Há dois ScrollTriggers para a transição de cobertura no `useLandingDepth`, com o mesmo trigger/start/end e `refreshPriority: -1`.
- `ScrollTrigger.config({ ignoreMobileResize: true })` é global no módulo de redação.

### Observado durante a execução

- A landing carregou corretamente e a árvore de acessibilidade apresentou o conteúdo completo. As capturas headless registram o estado inicial; não foi feita gravação de scroll contínuo nem medição de frames.
- No viewport móvel de 390px, a captura mostra recorte horizontal do título do hero e do microcopy; isso é evidência visual do snapshot, mas não prova se ocorre em todos os dispositivos/escala de navegador.

### Hipóteses não verificadas

- A sensação de travamento pode vir da soma Lenis `lerp .12` + `scrub:true` + pin longo de 360%, que introduz amortecimento e atraso perceptual.
- Transformações múltiplas no `paper` podem produzir mudanças de velocidade percebidas nas fronteiras das etapas.
- `updateStep` e o fade do número podem criar pequenas interrupções quando o progresso cruza cada limiar.
- `ScrollTrigger.refresh()` após fontes/resize pode reposicionar a timeline durante carregamento ou redimensionamento.
- Custo de blur/backdrop e reflow de conteúdo não foi medido; não há evidência de layout thrashing ou loops duplicados.

Não foi implementada correção.
