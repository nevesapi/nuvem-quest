import { expect, test } from '@playwright/test';

import { modules } from '../../src/content';

const ALL_ROUTES: readonly string[] = [
  '/',
  '/cartoes',
  '/servicos',
  '/labs',
  '/labs/ec2',
  '/labs/s3',
  '/labs/iam',
  '/simulado',
  '/pontos-fracos',
  '/plano',
  '/termos',
  '/privacidade',
  '/cookies',
  '/aviso',
  ...modules.flatMap((m) => [
    `/modulos/${m.id}`,
    `/modulos/${m.id}/quiz`,
    ...m.lessons.map((l) => `/modulos/${m.id}/${l.id}`),
  ]),
];

test('todas as 98 rotas da aplicação respondem 200 sem erros de console', async ({ page }) => {
  test.setTimeout(120_000);

  const errors: string[] = [];
  page.on('pageerror', (err) => {
    errors.push(err.message);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  expect(ALL_ROUTES).toHaveLength(98);
  for (const route of ALL_ROUTES) {
    const res = await page.goto(route);
    expect(res?.status(), `rota ${route}`).toBe(200);
    await expect(page.locator('main h1')).toBeVisible();
  }
  expect(errors).toEqual([]);
});
