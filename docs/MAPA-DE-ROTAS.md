# Mapa de rotas

Hash antigo para caminho novo. Um componente de cliente no layout lê `location.hash` na carga e chama `router.replace`.

| Antigo | Novo |
| --- | --- |
| `#home` | `/` |
| `#m1`, `#m1-l2`, `#m1-quiz` | `/modulos/m1`, `/modulos/m1/l2`, `/modulos/m1/quiz` |
| `#cards` | `/cartoes` |
| `#glossario` | `/servicos` |
| `#labs`, `#lab-ec2` | `/labs`, `/labs/ec2` (também `s3`, `iam`) |
| `#simulado` | `/simulado` |
| `#fracos` | `/pontos-fracos` |
| `#plano` | `/plano` |
| `#termos`, `#privacidade`, `#cookies`, `#aviso` | `/termos`, `/privacidade`, `/cookies`, `/aviso` |

Rota inexistente: `not-found.tsx`.
