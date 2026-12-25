# AGENTS.md: Nuvem Quest CLF-C02

Migração do site estático (`legacy/`) para Next.js + TypeScript. Leia `PLANO-MIGRACAO-NEXTJS.md` (seções 1 a 3) e `INSTRUCOES-AGENTE.md`. Escreva sempre em português do Brasil, sem emojis nem travessões longos nos textos do site.

## Comandos (pnpm, Node 24 LTS)

- `pnpm dev`, `pnpm build`, `pnpm start`
- `pnpm lint`, `pnpm format`, `pnpm format:check`, `pnpm typecheck`
- `pnpm test`, `pnpm test:watch`, `pnpm test:e2e`, `pnpm validate:content`

Na Onda 0, `test`, `test:watch`, `test:e2e` e `validate:content` são marcadores (`scripts/placeholder.mjs`). Cada agente dono substitui o seu.

## Regras do plano (seção 2)

1. Manter a chave `nuvem-quest-clf-c02-v1` e o formato do estado. Mudou formato, migração versionada.
2. Chaves de questão fixas: banco `bk<n>` pela ordem de declaração; módulos `mX-qN`.
3. Conteúdo intacto: não editar enunciados, alternativas, gabaritos nem explicações. Quizzes oficiais (m4 a m13) não se editam.
4. Banco: a primeira alternativa é a correta; o site embaralha.
5. Tudo em português do Brasil.
6. Links antigos `#m1-l2` redirecionam para a rota nova.
7. Acessibilidade mantida: rótulos, foco visível, teclado nos diagramas, `prefers-reduced-motion`.
8. Ninguém publica em produção, só o orquestrador após o aceite.

## Estrutura

`src/app` (rotas), `src/components/{shell,lesson,flow,games,quiz,cards,visuals,labs}`, `src/content` (dados tipados), `src/lib/{state,quiz,weak,cards,xp}`, `src/styles`, `tests/{unit,e2e}`, `scripts`, `docs`, `legacy` (somente leitura, referência de paridade).

## Proibições

- Não editar `legacy/` nem gabaritos.
- Não usar `any`. Não usar `dangerouslySetInnerHTML` sem sanitização.
- Não desabilitar regra de lint sem justificar em comentário.
- Estado do `localStorage` só após o mount (evita erro de hidratação).

## Definição de pronto

`pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam; branch `feat/<agente>`; commits Conventional Commits; PR com o modelo em `.github/pull_request_template.md`; resumo final com o que mudou, o que ficou pendente e decisões para o orquestrador.

## Skills e documentação

- Skills em `.agents/skills/`: `vercel-react-best-practices`, `web-design-guidelines`, `vercel-composition-patterns`, `deploy-to-vercel` (só o Agente 9). Leia o `SKILL.md` antes de usar.
- `next-best-practices` não existe mais como skill separada. A documentação do Next.js da versão instalada vem junto do pacote, em `node_modules/next/dist/docs/` (comece por `index.md`). Consulte-a antes de usar APIs do Next.
