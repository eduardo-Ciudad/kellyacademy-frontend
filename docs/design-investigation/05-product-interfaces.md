# 05 — Interfaces reais do produto

## Mapa de rotas e telas

| Interface | Rota | Arquivo principal | Estrutura/estado |
|---|---|---|---|
| Login | `/entrar` | `pages/Entrar.tsx` | `AuthLayout`, formulário, Google, erros e links de senha |
| Cadastro | `/criar-conta` | `pages/CriarConta.tsx` | formulário, Google, validação, origem/plano |
| Verificação | `/verificar-email` | `pages/VerificarEmail.tsx` | aviso, reenviar, estados de erro/sucesso |
| Recuperar senha | `/esqueci-senha`, `/redefinir-senha`, `/conta/senha` | páginas correspondentes | formulários, status de senha e feedback |
| Histórico/dashboard | `/` autenticado | `pages/Historico.tsx` | lista/cards de redações, estados de carregamento/vazio/erro, AppShell |
| Nova redação | `/nova-redacao/:temaId?` | `pages/NovaRedacao.tsx` | seleção de tema, tema personalizado, limite/upsell |
| Editor | `/temas/:temaId/escrever` | `pages/Editor.tsx` | textarea/editor, validação, envio e etapas |
| Foto/transcrição | `/temas/:temaId/foto` | `pages/Transcricao.tsx` | câmera/galeria, compressão, preview, revisão obrigatória |
| Resultado/correção | `/redacoes/:id` | `pages/Resultado.tsx` | nota, cinco competências, apontamentos, Julia condicional |
| Temas | `/temas` | `pages/Temas.tsx` | banco oficial, busca/seleção, skeleton e temas possíveis |
| Possíveis temas | `/temas/possiveis` | `pages/TemasPossiveis.tsx` | cards, estado Pro/indisponível, criação de tema |
| Repertório | `/repertorio/:codigo?` | `pages/Repertorio.tsx` | filtros, busca, cards, detalhe em painel desktop/sheet mobile |
| Evolução | `/evolucao` | `pages/Evolucao.tsx` | Recharts, evolução por competência, skeleton/erro/vazio |
| Planos | `/planos` | `pages/Planos.tsx` | comparação, checkout Stripe condicional, origem |
| Assinatura concluída | `/assinatura/sucesso` | `pages/AssinaturaSucesso.tsx` | confirmação e retorno |
| Admin visão geral | `/admin` | `pages/admin/AdminVisaoGeral.tsx` | métricas e cards |
| Admin usuários | `/admin/usuarios` | `pages/admin/AdminUsuarios.tsx` | tabela/lista e filtros |
| Admin usuário | `/admin/usuarios/:id` | `pages/admin/AdminUsuarioDetalhe.tsx` | detalhe e concessão manual Pro |

## Shell e componentes recorrentes

`AppShell` usa Sidebar fixa de 248px em desktop e `BottomNav` em mobile; conteúdo máximo 1200px. `Sidebar` navega para redações, temas, repertório e evolução, exibe “Nova redação”, correções de hoje, conta e “Plano de estudo” como `SoonItem`. `BottomNav` usa `LiquidNavbar`, botão central de nova redação e não aparece em editor/foto.

Base UI: `Button.tsx` (variantes via CVA), `Input.tsx`, `Skeleton.tsx`, `ScoreRing.tsx`, `SparkIcon.tsx`, `liquid-glass-navbar.tsx`. Radix Dialog sustenta sheets/dialogs; Sonner feedback/toasts; lucide-react ícones.

## Produto e conteúdo visual

- Correção: cores C1–C5, score ring, cards de apontamento, Julia, checklist e etapas `EtapasCorrecao`/`EtapasProgresso`.
- Transcrição: `CapturaFoto`, `DicasFoto`, `VisualizadorFoto`, `RevisaoTranscricao`; estados de câmera, galeria, compressão, erro e revisão.
- Repertório: `FiltrosRepertorio`, `RepertorioCard`, `RepertorioDetalhe`, `RepertorioDetalheSheet`, `RepertorioSkeleton`; detalhe é sheet mobile e painel lateral ≥641px.
- Evolução: Recharts e `chartTheme.ts`; `EvolucaoSkeleton`.
- Feedback: Sonner, `FormFeedback`, dialogs de limite, upsell e `SoonItem`.
- Tours: `features/tour/TourProvider.tsx`, `TourOverlay.tsx`, `tourSteps.ts`, persistência local.

## Condicionalidade

Julia é ligada por `VITE_JULIA_HABILITADA`; pagamento/checkout por `VITE_PAGAMENTO_HABILITADO`; manutenção por `VITE_MAINTENANCE_MODE`; recursos Pro também dependem do plano retornado por `/usuarios/me/plano` (`planoLibera`). A disponibilidade efetiva de dados depende da API e de sessão, não foi forçada nesta investigação.

## Responsividade e acessibilidade

Desktop usa Sidebar e painéis; mobile usa BottomNav, sheets, safe areas e controles com mínimo de 44–52px. Há `focus-ring`, `aria-current`, roles de tabs, labels, `useReducedMotion`, `prefers-contrast: more` e fallback de transparência.
