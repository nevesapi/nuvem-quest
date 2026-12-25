// Marcador temporário da Onda 0. Será substituído pelo Agente 1 (lint/CI),
// Agente 2 (validate:content), Agente 7 (Vitest) e Agente 8 (Playwright).
const nome = process.argv[2] ?? 'script';
process.stdout.write(`[${nome}] ainda não implementado (Onda 0): sem efeito.\n`);
