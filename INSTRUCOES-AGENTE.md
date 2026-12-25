# Instruções para o agente: Nuvem Quest CLF-C02

## Contexto
Site estático e gamificado para estudar para o AWS Certified Cloud Practitioner (CLF-C02). O usuário é estudante de ADS (Centro Universitário SENAC), escreve em português do Brasil e quer a nota máxima na prova real. Tudo no site é em português do Brasil, sem emojis nem travessões longos no texto. O rodapé traz o aviso de direitos autorais (projeto independente, sem afiliação com a AWS) e links para as páginas legais, que são modelos genéricos sem nome de titular nem e-mail de contato (pendente). Prova oficial: 65 questões, 90 min, corte 700/1000. Pesos dos domínios: D1 Conceitos de nuvem 24%, D2 Segurança e conformidade 30%, D3 Tecnologia e serviços 34%, D4 Cobrança, preços e suporte 12%.

Objetivo: deixar as perguntas o mais próximas possível da prova oficial e o conteúdo fiel ao material oficial do AWS Skill Builder.

## Stack e estrutura
JavaScript, CSS e HTML puros, sem bundler, com tags `<script>` simples. Fontes via Google Fonts (Sora, Inter, JetBrains Mono).

```
index.html            carrega css e scripts na ordem
css/style.css         base
css/neon.css          paleta neon escura (lima, ciano, azul), diagramas em camadas, favo, flip cards, rodapé e páginas legais, feedback dos quizzes
js/core.js            estado (localStorage), NQ.rec, XP, helpers
js/widgets.js         quiz, fluxograma animado (flow), jogos, cards
js/visuals.js         18 diagramas SVG (5 isométricos de verdade, 13 planos com camadas de profundidade) e o favo responsivo dos 13 módulos
js/scene.js           ilustração da home
js/labs.js            laboratórios simulados
js/app.js             rotas, páginas, simulado, pontos fracos, plano, cards, páginas legais (objeto LEGAL), alternância de tema
data/m01..m13.js      módulos (lições, labs, checks, termos)
data/quizzes-oficiais.js  quizzes oficiais dos módulos 4 a 13 (injeta em NQ.mod(id).quiz)
data/banco-d1..d4.js  banco de questões por domínio
data/glossario.js     glossário
data/fluxos-extra.js  fluxos e lições extras (ex.: m5 lição 4, m6 ciclo de vida do S3)
```

Rotas por hash: `home`, `m1`, `m1-l2`, `m1-quiz`, `cards`, `glossario`, `labs`, `lab-*`, `simulado`, `fracos`, `plano`, e as páginas legais `termos`, `privacidade`, `cookies`, `aviso`.
Estado em `localStorage`, chave `nuvem-quest-clf-c02-v1` (campos: `qstat`, `cardDue`, `iso`, `start`, `daily`). Há exportar e importar progresso na página Plano (código `NQ1:` + base64).

## Modelo de dados das questões
Banco: `Q(D, 'Tópico', 'Enunciado', ok, bad, 'Explicação')`.
- `ok` é uma string (resposta única) ou um array (múltipla escolha, "Selecione DUAS."). A primeira opção é sempre a certa, o site embaralha.
- `bad` é o array de distratores.
- Explicações usam `**negrito**` para o termo-chave.
- Cada questão recebe uma `key` (banco: `bk12`; módulo: `m9-q0`) usada pelo treino de pontos fracos.

Quizzes de módulo: `quiz: [{ q, o: [...], a: índice ou [índices], e }]` nos arquivos `mXX.js` (apenas m1 a m3 são meus; os de m4 a m13 vêm de `quizzes-oficiais.js`).

**Não edite os quizzes oficiais (m4 a m13) e não crie arrays `quiz` nos módulos 4 a 13.**

## Fluxogramas animados (engine `flow`)
Nós com tamanho 108x64. Respeitar os limites: `x-54>=0`, `x+54<=w`, `y-32>=0`, `y+32<=h`. Rótulo (`l`) com até ~15 caracteres e subtítulo (`s`) com até ~22. Passos: `{ t, on: [ids], go: [[de, para, rótulo]] }`.

## Como rodar e testar
```
cd <pasta do site> && python3 -m http.server 8766
```
Testes Playwright (Chrome em /usr/bin/google-chrome) que já usei (os scripts não estão neste zip; recrie-os): carregar as 91 rotas e contar questões (hoje 401, sem erros de console; o banco tem 268 e os quizzes de módulo somam o resto), percorrer lições e jogos (XP final 2675), labs e simulado, flashcards, overflow horizontal no celular (deve ser False), e limites dos nós dos fluxos (0 problemas). Se recriar os testes, mantenha essas verificações. Validar sintaxe de cada arquivo alterado com `node --check`.

## O que já foi feito (não refazer)
- 13 módulos escritos a partir do material oficial, com conteúdo revisado.
- Banco com 268 questões (D1 61, D2 59, D3 110, D4 39, aproximadamente), distratores reescritos para parecer com a prova, incluindo "escolha duas" e cenários.
- Treino de pontos fracos, repetição espaçada nos cards, meta diária de 15 questões, simulado ponderado por domínio, backup do progresso.
- Aviso sobre os novos planos de suporte (dez/2025) no módulo 11 e sobre a descontinuação da família Snow no módulo 12.
- Revisão de gabarito do banco inteiro: nenhuma resposta errada encontrada.
- Acessibilidade básica dos diagramas (rótulos, teclado com Enter e Espaço, aria-pressed).
- PNGs antigos removidos.
- Interface revisada (rodada de 13 ajustes): favo responsivo (7, 5 ou 4 colunas conforme a largura, sem rolagem) com a cor própria de cada módulo; lista de módulos recolhível na home; diagramas sem inclinação 2.5D; flip cards 3D com confete ao acertar; glossário em seções por categoria com cores; labs com estado "Concluído"; barra fixa do simulado com botão "Finalizar simulado" quando tudo foi respondido, legenda e estados na navegação das questões; plano de estudo em lista de linha do tempo; scrollbar estilizada; botão primário sólido.
- Feedback dos quizzes (`NQ.quiz`, em `js/widgets.js`): mostra "Correto" ou "Incorreto", a resposta correta, o que o aluno marcou (se errou) e "Por quê". As 103 explicações dos quizzes oficiais (m4 a m13) foram reescritas com justificativas reais, sem alterar enunciados, alternativas ou gabaritos.
- Rodapé com direitos autorais e páginas legais; botão de tema mostra só ícone (sol ou lua) e o nome do tema atual ("Claro" ou "Escuro").
- Avisos novos: Free Tier (contas criadas a partir de 15/07/2025, plano gratuito de até 6 meses ou até acabarem os créditos) no módulo 11.

## Pendências (em ordem de prioridade)
1. **Teste no navegador real com as fontes do Google carregando** (meu ambiente bloqueia o Google Fonts, então só vi as fontes de reserva). Conferir tipografia, favo no celular, flip card, textos cortados, tema claro e escuro.
   **Migração para Next.js:** ver `PLANO-MIGRACAO-NEXTJS.md`. Se a migração for feita, este arquivo vira referência do site antigo (`legacy/`).
2. Mais questões estilo prova no banco, mantendo as proporções 24/30/34/12 (D1 e D3 já receberam cenários e "escolha duas"; D2 e D4 ainda têm poucos).
3. Reduzir o vício de tamanho no banco (hoje a certa é a mais longa em ~35%; meta ~30%). m1 e m2 já foram ajustados. Os quizzes oficiais ficam como estão.
4. Quizzes de m3: ainda têm leve vício de tamanho. Algumas explicações antigas do banco e de m1 a m3 ainda são curtas.
5. Auditoria de acessibilidade mais profunda: contraste da paleta neon, navegação por teclado nos fluxos (`flow`), `prefers-reduced-motion` em todas as animações (inclui o confete e o tremor dos flip cards).
   Opcional: redesenhar os 13 diagramas não isométricos em isométrico de verdade, um a um.
6. Perto da data da prova: rever preços, planos de suporte (nomes novos: Business Support+, Enterprise Support, Unified Operations; Developer e Enterprise On-Ramp encerram em 01/01/2027) e conferir o guia oficial do exame CLF-C02 para ver o que mudou. Família Snow: Snowcone e Snowmobile descontinuados, Snowball Edge só para clientes existentes desde nov/2025.

## Regras de trabalho
- Responda e escreva sempre em português do Brasil.
- Não invente fatos da AWS. Em dúvida, confira a documentação oficial e, se a mudança não estiver clara no material do curso, deixe um aviso (`{ t: 'warn', x: '...' }`) em vez de afirmar.
- Antes de entregar: `node --check` nos arquivos alterados, subir o servidor local, rodar os testes e conferir que não há erros de console.
- Faça mudanças pequenas e por etapa. Sempre preserve o progresso salvo (não renomeie a chave do localStorage nem as `key` das questões existentes).
- Ao final, resuma o que mudou e o que ficou pendente.
