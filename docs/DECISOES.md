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
