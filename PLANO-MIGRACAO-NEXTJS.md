# Plano de migração do Nuvem Quest para Next.js

Documento para ser entregue a um orquestrador e a agentes de código. Ele define a stack, as regras que não podem ser quebradas, o trabalho de cada agente, a ordem de execução, os testes, a qualidade de código, o deploy na Vercel e os critérios de aceite.

Ponto de partida: a pasta do site estático atual (HTML, CSS e JS puros, sem bundler) e o arquivo `INSTRUCOES-AGENTE.md`, que descreve a estrutura atual. O conteúdo (módulos, questões, glossário, explicações) não muda nesta migração. Muda só a tecnologia.

---

## 1. Objetivo e decisões

**Objetivo:** ter o mesmo produto, com paridade de funcionalidades e de progresso salvo, em Next.js com TypeScript, testado, com lint e formatação automáticos, e publicado na Vercel com preview por pull request.

**Decisões padrão** (o orquestrador pode mudar uma delas só registrando o motivo no `docs/DECISOES.md`):

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Framework | Next.js estável mais recente, App Router, TypeScript estrito | Pedido do usuário. App Router é o padrão atual |
| Renderização | Páginas estáticas (SSG) com ilhas de cliente (`"use client"`) para o que é interativo | Não há backend. O progresso fica no navegador |
| Gerenciador de pacotes | pnpm | Rápido e determinístico |
| Estado | Store própria com `useSyncExternalStore` sobre `localStorage` (ou Zustand, se o agente justificar) | Precisa manter a mesma chave de armazenamento |
| Estilo | CSS Modules mais um arquivo global de tokens (migrar `style.css` e `neon.css` mantendo as variáveis CSS) | Menor risco visual que reescrever em Tailwind. CSS Modules é CSS estático, extraído no build, sem JavaScript de estilo em tempo de execução. Funciona em Server Components e é compatível com o `next/font`. Alternativas como styled-components e Emotion (CSS-in-JS em runtime) não são recomendadas no App Router. Tailwind tem desempenho equivalente, mas exigiria reescrever todo o visual. |
| Fontes | `next/font` (Sora, Inter, JetBrains Mono), que as hospeda no próprio site | Evita requisição ao Google. Atualizar as páginas de privacidade e cookies |
| Testes unitários | Vitest, React Testing Library e jsdom | Rápido e compatível com TS |
| Testes e2e | Playwright (Chromium, Firefox e WebKit, mais viewport de celular) | Já usamos Playwright nos testes atuais |
| Lint | ESLint 9 com flat config, `eslint-config-next`, `typescript-eslint`, `jsx-a11y` | Acessibilidade é requisito do projeto |
| Formatação | Prettier, integrado com `eslint-config-prettier` | Sem conflito entre os dois |
| Hooks de commit | Husky e lint-staged | Barrar problema antes do commit |
| CI | GitHub Actions | Roda lint, tipos, testes e build a cada PR |
| Hospedagem | Vercel, com integração Git (preview por PR, produção na `main`) | Pedido do usuário |

Observação para os agentes: confirme na documentação atual do Next.js e do ESLint os comandos e as opções (por exemplo, o fim do `next lint` em versões recentes: nesse caso, chame o ESLint direto com `eslint .`). Não use versões antigas por hábito.

---

## 2. Regras que não podem ser quebradas

1. **Progresso salvo continua valendo.** Manter a chave `nuvem-quest-clf-c02-v1` e o formato do estado (`xp`, `got`, `lessons`, `quiz`, `cards`, `cardDue`, `labs`, `exams`, `qstat`, `daily`, `streak`, `theme`, `start`). Qualquer mudança de formato precisa de migração versionada.
2. **Chaves de questão não mudam.** Banco: `bk<n>` pela ordem de declaração. Módulos: `mX-qN`. O treino de pontos fracos depende disso.
3. **Conteúdo intacto.** Não editar enunciados, alternativas, gabaritos nem explicações. Os quizzes oficiais dos módulos 4 a 13 não são editados.
4. **Primeira alternativa do banco é a correta**, e o site embaralha. Manter essa convenção, validada por script.
5. **Idioma:** tudo em português do Brasil.
6. **Rotas antigas funcionam.** Links no formato `#m1-l2` redirecionam para a rota nova.
7. **Acessibilidade mantida:** rótulos, foco visível, teclado nos diagramas, `prefers-reduced-motion`.
8. **Nenhum agente publica em produção.** Só o orquestrador, depois do critério de aceite.

---

## 3. Arquitetura alvo

```
nuvem-quest/
  src/
    app/
      layout.tsx                  casca: sidebar, topo, rodapé, tema, fontes
      page.tsx                    início (colmeia, progresso, atalhos)
      modulos/[id]/page.tsx       visão geral do módulo
      modulos/[id]/[licao]/page.tsx
      modulos/[id]/quiz/page.tsx
      cartoes/page.tsx
      servicos/page.tsx           catálogo (glossário)
      labs/page.tsx
      labs/[lab]/page.tsx         ec2, s3, iam
      simulado/page.tsx
      pontos-fracos/page.tsx
      plano/page.tsx
      termos/ privacidade/ cookies/ aviso/
      not-found.tsx
    components/
      shell/                      Sidebar, Topbar, Footer, ThemeToggle
      lesson/                     BlockRenderer, Table, Callout, Tip, Exam, Warn
      flow/                       motor de fluxograma animado
      games/                      jogos (classify etc.)
      quiz/                       Quiz, Feedback, ExamRunner, WeakTrainer
      cards/                      Flashcard (flip 3D), confete
      visuals/                    Honeycomb, diagramas SVG, cena da home
      labs/                       EC2, S3, IAM
    content/
      modules/m01.ts ... m13.ts   dados tipados
      official-quizzes.ts
      bank/d1.ts d2.ts d3.ts d4.ts
      glossary.ts
      flows-extra.ts
    lib/
      state/                      store, schema, migração, backup (NQ1:)
      quiz/                       isRight, isMulti, sample, rec
      weak/                       weakStats, pickWeak
      cards/                      intervalos de repetição espaçada
      xp/                         ranks, award, streak
    styles/                       tokens.css, global.css, módulos CSS
  tests/
    unit/ (espelha src/)
    e2e/
  scripts/
    validate-content.ts           substitui o antigo val.js e checagens de banco
  docs/DECISOES.md, docs/MAPA-DE-ROTAS.md
```

**Mapa de rotas** (hash antigo para caminho novo):

| Antigo | Novo |
| --- | --- |
| `#home` | `/` |
| `#m1`, `#m1-l2`, `#m1-quiz` | `/modulos/m1`, `/modulos/m1/l2`, `/modulos/m1/quiz` |
| `#cards`, `#glossario` | `/cartoes`, `/servicos` |
| `#labs`, `#lab-ec2` | `/labs`, `/labs/ec2` |
| `#simulado`, `#fracos`, `#plano` | `/simulado`, `/pontos-fracos`, `/plano` |
| `#termos`, `#privacidade`, `#cookies`, `#aviso` | `/termos`, `/privacidade`, `/cookies`, `/aviso` |

Um pequeno componente de cliente no layout lê `location.hash` na carga e faz `router.replace` para a rota nova.

**Cuidado com hidratação:** o estado vem do `localStorage`, que não existe no servidor. Renderizar um estado inicial neutro e aplicar o salvo depois do `mount`, para não gerar erro de hidratação. Tema: aplicar por script inline antes da pintura para não piscar.

---

## 4. Agentes

Execução em **ondas**. Dentro de uma onda, os agentes podem rodar em paralelo. Como o usuário já esbarrou em limite de uso, rode no máximo 2 ou 3 agentes ao mesmo tempo.

### Contexto comum (colar no início do prompt de todo agente)

> Você faz parte da migração do site "Nuvem Quest CLF-C02" (estudo para AWS Cloud Practitioner) de HTML/JS puro para Next.js com TypeScript. Leia `PLANO-MIGRACAO-NEXTJS.md` (seções 1 a 3) e `INSTRUCOES-AGENTE.md`. Instale e siga as skills da seção 6.1 (Vercel React Best Practices, Next Best Practices, Web Design Guidelines). Responda e escreva em português do Brasil. Não mude o conteúdo, os gabaritos nem as chaves de questão. Mantenha a chave de armazenamento `nuvem-quest-clf-c02-v1`. Trabalhe só nos arquivos do seu escopo, em uma branch `feat/<seu-agente>`, com commits pequenos no padrão Conventional Commits. Antes de terminar rode `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`. Ao final, entregue um resumo com o que mudou, o que ficou pendente e qualquer decisão que precise do orquestrador.

---

### Onda 0

#### Agente 0: Orquestrador e arquiteto
- **Missão:** criar o esqueleto do projeto e coordenar os demais.
- **Escopo:** `package.json`, `tsconfig.json`, `next.config.ts`, estrutura de pastas da seção 3, `docs/DECISOES.md`, `docs/MAPA-DE-ROTAS.md`, template de PR.
- **Entregáveis:**
  1. Projeto Next.js (App Router, TS estrito, `src/`) com pnpm e Node LTS fixado em `.nvmrc` e `engines`.
  2. Pasta do site antigo guardada em `legacy/` (somente leitura, referência para paridade).
  3. Scripts: `dev`, `build`, `start`, `lint`, `format`, `format:check`, `typecheck`, `test`, `test:watch`, `test:e2e`, `validate:content`.
  4. Branch `main` protegida e modelo de PR com checklist (lint, tipos, testes, e2e, paridade).
- **Pronto quando:** `pnpm dev` abre uma página vazia com o layout base e `pnpm build` passa.

### Onda 1 (em paralelo)

#### Agente 1: Qualidade e infraestrutura
- **Missão:** configurar lint, formatação, hooks e CI.
- **Escopo:** `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `.editorconfig`, `.husky/`, `lint-staged`, `.github/workflows/`.
- **Entregáveis:**
  1. **ESLint (flat config):** `eslint-config-next` (core-web-vitals), `typescript-eslint` (strict com checagem de tipos), `eslint-plugin-jsx-a11y`, `eslint-plugin-import` ou equivalente para ordem de imports, `eslint-plugin-vitest` e `eslint-plugin-playwright` nos diretórios de teste. Regras: sem `any` implícito, sem `console.log` fora de scripts, hooks do React validados.
  2. **Prettier:** `printWidth` 100, aspas simples, ponto e vírgula, vírgula final `all`, `eslint-config-prettier` para evitar conflito. Plugin de ordenar imports opcional.
  3. **Husky + lint-staged:** pre-commit roda ESLint com `--fix` e Prettier nos arquivos alterados. Pre-push roda `typecheck` e testes unitários. Commit-msg valida Conventional Commits (commitlint, opcional).
  4. **CI** (`ci.yml`): em PR e em push na `main`, com cache do pnpm: instalar, `format:check`, `lint`, `typecheck`, `validate:content`, `test --coverage`, `build`, e depois `test:e2e` contra o build. Falha se qualquer etapa falhar. Publicar relatórios do Playwright e de cobertura como artefatos.
- **Dependências:** Agente 0.
- **Pronto quando:** um PR com erro de lint, de tipo ou de formatação é barrado no CI, e o hook local impede o commit.

#### Agente 2: Dados e domínio (lógica pura)
- **Missão:** converter os dados para TypeScript tipado e portar toda a lógica que não depende de tela.
- **Escopo:** `src/content/**`, `src/lib/**`, `scripts/validate-content.ts`, testes em `tests/unit/lib` e `tests/unit/content`.
- **Entregáveis:**
  1. Tipos: `Module`, `Lesson`, `Block` (união discriminada: texto, tabela, dica, analogia, aviso, "cai na prova", imagem/visual), `Flow`, `Question` (`single` e `multi`), `GlossaryTerm`.
  2. Conversão de `data/m01..m13.js`, `quizzes-oficiais.js`, `banco-d1..d4.js`, `glossario.js` e `fluxos-extra.js` para módulos TS, **sem alterar o texto**. As funções `Q(d, tópico, enunciado, ok, bad, explicação)` viram uma função tipada que gera as chaves `bk<n>` na mesma ordem de antes.
  3. `lib/quiz`: `isMulti`, `isRight`, `allQuestions`, `rec` (registro em `qstat`), `sample` (pesos 24/30/34/12 por domínio).
  4. `lib/weak`: `weakStats` e `pickWeak` (probabilidade de erro com Laplace, peso do domínio, bônus de +0,3 se o último foi erro, −0,35 se acertou há menos de 1 dia, no máximo 3 por tópico).
  5. `lib/cards`: caixas C1 a C4 e intervalos `[0, 1, 2, 4, 7]` dias.
  6. `lib/xp`: ranks, `award` (uma vez por chave), sequência de dias, meta diária de 15.
  7. `lib/state`: store com a mesma chave e o mesmo formato, migração versionada, exportar e importar no formato `NQ1:` + base64.
  8. `scripts/validate-content.ts`: falha se houver chave duplicada, questão sem explicação, índice de gabarito inválido, 401 questões diferentes do esperado, nó de fluxo fora dos limites (108x64 dentro de `w` e `h`), rótulo acima de ~15 caracteres ou subtítulo acima de ~22.
- **Dependências:** Agente 0.
- **Pronto quando:** `pnpm validate:content` passa, os testes de `lib` cobrem as regras acima e uma checagem automática prova que as chaves de questão e os gabaritos são idênticos aos do site antigo.

### Onda 2

#### Agente 3: Casca, tema e sistema visual
- **Missão:** layout, navegação, tema, estilos e páginas legais.
- **Escopo:** `src/app/layout.tsx`, `src/components/shell/**`, `src/styles/**`, `src/app/{termos,privacidade,cookies,aviso}`, `not-found.tsx`.
- **Entregáveis:**
  1. Sidebar com a trilha dos 13 módulos (expansível), HUD de XP e rank, topo para celular com menu.
  2. Tema claro e escuro (botão com ícone de sol ou lua e o nome do tema atual), aplicado antes da pintura. Respeitar `prefers-color-scheme` na primeira visita só se o usuário não tiver escolhido.
  3. Tokens e estilos migrados de `style.css` e `neon.css` para `tokens.css`, `global.css` e CSS Modules, mantendo as variáveis. Botão primário sólido, scrollbar estilizada, cards sem sombra quadrada atrás.
  4. Rodapé com direitos autorais e links legais. Páginas legais com o texto atual, mas **atualizar** privacidade e cookies: as fontes passam a ser hospedadas no próprio site (se `next/font` for usado) e a hospedagem passa a ser a Vercel.
  5. `prefers-reduced-motion` respeitado em todo o CSS.
- **Dependências:** Agente 0 e, para dados do menu, Agente 2.
- **Pronto quando:** navegar por todas as rotas vazias mantém sidebar, tema e rodapé corretos, sem salto de layout nem erro de hidratação.

#### Agente 4: Lições e conteúdo interativo
- **Missão:** renderizar módulos e lições com todo o conteúdo interativo.
- **Escopo:** `src/app/modulos/**`, `src/components/lesson/**`, `src/components/flow/**`, `src/components/games/**`.
- **Entregáveis:**
  1. `BlockRenderer` para todos os tipos de bloco e formatação `**negrito**` sem `dangerouslySetInnerHTML` (parser simples e seguro).
  2. Página do módulo (linha do tempo das lições, quiz) e da lição (abas Ler, Ver, Jogar, Testar, botão Concluir, XP, confete e navegação para a próxima lição).
  3. **Motor de fluxograma animado:** nós 108x64 em camadas com profundidade, links, passos com legenda, play, pausa, anterior, próximo e reiniciar, rótulos acessíveis. Sem inclinação 2.5D.
  4. Jogos de classificar e demais jogos existentes.
- **Dependências:** Agentes 2 e 3.
- **Pronto quando:** as 13 lições de cada módulo renderizam, os fluxos animam, o XP de "concluir todas as lições" chega a **2675**, igual ao site atual.

#### Agente 5: Visuais (SVG)
- **Missão:** portar os diagramas e a colmeia para componentes React.
- **Escopo:** `src/components/visuals/**`.
- **Entregáveis:**
  1. Componente `Honeycomb` responsivo (7, 5 ou 4 colunas conforme a largura, sem rolagem), com a cor de cada módulo, hexágono ativo destacado, status ao passar o mouse e foco por teclado.
  2. Os 18 diagramas (`beneficios-recursos`, `etapas`, `tipos-de-instancias` e os demais) como componentes, com `role`, `aria-label`, itens clicáveis por teclado (Enter e Espaço) e legenda ao focar. Nada de inclinação por CSS. Os 5 diagramas isométricos verdadeiros continuam isométricos.
  3. Cena da home e ícones.
- **Dependências:** Agentes 2 e 3.
- **Pronto quando:** comparação visual lado a lado com o site antigo mostra os mesmos diagramas, sem corte em celular.

#### Agente 6: Prática e telas de estudo
- **Missão:** quiz, simulado, pontos fracos, cartões, laboratórios, serviços, plano e home.
- **Escopo:** `src/components/{quiz,cards,labs}/**`, `src/app/{page.tsx,cartoes,servicos,labs,simulado,pontos-fracos,plano}/**`.
- **Entregáveis:**
  1. **Quiz** com feedback imediato: selo Correto ou Incorreto, **Resposta correta**, **Você marcou** (se errou) e **Por quê**. Selecionar uma ou várias alternativas, confirmar, refazer só os erros.
  2. **Simulado** (20, 40 ou 65 questões, com tempo), barra compacta no topo, navegação por questão com estados (respondida, marcada, atual, em branco), legenda, botão "Finalizar simulado" visível em qualquer questão assim que todas estiverem respondidas, resultado por domínio, revisão dos erros com link para estudar.
  3. **Pontos fracos** (treino adaptativo).
  4. **Cartões** com flip 3D, balanço sutil, confete ao acertar e repetição espaçada.
  5. **Serviços** agrupados por categoria, cada uma com cor própria nos selos e nos cards, com busca e filtro.
  6. **Labs** EC2, S3 e IAM, com estado Não iniciado e Concluído.
  7. **Plano** em lista no mesmo estilo da visão geral dos módulos, marcador da semana atual, meta diária e caixa de backup (exportar e importar).
  8. **Home:** card de continuar, anel de progresso, meta do dia, atalhos, colmeia, lista de módulos recolhível e conquistas.
- **Dependências:** Agentes 2, 3 e 5.
- **Pronto quando:** todos os fluxos do site antigo funcionam e o estado salvo é lido e gravado no formato original.

### Onda 3 (em paralelo)

#### Agente 7: Testes unitários e de componente
- **Missão:** cobrir a lógica e os componentes críticos.
- **Escopo:** `tests/unit/**`, `vitest.config.ts`, `vitest.setup.ts`.
- **Entregáveis (mínimo):**
  - **Conteúdo:** 401 questões, chaves únicas e estáveis, toda questão com explicação, índices de gabarito válidos, 13 módulos, glossário com 114 termos e categorias válidas, limites dos nós de todos os fluxos.
  - **`isRight` e `isMulti`:** única, múltipla, ordem das respostas, seleção incompleta.
  - **`sample`:** distribuição por domínio dentro do esperado, sem repetir questão, respeita o tamanho do banco.
  - **`weakStats` e `pickWeak`:** ordem pelo risco, limite de 3 por tópico, efeito do último erro e do acerto recente.
  - **Cartões:** progressão de caixas, intervalos, erro volta para C1.
  - **XP:** `award` só uma vez por chave, mudança de rank, sequência de dias, meta diária.
  - **Estado:** migração de um estado salvo do site antigo, exportar e importar (ida e volta), código inválido rejeitado.
  - **Componentes (Testing Library):** `Quiz` mostra Resposta correta e Por quê ao acertar e ao errar, multi-resposta só confirma com o número certo de seleções, `Flashcard` vira por clique e por teclado, `ThemeToggle` alterna e persiste, `Honeycomb` muda de colunas com a largura, páginas legais renderizam.
  - **Meta de cobertura:** 90% de linhas em `src/lib`, 70% no total. O CI falha abaixo disso.
- **Dependências:** Agentes 2 e 6 (e 4, 5 para componentes).

#### Agente 8: Testes e2e (Playwright)
- **Missão:** automatizar a jornada completa do usuário.
- **Escopo:** `tests/e2e/**`, `playwright.config.ts`.
- **Configuração:** projetos Chromium, Firefox, WebKit e um viewport de celular (390x800). O servidor de teste usa o build de produção (`next start` ou a pasta estática). Retentativa 1 no CI, vídeo e trace só em falha.
- **Cenários (mínimo):**
  1. **Smoke de rotas:** todas as rotas novas respondem sem erro de console (equivalente às 91 rotas do site antigo).
  2. **Redirecionamento de links antigos** (`#m1-l2` leva a `/modulos/m1/l2`).
  3. **Lição:** abrir, usar fluxo animado (play, próximo, reiniciar), concluir e ganhar XP, ir para a próxima.
  4. **Quiz do módulo:** acertar e errar, ver o feedback com Resposta correta e Por quê, refazer só os erros, resultado final.
  5. **Simulado de 20 questões:** responder, marcar, navegar, botão "Finalizar" só aparece quando todas estão respondidas, resultado com domínios e revisão.
  6. **Pontos fracos** depois de errar algumas questões.
  7. **Cartões:** virar, acertar (confete não quebra), errar, filtro por módulo.
  8. **Serviços:** busca, filtro, categorias com cores.
  9. **Labs:** concluir um lab e ver o estado Concluído.
  10. **Persistência:** recarregar a página mantém progresso e tema. Exportar e importar backup restaura o estado.
  11. **Tema** claro e escuro e `prefers-reduced-motion`.
  12. **Responsivo:** sem rolagem horizontal em 390 px, colmeia em 4 colunas, menu do celular abre e fecha.
  13. **Acessibilidade:** `@axe-core/playwright` em home, lição, quiz, simulado e páginas legais, sem violações graves.
  14. **Páginas legais** acessíveis pelo rodapé.
- **Dependências:** Agentes 3, 4, 5 e 6.

### Onda 4

#### Agente 9: Deploy e publicação na Vercel
- **Missão:** colocar no ar com segurança e com previews.
- **Escopo:** `next.config.ts` (cabeçalhos), `vercel.json` (se necessário), `.github/workflows/`, `docs/DEPLOY.md`.
- **Entregáveis:**
  1. **Cabeçalhos de segurança** no `next.config.ts`: `Content-Security-Policy` compatível com o app (sem origens de terceiros, se as fontes forem próprias), `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` ou `frame-ancestors`, `Permissions-Policy`. Cache longo para ativos com hash.
  2. **`docs/DEPLOY.md`** com o passo a passo manual (ver seção 7).
  3. Verificar `pnpm build` limpo, tamanho dos bundles e Lighthouse no build de produção (meta: Desempenho, Acessibilidade e Boas práticas acima de 90).
  4. Página 404 e `robots.txt`, `sitemap` e metadados (título, descrição, Open Graph).
  5. Smoke test pós-deploy: um job que roda os e2e principais contra a URL de preview.
- **Dependências:** Agentes 1, 7 e 8.
- **Observação:** quem faz o deploy de produção é o orquestrador, depois do aceite.

#### Agente 11: Teste no navegador real com Chrome DevTools MCP
- **Missão:** testar o site novo (primeiro em `localhost`, depois na URL de preview da Vercel) num Chrome de verdade, usando o servidor MCP `chrome-devtools` que o usuário já tem instalado globalmente. Complementa o Playwright: ele mede e depura, o Playwright garante regressão.
- **Pré-requisito:** conferir que as ferramentas `chrome-devtools` estão disponíveis na sessão do agente (Node 20.19+ e Chrome estável). Se não estiverem, parar e avisar, sem improvisar outro caminho. Atenção: esse MCP expõe o conteúdo do navegador ao agente. Usar perfil limpo, sem contas logadas, e não abrir outros sites na mesma sessão.
- **Roteiro (rodar em `main` e depois no preview):**
  1. `navigate_page` em cada rota principal (home, um módulo, uma lição, quiz, cards, glossário, labs, simulado, fracos, plano, legais), `list_console_messages` e `list_network_requests`. Meta: zero erro e zero aviso no console, nenhuma requisição 4xx ou 5xx, nenhum recurso externo inesperado.
  2. `lighthouse_audit` em mobile e desktop, nos temas claro e escuro, nas rotas: home, lição, quiz e simulado. Comparar com os mínimos da seção 6.4.
  3. `performance_start_trace` com recarga, `performance_stop_trace` e `performance_analyze_insight`: LCP, CLS, INP e as causas de bloqueio. Repetir com CPU em 4x mais lento e rede 4G (`emulate`).
  4. `emulate` de celular (375x667), tablet e desktop: conferir favo responsivo, ausência de rolagem horizontal, barra do simulado que não cobre as questões, botão de tema.
  5. Fluxos com `click`, `fill` e `press_key`: concluir uma lição (XP sobe), errar e acertar uma questão (feedback com resposta e justificativa), virar flashcard (efeito e confete), alternar tema (rótulo "Claro" ou "Escuro" e ícone), navegar por teclado (foco visível, Enter e Espaço nos nós dos diagramas).
  6. `take_snapshot` (árvore de acessibilidade) e `take_screenshot` das telas, nos dois temas, anexados ao relatório. Conferir fontes reais (Sora, Inter, JetBrains Mono) via `evaluate_script` com `document.fonts` e `getComputedStyle`.
  7. Persistência: `evaluate_script` para ler `localStorage['nuvem-quest-clf-c02-v1']`, recarregar e conferir que o progresso volta; importar um estado do site antigo e conferir XP 2675 depois de todas as lições.
  8. `take_memory_snapshot` depois de navegar por todas as rotas, para achar vazamento (ouvintes e animações não removidos).
- **Entregáveis:** `docs/RELATORIO-DEVTOOLS.md` (tabela de rotas com Lighthouse, LCP, CLS, INP e erros, mais capturas), issues abertas para cada achado, e correção dos itens que quebram o gate. Achado que passou a ser regressão vira teste no Playwright.
- **Dependências:** Agentes 8 e 9 (precisa do preview). Roda antes do Agente 10.

---

#### Agente 10: Revisão final e paridade
- **Missão:** garantir que nada se perdeu e que está pronto para o usuário.
- **Escopo:** só leitura e relatório (`docs/RELATORIO-PARIDADE.md`), com correções pequenas em PR separado.
- **Entregáveis:**
  1. Checklist de paridade, tela por tela, entre `legacy/` e o site novo.
  2. Conferência de acessibilidade manual (teclado, leitor de tela, contraste do tema claro e escuro).
  3. Revisão do conteúdo legal e dos avisos (planos de suporte novos, família Snow, Free Tier).
  4. Teste de migração do progresso: um estado salvo do site antigo aberto no novo.
  5. Lista de riscos restantes.
- **Dependências:** todos, inclusive o relatório do Agente 11.

---

## 5. Ordem de execução e integração

| Onda | Agentes | Pode rodar em paralelo | Gate para a próxima |
| --- | --- | --- | --- |
| 0 | 0 | Não | Esqueleto compila |
| 1 | 1, 2 | Sim | CI verde, `validate:content` verde |
| 2 | 3, depois 4, 5 e 6 | 4, 5 e 6 em paralelo depois do 3 | Paridade funcional, `build` verde |
| 3 | 7, 8 | Sim | Cobertura mínima e e2e verdes nos 4 projetos |
| 4 | 9, depois 11, depois 10 | Não | Relatório do DevTools sem pendência crítica e relatório de paridade aprovado |

**Integração:** cada agente abre um PR para `main`. O orquestrador faz o merge nessa ordem: 0, 1, 2, 3, 6, 4, 5, 7, 8, 9, 11, 10. Conflitos em `package.json` e em arquivos de configuração são resolvidos pelo orquestrador. Nenhum PR entra com CI vermelho.

---

## 6. Qualidade: skills, regras do projeto e Quality Gate

### 6.1 Skills de produção (o Agente 0 instala no esqueleto, em `.agents/skills/`)

| Skill | Para quê | Instalação |
| --- | --- | --- |
| `vercel-react-best-practices` (Vercel Labs) | Regras de desempenho de React e Next.js, priorizadas por impacto: waterfalls de dados, tamanho do bundle, renderização no servidor | `npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices` |
| `next-best-practices` (Vercel Labs) | Convenções de arquivos, limites entre Server e Client Components, padrões de dados, APIs assíncronas, metadados, tratamento de erros, otimização de imagem e fonte | `npx skills add vercel-labs/vercel-skills --skill next-best-practices` |
| `web-design-guidelines` (Vercel) | Revisão de UI contra as Web Interface Guidelines (acessibilidade, UX) | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| `vercel-composition-patterns` | Padrões de composição de componentes que escalam | mesmo repositório `vercel-labs/agent-skills` |
| `deploy-to-vercel` | Usado só pelo Agente 9 | mesmo repositório `vercel-labs/agent-skills` |

Antes de instalar, o agente confere se o comando e o nome da skill ainda existem (o catálogo muda, algumas skills foram renomeadas) e lê o `SKILL.md` antes de usar. Skills são orientação, não garantia: o que impede o agente de "perder a mão" é o gate abaixo, que é executado por máquina.

### 6.2 `AGENTS.md` na raiz (o Agente 0 cria)
Arquivo curto e obrigatório para todo agente, com: comandos (`pnpm lint`, `typecheck`, `test`, `build`, `test:e2e`, `validate:content`), regras do plano (seção 2), estrutura de pastas, proibições (não editar `data/` nem gabaritos, não usar `any`, não usar `dangerouslySetInnerHTML` sem sanitização, não desabilitar regra de lint sem justificar em comentário) e a definição de "pronto".

### 6.3 Quality Gate em três camadas

| Camada | Onde roda | O que bloqueia |
| --- | --- | --- |
| 1. Local, a cada commit | Husky e lint-staged | Prettier e ESLint nos arquivos alterados, e `commitlint` (Conventional Commits) |
| 2. Local, antes do push | Husky `pre-push` | `typecheck` e testes unitários |
| 3. CI, no PR | GitHub Actions, check obrigatório na `main` | Tudo da lista abaixo, mais Lighthouse CI |

Proteja a `main` no GitHub: PR obrigatório, checks obrigatórios, sem push direto, branch atualizada antes do merge.

### 6.4 O que o CI exige

1. `pnpm format:check` sem diferenças.
2. `pnpm lint` sem erros (avisos de acessibilidade tratados como erro).
3. `pnpm typecheck` sem erros.
4. `pnpm validate:content` verde.
5. `pnpm test --coverage` com os limites da seção do Agente 7.
6. `pnpm build` sem erro e sem aviso de hidratação no console.
7. `pnpm test:e2e` verde (Chromium, Firefox, WebKit e celular).
8. Acessibilidade automatizada (`@axe-core/playwright`) sem violações sérias ou críticas nas rotas principais, nos dois temas.
9. Lighthouse CI com mínimos: Desempenho 90, Acessibilidade 95, Boas práticas 95, SEO 90 (mobile). LCP no máximo 2,5 s, CLS no máximo 0,1, TBT no máximo 200 ms.
10. Orçamento de bundle: JS inicial da home com limite definido pelo Agente 1 a partir da primeira medição, falhando se crescer mais de 10%.
11. `pnpm audit --prod` sem vulnerabilidade alta ou crítica, e Dependabot ativo.

---

## 7. Publicação na Vercel (passo a passo)

Etapas feitas pela pessoa responsável, com ajuda do orquestrador:

1. Criar o repositório no GitHub e enviar a `main`. Ativar a proteção da branch (exigir CI verde e revisão).
2. Em vercel.com, **Add New Project**, importar o repositório. Framework: **Next.js** (detectado). Gerenciador: pnpm. Versão do Node igual à do `.nvmrc`. Raiz do projeto: a raiz do repositório.
3. Variáveis de ambiente: nenhuma é necessária hoje. Se surgirem, cadastrar em Production, Preview e Development separadamente.
4. Primeiro deploy: conferir o log do build. Abrir a URL gerada e rodar o checklist de smoke (home, uma lição, quiz, simulado, cartões, tema, páginas legais).
5. **Produção** é a branch `main`. Cada pull request gera uma **Preview URL** automática. O workflow de e2e pode apontar para essa URL.
6. Domínio: em **Settings, Domains**, adicionar o domínio próprio (opcional) e seguir as instruções de DNS. HTTPS é automático.
7. Habilitar **Deployment Protection** nos previews se não quiser links públicos de teste.
8. Reversão: em **Deployments**, promover um deploy anterior (Instant Rollback) se algo falhar.
9. Se ativar Vercel Analytics, Speed Insights ou qualquer ferramenta de medição, **atualizar antes** as páginas de privacidade e cookies (hoje elas dizem que não há análise de audiência).
10. Avisar os usuários: o endereço novo é outra origem, então o progresso salvo no endereço antigo **não aparece sozinho**. Usar **exportar progresso** no site antigo e **importar** no novo (a caixa de backup está na página Plano). Manter o site antigo no ar por algumas semanas e, nele, exibir um aviso com o link do novo.

---

## 8. Critérios de aceite (antes de publicar em produção)

- [ ] 401 questões, chaves e gabaritos idênticos aos do site antigo (teste automático).
- [ ] 13 módulos e todas as lições renderizam. XP ao concluir tudo: 2675.
- [ ] Simulado de 20, 40 e 65 questões funciona, com pesos de domínio e resultado.
- [ ] Pontos fracos, cartões com repetição espaçada, labs e serviços funcionando.
- [ ] Progresso do site antigo importado e lido corretamente no novo.
- [ ] Links antigos com `#` redirecionam.
- [ ] CI verde, cobertura dentro da meta, e2e verdes nos quatro projetos.
- [ ] Sem rolagem horizontal em celular, colmeia responsiva.
- [ ] Lighthouse e Web Vitals dentro das metas da seção 6.4, medidos no preview da Vercel.
- [ ] `docs/RELATORIO-DEVTOOLS.md` entregue pelo Agente 11, sem achado crítico aberto.
- [ ] `AGENTS.md` e as skills da seção 6.1 presentes no repositório.
- [ ] Axe sem violações graves, teclado funcionando nos diagramas e no simulado.
- [ ] Lighthouse acima de 90 em Desempenho, Acessibilidade e Boas práticas.
- [ ] Textos legais atualizados (fontes e hospedagem) e rodapé presente.
- [ ] `docs/DEPLOY.md` e `docs/RELATORIO-PARIDADE.md` entregues.

---

## 9. Riscos e decisões em aberto

| Risco | Mitigação |
| --- | --- |
| Erro de hidratação por causa do `localStorage` e do tema | Estado neutro no servidor, aplicar o salvo após o mount, script inline para o tema |
| Perda de progresso ao trocar de domínio | Exportar e importar antes da virada (passo 10 da seção 7) |
| Regressão visual na troca de CSS | Migrar os tokens primeiro, comparar tela por tela, screenshots nos e2e |
| Chaves de questão mudarem por reordenação | Teste que compara as chaves com um arquivo de referência gerado do site antigo |
| Limite de uso dos agentes | Ondas, no máximo 2 ou 3 agentes em paralelo, commits pequenos para retomar de onde parou |
| Conteúdo da AWS mudar (planos, Free Tier, Snow) | Manter os avisos existentes e rever perto da data da prova |
| Texto legal genérico | Não é aconselhamento jurídico. Revisar com profissional antes de divulgar amplamente |

**Decisões que o dono do projeto ainda precisa tomar:**
1. Exportação estática (`output: 'export'`) ou build padrão da Vercel. A recomendação é o build padrão com páginas estáticas, que também deixa a porta aberta para login e banco de dados depois.
2. Nome para o aviso de direitos autorais (hoje é "Nuvem Quest") e um e-mail de contato.
3. Se vai ter domínio próprio.
4. Se haverá, no futuro, contas de usuário e progresso na nuvem (muda estado, privacidade e custos).
