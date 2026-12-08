# Kelly Academy — V6.0 Mobile: estado atual

Investigação somente de leitura da landing mobile atual. A versão desktop V5.6 continua fora do escopo de alteração.

## 1. Arquitetura atual

### Entrada e seleção de layout

- `src/pages/Landing.tsx` seleciona entre `LandingMobile` e `LandingDesktop` por meio de `useLandingLayout`.
- `useLandingLayout` delega a `useIsMobileLanding`, que usa `matchMedia('(max-width: 959px)')`. O corte é inclusivo até 959 px; 960 px já é desktop.
- A seleção é responsiva em runtime via `useSyncExternalStore`; uma mudança de largura pode trocar a árvore inteira, e não apenas CSS.
- A árvore mobile é lazy-loaded. Enquanto o chunk carrega, o fallback é apenas um bloco escuro de altura mínima de viewport.

### Ordem real renderizada

`LandingMobile` renderiza, nesta ordem:

1. `MobileHeader` — header fixo de 56 px.
2. `<main>` com `padding-bottom: calc(64px + env(safe-area-inset-bottom))`.
3. `MobileHero` (`#topo`).
4. `MobileCorrecao` (`#correcao`).
5. `MobileCiclo` (`#ciclo`).
6. `MobileRepertorio` (`#repertorio`).
7. `MobileRecursos` (`#recursos`).
8. `MobilePlanos` (`#planos`).
9. `MobileCompetencias` (`#competencias`).
10. `MobileFinal`, que contém `#faq`, `#comecar` e o footer.
11. `MobileStickyCta`, fora do `main`, fixo no rodapé.

Não há menu de seções mobile equivalente ao `LandingNav` desktop. O único controle de navegação persistente no header é o logo para `#topo` e o link `Entrar`.

### Dependências de montagem

- A landing mobile não usa `useLenis`, `ScrollTrigger` nem a composição `LandingDesktop`.
- `MobileReveal` usa `useRevealOnEnter`, um `IntersectionObserver` único por bloco, com threshold de 15%; depois do primeiro ingresso o reveal não é revertido.
- `MobileHeader` observa `#topo` com `IntersectionObserver` e troca o fundo quando a borda inferior do hero chega a 56 px.
- `MobileStickyCta` combina `useIsMobileLanding` com `useContextualCta`; a visibilidade depende de interseção do CTA do hero, CTAs equivalentes e zonas de CTA.
- `CookieBanner` também usa `useIsMobileLanding`, publica `--consent-h` e mantém lock de overlay enquanto visível.

## 2. Inventário de componentes

| Componente | Responsabilidade | Estado/interação | Dados/contratos |
|---|---|---|---|
| `MobileHeader` | Marca, retorno ao topo e entrada | Sólido após passar o hero | `KellyLogo`, `/entrar`, IntersectionObserver |
| `MobileHero` | Promessa principal e primeiro CTA | Nenhum estado local | `heroMobile`, `HeroShaderBg`, `LandingCtaLink` |
| `MobileCorrecao` | Demonstração de diagnóstico por trecho | Tabs de partes, apontamento alternável, teclado Home/End/←/→ | `demoCorrecao`, `LandingCtaLink` |
| `MobileCiclo` | Explica o ciclo de aprendizagem | Lista estática | `CICLO_STEPS` |
| `MobileRepertorio` | Exibe uma ficha e filtragem por eixo | Bottom sheet Radix, seleção de eixo | `FICHAS`, `EIXOS`, `LANDING_PROOF_STATS` |
| `MobileRecursos` | Transcrição por foto e recursos Pro | Nenhuma interação funcional no bloco | `RECURSOS_MOBILE`, `JuliaAvatar`, ícones |
| `MobilePlanos` | Preços, benefícios e conversão | Mensal/anual, comparativo expansível | `planos`, `linhasComparativo`, `usePlanoActions` |
| `MobileCompetencias` | Explica as cinco competências | Tabs roving com teclado | `competencias`, `competenciasLanding` |
| `MobileFinal` | FAQ, CTA final e legal | Um FAQ aberto por vez; preferências de cookies | `FAQS`, `openCookiePreferences` |
| `MobileStickyCta` | CTA persistente contextual | Aparece depois do CTA inicial | `useContextualCta`, `LandingCtaLink` |

## 3. Mapa das seções

| Ordem | Headline e descrição | Conteúdo demonstrativo | CTA/interação | Geometria e densidade |
|---|---|---|---|---|
| Hero | “Descubra onde sua redação perde pontos.” Subtítulo sobre correção por competência e trecho exato | `HeroShaderBg`; em 360 px ou mais, papel inclinado e nota C3; oculto abaixo de 360 px | CTA branco de 52 px; microcopy “4 grátis… entre com Google” | `min-height: 100svh`, padding lateral 20/24 px, topo 80/112 px; uma mensagem, CTA e demo competem no primeiro viewport |
| Correção | “Veja onde a nota cai. Numa redação real.” | Trechos de redação, marcas, apontamento, nota estimada e maiores perdas | Tabs 4 partes; troca do apontamento; CTA azul de 52 px | Margem negativa de 28 px sobre o hero, raio superior 28 px, 88 px no topo e 72 px no fundo; alta densidade textual e cromática |
| Ciclo | “Um ciclo que aprende com você.” | Quatro passos numerados e descritos | Nenhum controle | `py-24`; 4 itens em uma coluna, tipografia 40/19/15 px; densidade média |
| Repertório | “Repertório que você sabe usar. Não só decorar.” | Uma ficha de Paulo Freire por padrão; ideia central e “Lembre na prova” quando disponível | Link para conta; filtro por eixo em bottom sheet | `py-24`; ficha com padding 22–24 px; 13 eixos no sheet, mas só uma ficha é exibida |
| Recursos | “Além da correção. Escreveu à mão? Não precisa digitar.” | Papel + transcrição; scan line contínuo; 1 destaque e 2 itens Pro | Nenhum CTA local | `py-24`; demo de 300 px e depois lista; disputa visual entre papel, transcrição, destaque e itens Pro |
| Planos | “Comece de graça. Evolua quando quiser.” | Card Pro, bloco Grátis e tabela comparativa opcional | Mensal/anual; Assinar Pro; Começar grátis; abre comparativo | `py-24`; card Pro com lista longa, seguido de Grátis e tabela 3 colunas; pico de densidade comercial |
| Competências | “Como a nota é calculada.” | Exemplo de apontamento para a competência ativa | 5 tabs em grid; roving keyboard | `py-24`; botões 5 colunas e painel; em 320 px a largura útil é estreita para os códigos, embora `min-h-12` preserve toque |
| FAQ | “Dúvidas frequentes” | 4 perguntas e respostas | Accordion, um item por vez | `py-24`; linhas de 60 px; respostas limitadas a `max-h-60` |
| CTA final | “Sua próxima redação pode ser a melhor.” | Gradientes radiais | CTA branco de 52 px | `py-88`; texto 36 px; bloco curto e centrado |
| Footer | Marca, legal, preferências e disclaimer | Sem demonstração | Links legais e abre preferências | `py-6`; links com mínimo de 44 px |

## 4. Inventário de conteúdo

### Hierarquia tipográfica

- Headings móveis usam `font-display`, peso leve e tracking negativo; a escala predominante é 30–36 px, com hero em 34 px abaixo de 360 px e 42 px a partir de 360 px.
- Corpo principal usa 15–16 px, line-height entre 1.45 e 1.6.
- Labels e metadados usam mono em 11–13 px.
- CTAs têm 14–16 px e alturas mínimas de 44–52 px.
- A regra estrutural é consistente, mas quase todas as seções usam o mesmo `py-24`, o que produz ritmo vertical uniforme independentemente da densidade do conteúdo.

### Redundâncias observadas no código

- A promessa “4 correções grátis por mês / sem cartão” aparece no hero, na correção, nos planos, no CTA final e no CTA sticky.
- “Corrigir minha redação grátis” aparece no hero e no CTA final; a correção também tem “Ver onde a minha perde pontos”; o sticky repete “Corrigir grátis”.
- O conceito de correção por competências é explicado no hero, na correção, em competências e novamente no FAQ.
- A transcrição de foto aparece como demonstração em Recursos, como limite de plano e como resposta do FAQ.
- Repertório é apresentado na seção própria, como benefício do plano e como item resumido do Grátis.

### Elementos que disputam atenção

- No hero: headline grande, shader, CTA e demonstração de papel/notificação.
- Em Recursos: papel inclinado com scan line, painel de transcrição, headline, destaque textual e dois itens Pro.
- Em Planos: seletor de ciclo, card Pro visualmente dominante, lista de benefícios, CTA, bloco Grátis e comparativo expansível.
- Durante a rolagem: header fixo, CTA sticky contextual e, se ainda não decidido, banner de cookies fixo.

## 5. Motion Design

### Motion específico mobile

- `MobileReveal` aplica `mobile-editorial-in` por 400 ms quando o bloco entra em 15% de interseção; antes disso fica com `opacity-0`.
- `MobileCorrecao` aplica `correction-note-in` por 350 ms quando o card de apontamento muda.
- O painel do filtro de repertório usa `sheet-in` por 300 ms, de baixo para cima.
- O FAQ anima `max-height` e `opacity` por 300 ms.
- Recursos mantém `scan-line` em loop infinito de 3 s.
- Hero usa blobs decorativos de `HeroShaderBg`; o CSS desativa a animação dos blobs abaixo de 60 rem, portanto no mobile eles são estáticos.

### Motion compartilhado ou desktop que não deveria afetar a landing mobile

- `useLenis` só registra Lenis/ScrollTrigger em `(min-width: 960px) and (prefers-reduced-motion: no-preference)`; não há smooth scroll desktop herdado no mobile.
- `BorderBeam` e `TextShimmer` retornam versões sem animação no mobile; `Marquee` retorna conteúdo estático e flexível.
- O `Reveal` compartilhado também usa `useIsMobileLanding`, mas os componentes da árvore mobile usam `MobileReveal` diretamente.
- O CSS global ainda contém keyframes e regras de landing desktop. O risco prático é compartilhamento nominal de animações (`scan-line`, `mobile-section-fade`) e não execução de ScrollTrigger na árvore mobile.

### Reduced motion

- `MobileReveal`, correção, FAQ, CTA e sheet têm variantes `motion-reduce` explícitas.
- `scan-line` usa `motion-safe`, portanto é removida com reduced motion.
- O CSS global desliga o movimento dos blobs para reduced motion e para larguras até 60 rem.
- Não foi possível observar o resultado no navegador mobile; a conclusão é derivada do código.

### Possíveis conflitos com toque

- O scan line contínuo é decorativo, mas adiciona movimento persistente em uma seção que também contém conteúdo de leitura.
- A mudança de tab da correção transforma o painel e remonta o card de apontamento; em uma troca rápida por toque, a animação de entrada do card pode competir com a leitura do novo estado.
- A revelação por IntersectionObserver ocorre durante rolagem e pode coincidir com o aparecimento/desaparecimento do CTA sticky.
- O lock de overlay do bottom sheet e do banner evita rolagem subjacente, mas não houve validação de gesto de fechamento no navegador.

## 6. Navegação e conversão

### Header e elementos fixos

- `MobileHeader`: `position: fixed`, topo 0, `z-index: 40`, altura 56 px, padding lateral 16 px. Fica transparente sobre o hero e escuro após o hero.
- `MobileStickyCta`: `position: fixed`, inferior 0, `z-index: 30`, altura declarada 64 px, `padding-bottom: env(safe-area-inset-bottom)`, borda superior e fundo com 96% de opacidade.
- O `main` reserva `64px + safe-area-inset-bottom` no final para o sticky CTA, mas não reserva altura adicional quando o CTA está oculto; o espaço final é permanente.
- `CookieBanner`: fixo, left/right 12 px, bottom `12px + safe-area-inset-bottom`, `z-index: 50`. Quando visível, CSS global oculta `.mobile-sticky-cta` — mas o componente atual não usa essa classe; a ocultação efetiva vem da lógica de `useContextualCta`/overlay, não dessa regra CSS.
- O banner publica `--consent-h`; o hero usa esse valor no padding inferior. A sobreposição do banner é tratada apenas no hero, não nas demais seções.

### CTAs, cadastro e login Google

- CTAs primários mobile apontam para `/criar-conta` via `LandingCtaLink` e mantêm posição e layout em `cta_click`.
- Posições mobile presentes: `hero`, `secao_correcao`, `sticky_mobile`, `planos_gratis`, `planos_pro` e `cta_final`.
- O hero apenas comunica “entre com Google”; o botão Google real fica nas telas `/criar-conta` e `/entrar`, renderizado se `VITE_GOOGLE_CLIENT_ID` existir e se o carregamento da Identity Services API funcionar.
- O callback Google envia a credencial para `/auth/google`, faz login local e preserva a rota de destino; a landing não implementa uma segunda autenticação.

### Planos e flags

- `VITE_PAGAMENTO_HABILITADO` controla a ação Pro.
- Desabilitado: o CTA Pro vira estado não acionável “Assinatura disponível em breve”.
- Habilitado e anônimo: `/criar-conta?plano=pro&origem=landing`.
- Habilitado e autenticado: `/planos`.
- O plano Grátis aponta para `/criar-conta`; o ciclo mensal/anual apenas altera preço e texto localmente.

### Analytics

- `LandingCtaLink` registra `cta_click` somente com consentimento analítico concedido e `gtag` disponível.
- Planos também registram `upsell_clicado` quando Pro é acionado.
- Google Analytics só é carregado em produção, no hostname `kellyacademy.com.br`, com consentimento concedido e measurement ID configurado.
- Sem consentimento, os CTAs continuam funcionais; o analytics não bloqueia navegação.

## 7. Problemas identificados

Classificação abaixo separa problemas confirmados por leitura do código de riscos ainda não confirmados visualmente.

| Severidade | Evidência | Problema atual |
|---|---|---|
| P0 | Não observado | Nenhum bloqueio crítico de conversão, autenticação ou navegação foi confirmado nesta investigação. |
| P1 | Código confirmado; impacto visual não observado | Três camadas podem disputar a borda inferior: sticky CTA de 64 px, banner de cookies fixo e safe area. O `main` reserva espaço para o sticky mesmo quando ele está invisível e o banner só publica compensação no hero. Risco de perda de conteúdo/área de toque em alturas reduzidas. |
| P1 | Hipótese de código | A tabela comparativa de planos usa três colunas fixas (`1.5fr 0.7fr 0.7fr`) e textos longos sem estratégia de overflow; em 320 px a coluna de recurso fica muito estreita. Precisa de confirmação visual nas larguras pedidas. |
| P1 | Hipótese de código | A seção de correção combina tabs de 4 partes, texto de 15 px, card de apontamento com grid `96px 1fr` e CTA de largura total; em 320 px há risco de quebra vertical excessiva, sobretudo nos rótulos “Desenv. 1/2” e nos campos “Como melhorar”. |
| P2 | Código confirmado | O CTA sticky aparece por heurística de interseção e pode entrar/sair enquanto o usuário toca/rola entre hero, correção e zonas de CTA. Não há debounce ou reserva dinâmica de altura além do padding fixo do `main`. |
| P2 | Código confirmado | Recursos visuais e claims se repetem em hero, correção, recursos, planos e CTA final; a conversão é reforçada várias vezes, mas a densidade reduz a distinção entre diagnóstico, aprendizagem e assinatura. |
| P2 | Código confirmado | `MobileCiclo` é uma lista estática, enquanto o conceito desktop V5.6 tem tabs e detalhe contextual. Isso não é falha funcional, mas é uma diferença de interação e de profundidade informativa entre as experiências. |
| P2 | Código confirmado | `MobileRepertorio` filtra por eixo, porém mostra apenas a primeira ficha encontrada para cada eixo e não expõe `comoUsar`, `evite`, `exemplo` ou detalhes em uma segunda interação. O contrato de conteúdo é mais raso que a base disponível. |
| P2 | Hipótese de código | A combinação de `max-h-60` no FAQ com respostas livres pode cortar conteúdo se uma resposta futura exceder 15 rem; hoje o dataset atual parece curto, mas o limite é rígido. |
| P3 | Código confirmado | A regra `html[data-cookie-banner-visible='true'] .mobile-sticky-cta` existe, mas `MobileStickyCta` não atribui essa classe; há uma dependência residual/contrato CSS não utilizado. |
| P3 | Código confirmado | A largura de mobile é definida por breakpoint de layout em 959 px, enquanto várias regras visuais usam 360 px e 60 rem. Há três escalas de breakpoint diferentes para a mesma experiência, aumentando a superfície de comportamento não testado. |

Não foram classificadas como problemas as escolhas de conteúdo ou arquitetura que parecem deliberadas, como esconder a demo do hero abaixo de 360 px, usar uma ficha inicial no repertório ou deixar o ciclo sem tabs. Elas são diferenças investigáveis, não bugs confirmados.

## 8. Evidências visuais disponíveis

### Evidência observada no navegador

- Chrome estava aberto em `https://kellyacademy.com.br/` em viewport desktop. A observação confirmou a direção desktop publicada: header com navegação completa, hero editorial, seção de correção, repertório, ciclo, recursos, competências, planos, FAQ, CTA final e footer.
- A captura desktop mostrou o header fixo/translúcido e o hero com shader; isso é evidência da produção desktop, não da experiência mobile.
- A árvore de acessibilidade observada no desktop confirmou que a publicação contém links para cadastro, login, planos, preferências de cookies e CTAs rastreáveis.

### Evidência não disponível

- O host de acesso de navegador integrado reportou indisponibilidade; não foi possível controlar uma aba DOM nem configurar emulação mobile.
- Não há observação visual confiável em 320×568, 360×800, 375×812, 390×844 ou 430×932 nesta investigação.
- Portanto, overflow horizontal, cortes reais, alturas efetivas, sobreposição do sticky, comportamento do cookie banner e áreas de toque nessas dimensões permanecem sem confirmação visual.

### Evidência derivada do código

- As alturas e offsets documentados nas seções 3 e 6 são classes Tailwind/estilos explícitos.
- Os riscos P1/P2 que aparecem como “hipótese” exigem captura real em viewport, não devem ser tratados como regressões confirmadas.

## 9. Dependências compartilhadas

- `useLandingLayout`/`useIsMobileLanding`: contrato central que decide a árvore e também altera o comportamento de consentimento e efeitos.
- Dados: `planos.ts`, `demoCorrecao.ts`, `competenciasLanding.ts`, `ciclo.ts`, `recursosMobile.ts`, `repertorioDestaque.ts`, `landingProof.ts` e `faqs.ts`.
- CTAs: `LandingCtaLink`, `landingCta.ts`, `useContextualCta` e `usePlanoActions`.
- Autenticação: `AuthLayout`, `BotaoGoogle`, `useLoginGoogle`, `auth`, `authDestination` e as rotas `/entrar`/`/criar-conta`.
- Consentimento: `AnalyticsConsent`, `CookieBanner`, `overlayStore`, `consent.ts` e `analytics.ts`.
- FX: `HeroShaderBg`, `useRevealOnEnter`, `Reveal`, `Marquee`, `BorderBeam`, `TextShimmer`, `motion.ts` e keyframes de `index.css`.
- Compartilhamento com desktop é principalmente de dados, contratos e efeitos; os componentes de composição são distintos. A landing mobile não empilha `LandingDesktop` nem reutiliza `LandingNav`, `Hero`, `ComoFunciona`, `RepertorioSection`, `Recursos`, `Competencias` ou `Planos`.

## 10. Limitações da investigação

- Não houve implementação, alteração de código, CSS, testes, backend, API, autenticação, configuração, commit, push ou deploy.
- O build foi tentado, mas o ambiente bloqueou o carregamento do `vite.config.ts`/diretório pai com “Acesso negado”; isso é uma limitação do ambiente, não evidência de falha funcional da landing.
- A validação visual ficou restrita à página desktop publicada já aberta no Chrome. Não houve emulação de viewport mobile nem medição de pixels em runtime.
- Não foi feita medição de performance, rede, memória, FPS, CLS ou comportamento em dispositivos físicos.
- Não foram testados VoiceOver/TalkBack, teclado virtual, orientação, zoom, Dynamic Type, notch real ou gestos de swipe.
- Conteúdo textual foi lido do código e de árvores de acessibilidade; problemas de renderização de caracteres vistos em algumas saídas de terminal não foram classificados, pois podem ser artefatos de encoding da ferramenta.
- O protótipo `docs/design-investigation/kelly-academy-v5.html` foi usado apenas como referência estrutural/visual. Ele tem uma arquitetura monolítica HTML/CSS/JS com header/menu mobile próprio, enquanto o produto atual separa `LandingMobile` e `LandingDesktop`; não é uma fonte de comportamento de produção.

### Síntese investigativa

A experiência mobile atual é uma landing paralela, com composição editorial própria, controles de toque e contratos de conversão preservados. Os maiores pontos de investigação pendentes são físicos — viewport estreita/baixa, camadas fixas e compressão da tabela/correção — e não a ausência de funcionalidades básicas. A direção V5.6 que mais se transfere conceitualmente é a hierarquia editorial, o tratamento de papel/anotação, a paleta escura com acento azul, o ciclo adaptativo e a narrativa “diagnóstico → treino → próxima redação”; a arquitetura mobile já traduz esses conceitos em blocos mais lineares e compactos, em vez de empilhar a implementação desktop.
