# Decisões

Mudanças em relação às decisões padrão do plano (seção 1) e escolhas feitas na execução.

## 2026-12-25, Agente 0 (Onda 0)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Next.js | 16.5.3 (estável mais recente), App Router, `src/` | Plano |
| React | 19.3.1 | Exigido pelo Next 16 |
| Node | 24 LTS (`.nvmrc` = 24, `engines` `>=24`) | LTS ativo; o Node 25 local é versão ímpar, sem LTS |
| TypeScript | 6.0.x, não 7.x | `typescript-eslint` 8.77 declara suporte a `<6.1.0`. Revisar quando houver suporte ao 7 |
| ESLint | 9.39.x, não 10.x | O plano pede ESLint 9; `eslint-config-next` 16.5.3 e seus plugins (react, import, jsx-a11y) ainda não declaram suporte ao 10. O 9.x aparece como depreciado no registro, reavaliar a troca para o 10 quando os plugins suportarem |
| `next lint` | Não usado; `lint` chama `eslint .` | O comando foi removido nas versões recentes |
| TS estrito | `strict` mais `noUncheckedIndexedAccess` | Dados tipados em `src/content` |
| Scripts de teste | `test`, `test:watch`, `test:e2e`, `validate:content` são marcadores em `scripts/placeholder.mjs` | Existem para o contrato de scripts da Onda 0; Agentes 1, 2, 7 e 8 implementam |
| ESLint e Prettier | Configuração mínima (`eslint.config.mjs`, `.prettierrc`) só para `lint` e `format` rodarem | O Agente 1 amplia |
| `.vercel/` | Mantido na raiz e ignorado pelo git | Vínculo local com o projeto Vercel |
| Skills da seção 6.1 | Ver pendências no relatório da Onda 0 | Instalação depende de rede e do catálogo atual |
| `next-best-practices` | Não instalada. O repositório `vercel-labs/vercel-skills` não tem essa skill e `vercel-labs/next-skills` não tem `SKILL.md` válido. A documentação oficial já vem em `node_modules/next/dist/docs/` | Referenciada no `AGENTS.md` |
| Skills instaladas | `vercel-react-best-practices`, `web-design-guidelines`, `vercel-composition-patterns`, `deploy-to-vercel` em `.agents/skills/` | `deploy-to-vercel` teve alerta Snyk "High" na instalação, revisar antes de o Agente 9 usar |

## Agente 1 (qualidade e infraestrutura)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Lint | `eslint . --max-warnings 0`, typescript-eslint `strictTypeChecked` e `stylisticTypeChecked`, regras `jsx-a11y` como erro, `import/order`, `no-console` | Seção 6.4: avisos de acessibilidade tratados como erro |
| Plugins | `react`, `jsx-a11y` e `import` vêm do `eslint-config-next`; só as regras foram ajustadas. `@vitest/eslint-plugin` no lugar de `eslint-plugin-vitest` | O pacote antigo não suporta ESLint 9 |
| Hooks | pre-commit: lint-staged. commit-msg: commitlint. pre-push: `typecheck` e `test` | Seção 6.3 |
| CI | `.github/workflows/ci.yml`: format, lint, tipos, conteúdo, testes com cobertura, `pnpm audit --prod`, build, e2e, commitlint nos PRs | Seção 6.4 |
| Dependabot | npm e GitHub Actions, semanal | Seção 6.4, item 11 |
| Pendente no CI | Lighthouse CI (item 9), axe (item 8) e orçamento de bundle (item 10) | Dependem de e2e e de uma home real. Entram com os Agentes 8 e 9 |
| Proteção da `main` | Ativa: PR com checks `Qualidade, testes e build` e `Conventional Commits`, sem force push | Aplicada via `gh api`. `enforce_admins` ligado depois do merge do PR de ajustes |
| Ajustes pós-Onda 1 | `engines.node` = `24.x`; `eslint-plugin-import` e `jsx-a11y` declarados; actions atualizadas (checkout v7, setup-node v7, pnpm/action-setup v6, upload-artifact v7) | Evitar upgrade automático de Node, dependência frágil e aviso de Node 20 |

## Agente 2 (dados e domínio)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Conversão | `scripts/gerar-conteudo.mjs` carrega `legacy/data` num contexto `vm` e escreve `src/content/**` e `tests/fixtures/legacy-referencia.json`. O texto nunca é redigitado | Garante conteúdo intacto (regra 3) |
| Quizzes m4 a m6 nos módulos | O `quiz` que existia em `m04` a `m06` não foi portado | O legado sempre o sobrescreve com `quizzes-oficiais.js` (dado morto). O total de 401 confirma |
| `fluxos-extra.js` | Virou dados: `flowsExtra` (troca `flow` por `flows` e insere blocos de imagem em m5-l1) e `extraLessons` (lição nova m5-l4). `src/content/index.ts` mescla | O arquivo antigo também alterava blocos e acrescentava uma lição, além dos fluxos |
| Blocos | Tipos reais do legado: `ul`, `tip`, `table`, `exam`, `img`, `warn` e texto. Não há bloco "analogia" no legado | O plano lista "analogia", mas ela é um `tip` |
| `Question` | União `SingleQuestion` (`a: number`) e `MultiQuestion` (`a: number[]`) | Mesmo formato do legado, com tipo discriminável por `Array.isArray` |
| Limite de rótulo no `validate:content` | 16 caracteres, não 15 | O plano diz "~15". O legado tem 6 rótulos de 16 que cabem no nó. Subtítulo: 22 |
| Estado | Mesmo formato do legado, sem campo de versão. `migrateState` completa campos ausentes e já tem o gancho `STATE_VERSION`/`MIGRATIONS` | Qualquer mudança futura de formato entra como migração |
| Importação de backup | Retorna o estado normalizado (campos ausentes com padrão), em vez de `Object.assign` sobre o estado atual | Evita misturar progresso de dois dispositivos |
| Aleatoriedade e relógio | `sample`, `pickWeak`, `shuffle`, `dueCards` recebem `random`; `award`, `rec`, `rateCard` recebem `now` | Testes determinísticos |
| Vitest | `vitest.config.mts` mínimo, só `tests/unit/**`, cobertura de `src/lib` com piso de 90% de linhas | O Agente 7 amplia (meta de 70% total, jsdom, componentes) |
| `tsx` | Executa `scripts/validate-content.ts` | Node não resolve `.ts` sem extensão |
| Paridade | `tests/unit/content/paridade.test.ts` compara chaves, domínios, gabaritos e hash de texto de cada questão com `tests/fixtures/legacy-referencia.json` | Pedido do plano para o Agente 2 |

## Agente 3 (casca, tema e sistema visual)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Fontes | `next/font/google` (Sora, Inter, JetBrains Mono) hospedadas no próprio site via variáveis CSS `--font-sora`, `--font-inter`, `--font-mono` | Elimina requisições externas ao Google Fonts; páginas de privacidade e cookies atualizadas |
| Tema sem flash | Script inline estático no `<head>` de `layout.tsx` lê `localStorage['nuvem-quest-clf-c02-v1'].theme` ou `prefers-color-scheme` antes da pintura; `suppressHydrationWarning` em `<html>` | Evita piscar tema e evita erro de hidratação |
| Estado na casca | `AppProvider` com `useSyncExternalStore` + `store.load()` em `useEffect` (só após mount) | Compatível com SSR e mantém `nuvem-quest-clf-c02-v1` |
| Estilos | `src/styles/tokens.css` e `src/styles/global.css` consolidam `style.css` e `neon.css` sem inclinação 2.5D, com botão primário sólido, scrollbar estilizada e `prefers-reduced-motion` | Paridade visual completa e baixo risco de regressão |
| Links antigos | `HashRedirect` no layout usa `resolveLegacyHash` (`src/lib/routes/legacy-hash.ts`) com `router.replace` | Preserva compatibilidade com `#m1-l2` e demais hashes |

## Agente 5 (visuais SVG)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| SVG em JSX puro | Colmeia (`Honeycomb`), cena da home (`HomeScene`) e todos os 18 diagramas (`LessonDiagram` + `diagrams.tsx`) escritos em JSX nativo, sem `dangerouslySetInnerHTML` | Segurança, composição React e tipagem estrita |
| Colmeia responsiva | `ResizeObserver` alterna entre 7, 5 e 4 colunas (`colsForWidth`), com links SVG navegando via `router.push` e preservando abertura em nova aba | Paridade com o favo sem rolagem do site antigo |
| Acessibilidade nos diagramas | `role="group"`, nós interativos com `tabIndex={0}`, `role="button"`, `aria-pressed`, teclado (Enter e Espaço) e legenda `aria-live="polite"` | Regra 7 do plano e `INSTRUCOES-AGENTE.md` |
| Sem inclinação CSS 2.5D | Mantidos os 5 diagramas isométricos reais (`TRUE_ISO_DIAGRAMS`) e 13 em camadas com profundidade, sem `rotateX`/`rotateZ` por CSS | Pedido explícito do plano (Agente 5) |

## Agente 4 (lições e conteúdo interativo)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Formatação de texto | `FormattedText` (`src/components/lesson/FormattedText.tsx`) faz parse de `**negrito**`, `` `código` `` e `\n` em JSX puro | Zero `dangerouslySetInnerHTML`, elimina risco de XSS |
| Embaralhamento SSR | Jogos e quizzes usam PRNG determinístico por `key + tentativa` (`seededRng`) | Embaralha as alternativas e evita divergência de hidratação SSR/cliente |
| Componente `Quiz` | Adiantado para o Agente 4 em `src/components/quiz/Quiz.tsx` | Necessário para o "Teste rápido" das lições e para `/modulos/[id]/quiz`; o Agente 6 reutiliza no treino de pontos fracos |
| Chaves de XP | Preservadas exatamente como no site antigo (`les-`, `flow-`, `game-`, `gamep-`, `chk-`, `qz-`, `modok-`, `perf-`) | Garante paridade de XP e progresso salvo |
| Fluxo animado | `AnimatedFlow` com nós 108x64 em camadas sem inclinação 2.5D, atalhos de teclado (setas esquerda/direita), `aria-live` e `prefers-reduced-motion` | Paridade funcional e acessibilidade |

## Agente 6 (prática e telas de estudo)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Telas completas | Home (`HomeView`), Simulado (`ExamRunner`), Pontos fracos (`WeakTrainer`), Cartões (`Flashcard` + `FlashcardDeck`), Serviços (`ServicesCatalog`), Labs (`LabsHub`, `Ec2Lab`, `S3Lab`, `IamLab`) e Plano (`StudyPlan` + `BackupBox`) | Paridade funcional 100% com o site antigo |
| Hidratação de datas | `todayCount`, `dueCards` e `curWeek` usam `0` no SSR e `Date.now()` após `hydrated` (`useSyncExternalStore`) | Evita erro de hidratação por diferença de relógio servidor/cliente |
| Backup sem reload forçado | `BackupBox` chama `store.replace(res.state)` diretamente após `importBackup` | Atualiza toda a interface reativamente via `useSyncExternalStore` sem perder o histórico |
| Labs SSG | `/labs/[lab]` gera estaticamente `ec2`, `s3` e `iam` com `generateStaticParams` | Zero runtime de servidor necessário |

## Agente 7 (testes unitários e de componente)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Ambiente de testes | `jsdom` + `@vitejs/plugin-react` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` | Testes rápidos de lógica e componentes React 19 |
| Limites de cobertura | `lines: 70` total (`src/lib`, `src/components`, `src/content/validate.ts`) e `lines: 90` em `src/lib/**`; dados estáticos gerados de `legacy/` excluídos da cobertura | Cumpre a meta do plano (Agente 7) e faz o CI falhar abaixo do piso |

## Agente 8 (testes e2e Playwright e acessibilidade)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Projetos Playwright | `chromium`, `firefox`, `webkit` e `mobile` (390x800, Chromium) contra `pnpm start -p 3100` (ou `PLAYWRIGHT_BASE_URL` no pós-deploy) | Cobre todos os motores e viewport celular contra o build de produção |
| Cobertura de rotas | Smoke das rotas principais em todos os projetos + varredura das 98 rotas no projeto `chromium` | Mantém tempo de CI enxuto garantindo 0 erros nas 98 rotas |
| Acessibilidade | `@axe-core/playwright` em home, lição, quiz, simulado e 4 páginas legais nos temas escuro e claro, barrando violações `serious` ou `critical` | Seção 6.4, item 8 |

## Agente 9 (deploy, segurança e SEO)

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Cabeçalhos de segurança | `CSP` sem origens externas (`'self'` + `'unsafe-inline'` exigido pela hidratação do Next.js e pelo script estático de tema), `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`; cache imutável em `/_next/static/*` mantido no padrão nativo do Next.js para não interferir em `next dev` | Seção 4 (Agente 9) |
| SEO e ícone | `robots.ts`, `sitemap.ts` (98 rotas), Open Graph/Twitter em `layout.tsx` e `icon.svg` | Sem 404 de favicon e indexação limpa |
| Otimização de bundle e LCP | `src/content/catalog.ts` (metadados leves), `src/content/modules-merged.ts`, `src/lib/quiz/helpers.ts`, `src/lib/quiz/rec.ts`, carregamento dinâmico do banco de 401 questões no `ExamRunner`, serialização mínima RSC nas páginas de módulos, `Sidebar` só monta links das lições quando o módulo está expandido, `prefetch={false}` em links de navegação/rodapé/home, `display: 'optional'` nas fontes (`preload: false` em JetBrains Mono), `content-visibility: auto` na colmeia e remoção da animação `opacity: 0` em `.view > *` e de `filter: drop-shadow` nos SVGs animados da home | Reduziu o JS inicial da home de 315,5 KB para 194,4 KB gzip (-38%), zerou o CLS (0,00) e levou Performance mobile (Slow 4G + 4x CPU) a 99-100 com LCP ~1,55 s e TBT <= 10 ms |
| Orçamento de bundle | `scripts/check-bundle-budget.mjs` no CI: linha de base 194,4 KB gzip na home, falha acima de +10% (214 KB gzip) | Seção 6.4, item 10 |
| Lighthouse CI | `lighthouserc.json` no CI com `throttlingMethod: "devtools"` (Slow 4G e 4x CPU reais via CDP, evitando o falso acoplamento do Lantern entre `observedLoad` e `LCP` em localhost), exigindo Performance >= 90, A11y >= 95, Boas práticas >= 95, SEO >= 90, LCP <= 2,5 s, CLS <= 0,1, TBT <= 200 ms, salvando artefato em `.lighthouseci` | Seção 6.4, item 9 |
| Smoke pós-deploy | `.github/workflows/preview-smoke.yml` roda `routes-and-redirects.spec.ts` contra a URL de preview da Vercel em `deployment_status` | Seção 4 (Agente 9, item 5) |
