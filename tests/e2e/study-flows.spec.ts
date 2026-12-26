import { expect, test, type Page } from '@playwright/test';

async function answerAllExamQuestions(page: Page, total: number): Promise<void> {
  for (let i = 0; i < total; i++) {
    const isMulti = await page.locator('.qmulti').isVisible();
    const opts = page.locator('.opts button.opt');
    await opts.nth(0).click();
    if (isMulti) await opts.nth(1).click();
    if (i < total - 1) {
      await page.getByRole('button', { name: 'Próxima →' }).click();
    }
  }
}

async function answerQuizQuestion(page: Page): Promise<void> {
  const isMulti = await page.locator('.qmulti').isVisible();
  const opts = page.locator('.opts button.opt');
  await opts.nth(0).click();
  if (isMulti) {
    await opts.nth(1).click();
    await page.getByRole('button', { name: 'Confirmar resposta' }).click();
  }
}

async function openSidebarIfMobile(page: Page): Promise<boolean> {
  const menuBtn = page.getByRole('button', { name: /Abrir menu/ });
  if (await menuBtn.isVisible()) {
    await menuBtn.click();
    return true;
  }
  return false;
}

test.describe('Jornadas de estudo e persistência', () => {
  test('lição: fluxo animado, concluir lição, ganhar XP e ir para a próxima', async ({ page }) => {
    await page.goto('/modulos/m1/l1');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('computação em nuvem');

    await page.getByRole('button', { name: 'Próximo passo' }).click();
    await expect(page.locator('.flow .ctrl .tag')).toContainText('1 /');

    await page.getByRole('button', { name: 'Reiniciar' }).click();
    await expect(page.locator('.flow .ctrl .tag')).toContainText('0 /');

    await page.getByRole('button', { name: /Concluir lição/ }).click();
    await expect(page).toHaveURL(/\/modulos\/m1\/l2$/, { timeout: 10_000 });
    await expect(page.locator('.side .me .n')).toContainText('15 XP');
  });

  test('quiz do módulo: feedback imediato e resultado final', async ({ page }) => {
    await page.goto('/modulos/m1/quiz');
    await expect(page.getByRole('heading', { name: 'Quiz do módulo 1' })).toBeVisible();

    for (let i = 0; i < 8; i++) {
      await answerQuizQuestion(page);
      await expect(page.locator('.expl')).toBeVisible();
      await expect(page.locator('.expl')).toContainText(/Resposta(s)? correta(s)?/);
      await expect(page.locator('.expl')).toContainText('Por quê');
      await page.getByRole('button', { name: i < 7 ? 'Próxima' : 'Ver resultado' }).click();
    }

    await expect(page.locator('.card.result .big')).toContainText('%');
  });

  test('simulado de 20 questões: finalizar só aparece quando todas respondidas e mostra resultado', async ({
    page,
  }) => {
    await page.goto('/simulado');
    await page.getByRole('button', { name: /20 questões/ }).click();

    await expect(page.locator('.exam-bar')).toBeVisible();
    await expect(
      page.locator('.exam-bar').getByRole('button', { name: 'Finalizar simulado' }),
    ).toBeHidden();

    await page.getByRole('button', { name: 'Marcar para revisar' }).click();
    await expect(page.getByRole('button', { name: 'Desmarcar revisão' })).toBeVisible();

    await answerAllExamQuestions(page, 20);

    const finBarBtn = page.locator('.exam-bar').getByRole('button', { name: 'Finalizar simulado' });
    await expect(finBarBtn).toBeVisible();
    await finBarBtn.click();

    await expect(page.getByText('Resultado do simulado')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Por domínio' })).toBeVisible();
  });

  test('pontos fracos após errar questões', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'nuvem-quest-clf-c02-v1',
        JSON.stringify({
          xp: 10,
          got: {},
          lessons: {},
          quiz: {},
          cards: {},
          cardDue: {},
          labs: {},
          exams: [],
          qstat: {
            bk0: { ok: 0, bad: 2, last: false, t: Date.now() },
            bk1: { ok: 0, bad: 2, last: false, t: Date.now() },
          },
          iso: true,
          start: Date.now(),
          daily: { d: new Date().toDateString(), n: 2 },
          streak: { last: null, n: 0 },
          theme: null,
        }),
      );
    });

    await page.goto('/pontos-fracos');
    await expect(page.getByRole('button', { name: /Treinar pontos fracos/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Refazer o que errei/ })).toBeVisible();
    await page.getByRole('button', { name: /Treinar pontos fracos/ }).click();
    await expect(page.getByText('Questão 1 de 15')).toBeVisible();
  });

  test('cartões: virar, acertar, errar e filtrar por módulo', async ({ page }) => {
    await page.goto('/cartoes');
    await page.getByLabel('Filtrar cartões').selectOption('m1');
    await page.getByRole('button', { name: /Virar cartão/ }).click();
    await page.getByRole('button', { name: 'Acertei' }).click();
    await page.getByRole('button', { name: /Virar cartão/ }).click();
    await page.getByRole('button', { name: 'Errei' }).click();
    await expect(page.getByText(/Cartão 3 de/)).toBeVisible();
  });

  test('serviços: busca, filtro e categorias com cores', async ({ page }) => {
    await page.goto('/servicos');
    await expect(page.getByText('114 de 114 serviços')).toBeVisible();
    await page.getByLabel('Buscar serviço').fill('DynamoDB');
    await expect(page.getByRole('heading', { level: 4, name: 'Amazon DynamoDB' })).toBeVisible();
    await page.getByLabel('Buscar serviço').fill('');
    await page.getByLabel('Filtrar por categoria').selectOption('Custos');
    await expect(page.locator('.gl-sec').first()).toHaveAttribute('style', /--cc:/);
  });

  test('labs: concluir Lab IAM e ver estado Concluído no hub', async ({ page }) => {
    await page.goto('/labs/iam');
    await page.getByLabel('Recurso').selectOption('arn:aws:s3:::relatorios/*');
    await expect(page.getByText(/Missão cumprida/)).toBeVisible();

    await page.goto('/labs');
    await expect(page.getByText('Concluído · refazer')).toBeVisible();
  });

  test('persistência ao recarregar, backup NQ1, tema e prefers-reduced-motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/plano');

    await openSidebarIfMobile(page);
    const themeBtn = page.getByRole('button', { name: /Alternar para o tema/ });
    const before = await themeBtn.textContent();
    await themeBtn.click();
    const after = (await themeBtn.textContent()) ?? '';
    expect(after).not.toBe(before);

    await page.reload();
    await openSidebarIfMobile(page);
    await expect(page.getByRole('button', { name: /Alternar para o tema/ })).toHaveText(after);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Exportar código' }).click();
    const ta = page.getByLabel('Código do progresso');
    const code = await ta.inputValue();
    expect(code.startsWith('NQ1:')).toBe(true);

    await page.evaluate(() => {
      localStorage.clear();
    });
    await page.reload();
    await page.getByLabel('Código do progresso').fill(code);
    await page.getByRole('button', { name: 'Importar código' }).click();
    await expect(page.getByText('Progresso importado com sucesso.')).toBeVisible();
  });
});
