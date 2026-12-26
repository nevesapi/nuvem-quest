# Etapas puladas ou adiadas

Registro de tudo que o plano pede e que não foi feito no momento previsto, com o motivo e quando será feito. Cada item novo entra com data, agente, motivo e plano de retomada.

| Data | Agente | Item (seção do plano) | Motivo | Retomada |
| --- | --- | --- | --- | --- |
| 2026-12-25 | 1 | Lighthouse CI no CI (6.4, item 9) | Ainda não há páginas reais para medir; o resultado seria ruído | Concluído no Agente 9 (`lighthouserc.json` + passo Lighthouse CI no `ci.yml`) |
| 2026-12-25 | 1 | axe nos e2e (6.4, item 8) | Depende do Playwright e das telas | Concluído no Agente 8 (`tests/e2e/a11y.spec.ts` com `@axe-core/playwright` nos dois temas) |
| 2026-12-25 | 1 | Orçamento de bundle (6.4, item 10) | O plano manda medir a home real antes de fixar o limite | Concluído no Agente 9 (`scripts/check-bundle-budget.mjs`: linha de base 194,4 KB gzip, teto +10% = 214 KB gzip) |
| 2026-12-25 | 1 | Limites de cobertura 90% `src/lib` e 70% total (Agente 7) | Não há testes reais ainda | Concluído no Agente 7 (`vitest.config.mts`: `lines: 70` global e `lines: 90` em `src/lib/**`) |
| 2026-12-25 | 1 | Deploy da Vercel esperar o CI | É configuração no painel da Vercel (Settings, Git, Require status checks / Deployment Checks), fora do repositório | Ação manual do dono do projeto |
| 2026-12-25 | 0 | Verificar `pnpm dev` abrindo a página | Sandbox sem rede de porta; coberto por `build` e pelo deploy preview Ready | Será visto no navegador pelo Agente 11 |
