# Kelly Academy — Auditoria do estado atual (V5.4 / implementação aproximada V5.3)

Data da auditoria: 2026-12-08  
Escopo: investigação estática do working tree, histórico Git, protótipo V5, documentos de investigação e evidências visuais já existentes. Nenhuma correção foi implementada.

## A. Estado atual

### Git

- Branch atual: `main`, `HEAD` em `18ab04a` (`Update src/hooks/lenisInstance.ts`), `main...origin/main [ahead 115]`.
- Working tree: alterações unstaged em 13 arquivos; não há alterações staged.
- Não rastreados: `docs/design-investigation/`, `docs/videos/`, `src/components/landing/ProductStorytelling.tsx` e seu teste. O relatório atual é adicionado dentro do diretório já não rastreado.
- Não foram executados reset, stash, checkout, revert, commit, push ou deploy.
- Alterações unstaged mais extensas: `src/index.css` (+498 linhas), `Recursos.tsx` (reestruturação), `Competencias.tsx`, `RepertorioSection.tsx`, `ComoFunciona.tsx` e `useLandingDepth.ts`.
- Histórico distinguível: a camada V5 aparece nos commits `1a91ea9`/`d1902eb`/`cd243b9`/`444874c`/`aad810a`, todos entre 2026-12-05 e 2026-12-07. O histórico anterior inclui a implementação do ciclo (`0c26da4`), repertório mobile (`31a7a90`), correção do repertório mobile (`210de1c`) e a correção pinada da redação (`86468ba`). Os nomes dos commits não permitem atribuir com segurança rótulos V3/V5.1/V5.2/V5.3 individualmente.

### Stack e arquitetura

- React 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, GSAP 3 + `@gsap/react`, ScrollTrigger, Lenis 1.3 e `motion/react`.
- `src/pages/Landing.tsx` escolhe lazy-loaded `LandingDesktop` ou `LandingMobile` por `useLandingLayout`/`useIsMobileLanding`.
- Breakpoint estrutural da landing: 960px (`--breakpoint-desk: 60rem`). Lenis e os ScrollTriggers desktop usam o mesmo limite. Há também breakpoints locais em 900px, 641px e 1024px em outras áreas.
- Desktop é uma composição própria; mobile não é apenas uma redução do desktop.
- Estratégia de estilos: utilities Tailwind no JSX, tokens em `@theme`, CSS customizado em `@layer components` e utilities customizadas em `@layer utilities`.
- Estratégia de motion: GSAP/ScrollTrigger para depth, parallax, pin e escultura; `motion/react` para reveals, tabs e cenas demonstrativas; CSS keyframes para progresso e pequenas transições.
- Flags/configurações observadas: `VITE_JULIA_HABILITADA`, `VITE_PAGAMENTO_HABILITADO` e `VITE_MAINTENANCE_MODE` são relevantes no produto; os componentes da landing inspecionados não montam um feature flag local para Repertório ou Ciclo.

### Seções desktop e mobile

Desktop, em `LandingDesktop.tsx:22-42`: `LandingNav → Hero → ProductStorytelling → TemasMarquee → RepertorioSection → ComoFunciona → Recursos → Competencias → Planos → Faq → CtaFinal → LandingFooter`.

Mobile, em `mobile/LandingMobile.tsx:15-27`: `MobileHeader → MobileHero → MobileCorrecao → MobileCiclo → MobileRepertorio → MobileRecursos → MobilePlanos → MobileCompetencias → MobileFinal → MobileStickyCta`.

### Servidor local e evidências

- O arquivo aprovado existe em `docs/design-investigation/kelly-academy-v5.html` e foi lido, incluindo CSS, markup e JavaScript.
- Existe uma gravação em `docs/videos/`; `ffprobe` não está disponível, portanto o vídeo foi apenas inventariado e não usado como comprovação técnica.
- Há screenshots históricos em `docs/design-investigation/evidence/` para 1920×1080, 1440×900, 1280×800 e mobile. Eles são frames iniciais e não contêm o estado das seções prioritárias após scroll.
- Há um processo `node` ativo, mas a confirmação de command line/porta falhou por permissão do Windows. O conector de navegador informou que o browser host está indisponível. Assim, não foi possível confirmar que o processo é deste workspace, nem obter estilos computados atuais nos quatro viewports pedidos.

## B. Mapa das seções

| Seção | Componente/estrutura atual | Estilos e motion | Estado aparente/evidência |
|---|---|---|---|
| Hero | `Hero` dentro de `LandingDesktop`; mobile usa `MobileHero` | shader, reveals e depth compartilhado | Protegida/aprovada; screenshots históricas mostram hero e cookie banner, não estado final de scroll. |
| ProductStorytelling | Novo `ProductStorytelling.tsx`, com copy, rail e dispositivo 3D | GSAP timeline desktop, pin e scrub; mobile/reduced motion sem pin | Parâmetros aprovados presentes no código; arquivo é não rastreado no HEAD. |
| Temas ENEM | `TemasMarquee`; cards mobile e marquee desktop | `Marquee`, `Reveal`, cobertura compartilhada | Classe `.v5-themes` adicionada; sem regressão factual comprovada nesta auditoria. |
| Repertório | `RepertorioSection → RepertorioDesktop → RepertorioExplorer → FichaPanel`; mobile usa `MobileRepertorio` | Motion tabs/autoplay, `AnimatePresence`, GSAP entrance do archive stage | Regressão estrutural comprovada: explorer foi colocado na coluna 1.12fr e mantém min-height 620px. Diverge do protótipo em composição e proporção. |
| Ciclo de aprendizado | `ComoFunciona`: `ol` de quatro steps + `cycle-stage` com quatro cenas (`DiagnosisStage`, `StudyStage`, `PracticeStage`, `EvaluationStage`) | autoplay por CSS `step-progress` de 5s, pausa por hover/botão, IntersectionObserver, `motion/react` | Regressão CSS comprovada: regra tenta esconder `.cycle-stage` desktop, mas utility Tailwind `flex` tem precedência de layer e mantém o painel visível. |
| Recursos | `RecursosDesktop`: feature principal + `resource-index`; reduced motion monta todas as quatro cenas | tabs manuais; sem troca automática por ScrollTrigger/Lenis; cenas internas usam timeout/RAF | A troca automática foi removida do componente atual. Há três falhas de testes documentadas em `Recursos.test.tsx`, por queries ambíguas; não constituem prova visual de layout. |
| Competências | heading, `Sculpture` com cinco layers e tabs/painel | GSAP controla `--p` no wrapper da escultura; `motion/react` troca o painel | Classe V5 aplicada. JSX confirma que GSAP escreve somente `--p` na escultura; não há tween GSAP direto nas layers. |
| Planos | header com selector mensal/anual, dois `PlanoCard`, comparativo | `useLandingDepth` entra nos cards; Motion troca preço Pro | Classe V5 aplicada; a estrutura atual continua funcional por leitura estática. |
| FAQ | heading + `RevealGroup` de itens controlados por estado | altura/opacidade com `motion/react`, primeiro item aberto | Classe V5 aplicada; `v5-faq` reorganiza apenas o container externo. |
| CTA final/Footer | `CtaFinal` com `BrandWatermark`; `LandingFooter` com quatro colunas desktop | Reveal, LineReveal e watermark com ScrollTrigger; footer sem motion próprio | Classes V5 aplicadas; sem regressão confirmada além da dependência do depth compartilhado. |

### Hero e ProductStorytelling protegidos

`ProductStorytelling.tsx:16-19` mantém exatamente:

- `STORY_APPROVED_END = 0.51`;
- `STORY_TIMELINE_END = 1.38`;
- `STORY_PIN_END = '+=379%'`;
- marcos `[0, 0.17, 0.36, 0.53, 0.79, 1.15]`.

O trigger em `ProductStorytelling.tsx:178-190` usa `start: 'top top'`, `end: STORY_PIN_END`, `pin: true`, `scrub: 0.45`, `anticipatePin: 1`, `invalidateOnRefresh: true`. A timeline termina efetivamente no ponto 1.38 por causa do último tween em `1.28` com duração `.1`; a distância física de scroll é `379%` do trigger. As seis cenas são `entrada`, `captura`, `transcricao`, `analise`, `diagnostico` e `aprendizado`.

Dependências compartilhadas: `getLenis()` para navegação pelos steps, `useLenis`/ticker GSAP, `ScrollTrigger`, `useLandingDepth` no mesmo root desktop e as fontes/tokens de `index.css`. Não foi alterado o conteúdo dessas duas seções nesta investigação.

## C. Registro de problemas

| ID | Seção | Problema/evidência | Arquivo e linha | Diagnóstico | Impacto | Severidade | Dependências |
|---|---|---|---|---|---|---|---|
| REP-01 | Repertório | O layout aprovado usava um split amplo (`.95fr/.1.05fr`, gap 80px); o atual usa `.88fr/1.12fr`, gap 4.875rem, e coloca o explorer inteiro na coluna direita. | `RepertorioSection.tsx:70-114`; `index.css:178-184`; protótipo HTML/CSS, regras `.split`/`.rep-layout` | Confirmada | Explorer e conteúdo principal ficam comprimidos; composição fica visualmente alta e desequilibrada. | P1 | Largura do wrapper, grid interno do explorer, min-height e pseudo-fichas. |
| REP-02 | Repertório | `FichaPanel` e a coluna direita têm `desk:min-h-[620px]`; `.v5-archive-stage` adiciona padding superior/inferior e pseudo-fichas com altura fixa de 260px. | `RepertorioSection.tsx:270-307`; `index.css:187-233` | Confirmada como causa geométrica da altura mínima; a percepção exata depende do viewport | A altura do explorer não acompanha o conteúdo textual e cria espaço vertical desproporcional. | P1 | `AnimatePresence`, `FichaPanel`, `overflow-hidden`, pseudo-elements. |
| REP-03 | Repertório | O grid interno é `.82fr/1.18fr` dentro de uma coluna já reduzida; no explorer, esquerda inclui busca + lista, direita inclui ficha completa. | `RepertorioSection.tsx:181-184` | Confirmada | A 1024px a coluna esquerda do explorer fica aproximadamente na ordem de 200px e a direita na ordem de 300px antes de padding/gap; títulos e textos têm pouco espaço. | P1 | Wrapper de 1160px, gap externo, padding, `min-w-0`, truncation parcial. |
| REP-04 | Repertório | As fichas de fundo são apenas `::before/::after` com `content`, não componentes/cards integrados ao explorer. | `index.css:193-209` | Confirmada; divergência visual em relação ao protótipo | A sobreposição é decorativa e desacoplada da altura/estado real da ficha ativa. | P2 | `isolation`, z-index e transform 3D. |
| CYC-01 | Ciclo | `.v5-cycle .cycle-stage { display: none; }` deveria ocultar o painel antigo no desktop, mas o JSX mantém `className` com utility `flex`. | `ComoFunciona.tsx:150-158`; `index.css:235-246` | Causa confirmada | O painel demonstrativo antigo permanece montado e visível na condição desktop capturada. | P1 | Cascade layers Tailwind, `display:flex`, `@layer components` vs `@layer utilities`. |
| CYC-02 | Ciclo | O `ol` vira quatro colunas `repeat(4,minmax(0,1fr))`; cada `li` recebe botão com padding horizontal pequeno e descrição ativa de 16px/1.6. | `ComoFunciona.tsx:69-134`; `index.css:239-246` | Causa confirmada para a compressão; “uma palavra por linha” exata não foi medida no browser atual | Em 1024px/1280px, cada etapa fica estreita; a descrição e títulos quebram mais que no protótipo. | P1 | Largura do container, grid externo, `minmax(0,1fr)`, conteúdo ativo. |
| CYC-03 | Ciclo | A composição antiga era um grid em duas colunas (`steps` + painel de 420–520px); a versão atual removeu essa estrutura e não criou um novo `display:grid` para `.cycle-content`. | `git diff` de `ComoFunciona.tsx`; `index.css:236-246` | Confirmada | O painel, quando vence a ocultação, cai como bloco após os steps; quando a utility vence, fica visível sob as quatro colunas. | P1 | `cycle-content`, `cycle-steps`, `cycle-stage`, media query de 960px. |
| CSS-01 | Global/V5 | `@layer components` declara padding/visibilidade para V5; `.landing-section` e utilities Tailwind estão em layer posterior. | `index.css:164-246`, `857-875` | Confirmada como risco/efeito de cascade | Algumas propriedades de utility podem vencer regras V5, como ocorre com `flex` vs `display:none`; padding vertical também pode ser determinado por `padding-block:10rem` de `.landing-section`. | P1 | Ordem de layers, specificity e shorthand/longhand de padding. |
| CSS-02 | Competências | `v5-competencias .comp-panel-wrap > div { display:none; }` não é um seletor semanticamente robusto: o `BorderBeam` atual renderiza `span` e o painel `motion.article`, não um `div` filho direto. | `Competencias.tsx:110-121`; `BorderBeam.tsx`; `index.css:325-328` | Confirmada como regra sem alvo correspondente no JSX atual | A regra é inefetiva/órfã, embora não seja a causa do problema prioritário. | P2 | Estrutura de `BorderBeam`, AnimatePresence e seletor por tag. |
| MOT-01 | Compartilhado | `useLandingDepth` usa `ScrollTrigger.batch` para line reveals com `once:false` e `onEnterBack`, e inicializa elementos já visíveis com `yPercent:0`. | `useLandingDepth.ts:29-67` | Alteração confirmada; efeito de “título desaparecido” mitigado no caso de entrada profunda/âncora | Reduz o risco de headings permanecerem em `yPercent:100`; reentrada passa a reanimar. Não há evidência de que essa alteração cause a altura do Repertório ou as quebras do Ciclo. | P2 | `LineReveal`, `ScrollTrigger.refresh`, Lenis. |
| MOT-02 | Recursos | O componente atual não contém autoplay por ScrollTrigger nem reposicionamento de recursos via Lenis; a troca é por tab click. | `Recursos.tsx:24-140` | Remoção confirmada | Não é causa do painel antigo do Ciclo. Timers/RAF continuam apenas dentro das cenas Julia/evolução quando a cena ativa anima. | P2 | `useReducedMotion`, `setTimeout` de Julia, RAF do gráfico. |
| TEST-01 | Recursos | Os documentos existentes registram 3 testes falhando por queries ambíguas após a composição reduced-motion/desktop; o arquivo de teste está modificado. | `Recursos.test.tsx`; `docs/design-investigation/08-performance-accessibility.md` | Confirmada no contexto disponível; não reexecutada para preservar foco e evitar alteração de artefatos | Sinal de contrato de teste desatualizado, não prova de regressão visual. | P2 | Múltiplas cenas/CTAs e `getByRole`/`getByTestId`. |

Não foi encontrado problema P0 nesta inspeção. Nenhum problema foi classificado como P0 porque não há evidência de bloqueio total de carregamento ou interação.

## D. Diagnóstico prioritário

### 1. Por que o Repertório está desproporcional

O explorer está dentro de uma composição editorial de duas colunas (`rep-layout`) e ocupa toda a coluna direita, mas preserva a altura mínima de 620px em dois níveis: a coluna direita (`RepertorioSection.tsx:270`) e o `FichaPanel` (`:307`). O stage ainda acrescenta `padding-top:3.875rem`, padding inferior e sombra. Além disso, a seção recebe `landing-section`; em telas a partir de 640px, a utility posterior declara `padding-block:10rem` (`index.css:871-875`), que pode prevalecer sobre o padding vertical declarado em `.editorial-rep` por causa da ordem de cascade layers. Portanto, a altura percebida combina: espaço vertical de seção + altura mínima do painel + padding do stage + conteúdo animado.

O protótipo usa uma janela visual com conteúdo próprio (`.window`, `.windowbody`, busca, chips e uma referência) e back cards integrados ao archive stage. A implementação atual usa um explorer funcional mais rico, com lista de fichas e `FichaPanel` textual, mas mantém um stage decorativo que não participa do fluxo do conteúdo. Isso explica a divergência de proporção sem pressupor um bug de animação.

### 2. Por que as colunas internas ficam comprimidas

Há duas compressões encadeadas:

1. O wrapper máximo é `1160px`, com gap externo de `78px` e proporção `.88fr/1.12fr`; o explorer começa com cerca de 52% do espaço útil.
2. Dentro do explorer, esse espaço já reduzido é dividido em `.82fr/1.18fr`, reservando menos de metade para busca e lista. Os controles têm padding de 16–24px, gap, ícone e textos; a ficha direita tem padding de 20–34px e muitos blocos textuais.

Em 1024px a área útil do wrapper é aproximadamente 976px antes dos paddings laterais; depois do gap externo, a coluna do explorer fica na ordem de 530px e sua coluna esquerda na ordem de 215px. Esses números são estimativas geométricas derivadas das regras, não medições computadas do browser. A causa estrutural, porém, é comprovada pelo JSX/CSS.

### 3. Por que o Ciclo possui quebras excessivas

O código antigo tinha `mt-14 grid ... min-[900px]:grid-cols-[minmax(0,1fr)_minmax(420px,520px)]`, portanto reservava uma coluna flexível para steps e uma coluna explícita para o painel. A alteração atual substituiu esse grid por `.cycle-content`, mas não definiu `display:grid` nem colunas para ele. Em paralelo, o CSS V5 transforma o `ol` em quatro colunas iguais. Assim, cada etapa recebe aproximadamente um quarto do container, e a descrição ativa fica dentro do botão de uma coluna estreita.

O protótipo aprovado usa quatro botões com descrição curta (`.cyclebutton p`), alinhados em um `cycleline`, e um detalhe separado. A implementação atual mantém descrições mais longas do dataset `ciclo.ts`, com 16px e line-height 1.6, além do título e número dentro do mesmo botão. Isso torna a quebra mais agressiva. A ocorrência exata de uma palavra por linha em cada viewport depende do width efetivo e não foi capturada nesta sessão.

### 4. Por que o painel demonstrativo antigo ainda aparece

O JSX ainda monta o painel em `ComoFunciona.tsx:150-158`, com `className` contendo `flex`. A tentativa anterior de ocultação está em `@layer components` como `.v5-cycle .cycle-stage { display:none; }`. Tailwind gera `.flex` em uma layer de utilities posterior. A precedência de cascade layer vem antes da comparação de specificity; portanto a utility posterior pode aplicar `display:flex` e vencer a regra de componente. O seletor não está ausente: o conflito é entre a regra V5 e a utility presente no próprio JSX. Em mobile, a regra de media query explicitamente define `.cycle-stage { display:flex; }`, então o painel é esperado.

### 5. Conflitos entre Tailwind e CSS personalizado

O conflito comprovado é `display:none` versus `flex` no Ciclo. Há também um risco confirmado de padding: `.editorial-rep` usa shorthand em components e `.landing-section` usa `padding-block` em utilities posteriores. Regras duplicadas dentro do bloco V5 existem: `.v5-cycle ol` e `.v5-cycle ol > li` são declaradas duas vezes consecutivamente (`239`/`245` e `240`/`246`); o efeito final é equivalente para as propriedades repetidas, mas evidencia acumulação.

Há seletores frágeis: `[class*='border-surface-2']` no archive stage depende de uma substring de classe; `.comp-panel-wrap > div` depende de uma tag que não corresponde ao JSX atual; `.rep-layout > .border-surface-2` não encontra nenhum filho direto atual. Foram encontrados estilos V5 sem uso direto ou sem alvo correspondente, mas não se deve inferir que todos sejam inofensivos sem CSS computado.

### 6. As animações compartilhadas interferem no layout?

Não há evidência suficiente de que GSAP esteja causando as quebras ou a altura do Repertório/Ciclo. O GSAP do Repertório só anima `y`, `rotateX` e `opacity` do `.v5-archive-stage` (`RepertorioSection.tsx:53-68`); não altera width, height, grid ou display. O `useLandingDepth` anima transforms/opacity, e as transformações não participam do cálculo normal de layout.

Há riscos de interação perceptual: Lenis atualiza ScrollTrigger a cada tick (`useLenis.ts:18-37`); `useLandingDepth` cria vários triggers scrubbados; ProductStorytelling cria o trigger pinado longo; LineReveal usa `yPercent` e reentra com `once:false`. Esses mecanismos podem alterar a posição visual durante refresh/entrada profunda, mas não explicam, por si só, as colunas comprimidas nem o painel `display:flex`. A mudança `yPercent` dependente do viewport é uma mitigação plausível para títulos invisíveis; o código confirma a intenção, mas não há execução atual para comprovar o resultado em todos os anchors/refreshes.

## E. Contexto para retomada

### Aprovado e preservar

- Hero original e ProductStorytelling.
- ProductStorytelling com `0.51`, `1.38`, `+=379%`, marcos `0/0.17/0.36/0.53/0.79/1.15`, pin e scrub registrados acima.
- Ordem desktop/mobile e separação de composição mobile.
- Dados e interações existentes de tabs, autoplay do Repertório, pausa do Ciclo, CTAs, acessibilidade e reduced motion.

### Quebrado ou divergente

- Repertório desktop: stage alto, explorer comprimido e fichas pseudo-elemento pouco integradas.
- Ciclo desktop: painel antigo continua visível; steps ocupam quatro colunas estreitas e a composição antiga de duas colunas foi removida sem substituição equivalente.
- CSS V5 acumulado contém duplicações, seletores frágeis e pelo menos um conflito comprovado de layer.

### Arquivos prioritários

- Repertório: `src/components/landing/RepertorioSection.tsx`, `src/components/landing/data/repertorioDestaque.ts`, `src/index.css:178-233`, `src/components/landing/mobile/MobileRepertorio.tsx`.
- Ciclo: `src/components/landing/ComoFunciona.tsx`, `src/components/landing/data/ciclo.ts`, `src/index.css:235-246`, `src/components/landing/mobile/MobileCiclo.tsx`.
- Compartilhados: `src/components/landing/LandingDesktop.tsx`, `src/components/landing/fx/useLandingDepth.ts`, `src/components/landing/fx/LineReveal.tsx`, `src/components/landing/fx/Reveal.tsx`, `src/hooks/useLenis.ts`, `src/hooks/lenisInstance.ts`.

### Causas confirmadas

- Repertório estreitado por grid externo + grid interno e altura mínima de 620px.
- Altura adicional do archive stage e pseudo-fichas fixas.
- Ciclo comprimido por `repeat(4,minmax(0,1fr))` e textos longos no mesmo botão.
- Painel antigo visível por conflito entre `.v5-cycle .cycle-stage { display:none }` em `@layer components` e utility `.flex` em layer posterior.
- `useLandingDepth` atualizado com inicialização dependente do viewport, `once:false` e `onEnterBack`.
- Recursos sem autoplay/posicionamento automático via ScrollTrigger/Lenis no componente atual.
- Escultura de Competências: GSAP altera somente `--p` no wrapper `[data-competency-sculpture]`; layers dependem da variável CSS.

### Hipóteses pendentes

- Dimensões computadas exatas e aparência em 1920×1080, 1440×900, 1280×800 e 1024×768.
- Se a altura visual percebida vem principalmente do padding de `.landing-section`, do `min-height:620px` ou de ambos em cada viewport.
- Se a animação de reentrada introduz flicker em anchors/refreshes específicos.
- Custo real de Lenis/ScrollTrigger e impacto de performance em scroll contínuo.

### Evidências disponíveis

- Código atual e linhas citadas acima.
- `git status`, histórico e diff unstaged.
- Protótipo `kelly-academy-v5.html`, incluindo `.split`, `.rep-layout`, `.archive-stage`, `.cycleline`, `.cycledetail`, recursos e escultura.
- Screenshots históricos em `docs/design-investigation/evidence/`.
- Documentos `01`–`09` consultados como contexto, com as afirmações relevantes verificadas contra o código atual.
- Gravação presente em `docs/videos/`, não analisada quadro a quadro por ausência de ferramenta de vídeo nesta sessão.

### Integridade do workspace

Nenhum código-fonte, teste ou CSS foi modificado. A única alteração realizada nesta sessão foi a criação deste documento investigativo: `docs/design-investigation/10-v54-current-state-audit.md`.
