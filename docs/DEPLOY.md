# Guia de deploy e publicação (Vercel)

Passo a passo para publicar, proteger e manter o **Nuvem Quest CLF-C02** em produção na Vercel.

## 1. Repositório e proteção da `main`

- Branch de produção: `main`.
- Proteção ativa no GitHub (`Settings > Branches > main`):
  - Exige pull request com checks obrigatórios (`Qualidade, testes e build` e `Conventional Commits`).
  - `enforce_admins` ligado (ninguém envia código direto na `main`).
  - Force push e exclusão da branch bloqueados.

## 2. Configuração do projeto na Vercel

1. Em [vercel.com](https://vercel.com), acesse o projeto `nuvem-quest` (ou **Add New Project** importando `nevesapi/nuvem-quest`).
2. **Framework Preset:** Next.js (também fixado em `vercel.json`).
3. **Package Manager:** `pnpm` (detectado por `packageManager` e `pnpm-lock.yaml`).
4. **Node.js Version:** `24.x` (alinhado com `.nvmrc` e `engines.node`).
5. **Root Directory:** raiz do repositório (`.`).
6. **Build Command:** `pnpm build` (padrão do Next.js).

### Bloquear produção se o CI falhar

Para impedir que código com CI vermelho suba para produção:

1. No painel da Vercel, abra **Settings > Git** (ou **Deployment Checks**).
2. Ative a exigência de status checks do GitHub antes de promover deploys para produção (`Qualidade, testes e build` e `Conventional Commits`).

## 3. Variáveis de ambiente

Nenhuma variável é obrigatória hoje. Variáveis opcionais:

- `NEXT_PUBLIC_SITE_URL`: URL canônica usada em `robots.txt`, `sitemap.xml` e Open Graph (se omitida, o app usa automaticamente `VERCEL_PROJECT_PRODUCTION_URL` fornecida pela Vercel).

Caso novas variáveis surjam no futuro, cadastre separadamente em **Production**, **Preview** e **Development**.

## 4. Fluxo de ambientes e smoke pós-deploy

- **Preview:** cada pull request recebe uma URL de preview automática. Quando o deploy de preview conclui, o workflow `.github/workflows/preview-smoke.yml` executa o smoke test Playwright contra essa URL.
- **Produção:** cada merge na `main` dispara o deploy de produção.
- **Deployment Protection:** opcionalmente, ative em **Settings > Deployment Protection** caso queira restringir o acesso público às URLs de preview.

## 5. Cabeçalhos de segurança e cache

Configurados em `next.config.ts`:

- `Content-Security-Policy`: restrita a `'self'` (fontes, scripts e estilos servidos pelo próprio domínio; sem origens externas).
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Cache-Control: public, max-age=31536000, immutable` em `/_next/static/*`.

## 6. Domínio próprio

Em **Settings > Domains**, adicione o domínio desejado e configure os registros DNS indicados pela Vercel. O certificado HTTPS é emitido e renovado automaticamente.

## 7. Reversão (rollback)

Em **Deployments**, localize o último deploy estável de produção, clique no menu de ações e escolha **Instant Rollback** (ou **Promote to Production**).

## 8. Privacidade antes de ativar medições

Hoje o site **não** usa Vercel Analytics nem Speed Insights, e as páginas `/privacidade` e `/cookies` informam que não há coleta de audiência. Se ativar qualquer ferramenta de medição no futuro, atualize `/privacidade` e `/cookies` antes de publicar.

## 9. Migração de progresso de quem usava o endereço antigo

Como o armazenamento local (`localStorage['nuvem-quest-clf-c02-v1']`) é isolado por origem, o progresso salvo em outro endereço não aparece automaticamente no domínio novo:

1. No site antigo, abra **Plano de estudo** e clique em **Exportar código** (gera um código `NQ1:...`).
2. No site novo (`/plano`), cole o código no campo de backup e clique em **Importar código**.
3. Mantenha o endereço antigo no ar por algumas semanas exibindo um aviso com o link do novo endereço.
