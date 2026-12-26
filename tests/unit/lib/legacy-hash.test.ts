import { describe, expect, it } from 'vitest';

import { resolveLegacyHash } from '@/lib/routes/legacy-hash';

describe('resolveLegacyHash', () => {
  it('mapeia rotas fixas', () => {
    expect(resolveLegacyHash('#home')).toBe('/');
    expect(resolveLegacyHash('#cards')).toBe('/cartoes');
    expect(resolveLegacyHash('#glossario')).toBe('/servicos');
    expect(resolveLegacyHash('#labs')).toBe('/labs');
    expect(resolveLegacyHash('#simulado')).toBe('/simulado');
    expect(resolveLegacyHash('#fracos')).toBe('/pontos-fracos');
    expect(resolveLegacyHash('#plano')).toBe('/plano');
    expect(resolveLegacyHash('#termos')).toBe('/termos');
    expect(resolveLegacyHash('#privacidade')).toBe('/privacidade');
    expect(resolveLegacyHash('#cookies')).toBe('/cookies');
    expect(resolveLegacyHash('#aviso')).toBe('/aviso');
  });

  it('mapeia módulos, lições, quizzes e labs', () => {
    expect(resolveLegacyHash('#m1')).toBe('/modulos/m1');
    expect(resolveLegacyHash('#m1-l2')).toBe('/modulos/m1/l2');
    expect(resolveLegacyHash('#m13-quiz')).toBe('/modulos/m13/quiz');
    expect(resolveLegacyHash('#lab-ec2')).toBe('/labs/ec2');
    expect(resolveLegacyHash('#lab-s3')).toBe('/labs/s3');
    expect(resolveLegacyHash('#lab-iam')).toBe('/labs/iam');
  });

  it('retorna null para vazio ou desconhecido', () => {
    expect(resolveLegacyHash('')).toBeNull();
    expect(resolveLegacyHash('#')).toBeNull();
    expect(resolveLegacyHash('#conteudo')).toBeNull();
    expect(resolveLegacyHash('#lab-outro')).toBeNull();
  });
});
