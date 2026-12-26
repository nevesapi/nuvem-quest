import { glossary } from '../src/content';
import { validateContent, validateGlossary } from '../src/content/validate';

const erros = [...validateContent(), ...validateGlossary(glossary)];
if (erros.length > 0) {
  console.error(`validate:content falhou com ${erros.length} problema(s):`);
  for (const e of erros) console.error(` - ${e}`);
  process.exit(1);
}
console.log('validate:content ok');
