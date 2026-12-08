# 08 — Performance e acessibilidade

## Verificações realizadas

- Build de produção executado com sucesso via `npm.cmd run build`.
- Lint concluído sem erros.
- Vitest: 99/100 arquivos passaram e 579/582 testes passaram; três falhas estão concentradas em `Recursos.test.tsx`, por queries ambíguas com múltiplos CTAs/respostas Julia, não por alteração feita nesta investigação.
- Vite reportou 3934 módulos transformados.
- Capturas reais foram geradas em seis viewports.
- Não foi executado Lighthouse, WebPageTest, perfil de CPU, trace de long tasks, medição de LCP/INP/CLS ou teste com usuários reais.

## Evidência de bundle

No output do build:

- CSS principal: `116.55 kB` (`21.99 kB` gzip).
- Landing desktop: `221.40 kB` (`76.83 kB` gzip).
- Landing mobile: `33.51 kB` (`9.72 kB` gzip).
- `chartTheme` chunk: `294.38 kB` (`90.03 kB` gzip).
- chunk principal: `611.94 kB` (`196.21 kB` gzip).
- Vite avisou chunks acima de 500 kB após minificação.

Esses números são do build local, não métricas RUM.

## Fontes, imagens e motion

Fontes são importadas como variáveis por `@fontsource`; o build emitiu arquivos WOFF2 separados por subconjunto. Imagens incluem Julia em WebP/PNG e logos SVG. Landing usa blur, gradients, backdrop-filter e transforms; o custo real de repaint/reflow não foi medido.

## Acessibilidade observada no código

- `aria-label`, `aria-current`, `aria-expanded`, `aria-controls`, `role=tab/tablist/tabpanel`, links e landmarks são usados.
- `focus-ring:focus-visible` e controles com targets mínimos existem.
- `prefers-reduced-motion`, `prefers-reduced-transparency` e `prefers-contrast: more` possuem tratamento.
- A redação oferece `StaticVersion` para reduced motion.
- Imagens e avatar têm alternativas em componentes inspecionados; a auditoria completa de nomes acessíveis não foi executada.

## Limitações e pontos a verificar

- O screenshot mobile registrou recorte de texto no hero; requer teste com viewport/device scale reais.
- Não há resultado de contraste automatizado nem navegação por teclado de toda a aplicação.
- Não há medição de CLS com banner de cookies/sticky CTA, nem de INP em tabs/sheets.
- O build tem aviso de chunk grande e de importação dupla de `NotFound.tsx`; isso é evidência de empacotamento, não diagnóstico de UX.
