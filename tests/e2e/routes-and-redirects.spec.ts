import { expect, test } from '@playwright/test';

const STATIC_ROUTES: readonly string[] = [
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
];

test.describe('Rotas, redirecionamentos e páginas legais', () => {
  test('redireciona links antigos com hash para as rotas novas', async ({ page }) => {
    await page.goto('/#m1-l2');
    await expect(page).toHaveURL(/\/modulos\/m1\/l2$/);

    await page.goto('/#cards');
    await expect(page).toHaveURL(/\/cartoes$/);

    await page.goto('/#lab-ec2');
    await expect(page).toHaveURL(/\/labs\/ec2$/);
  });

  test('páginas legais são acessíveis pelo rodapé', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Termos de uso' }).click();
    await expect(page).toHaveURL(/\/termos$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Termos de uso' })).toBeVisible();

    await page.getByRole('link', { name: 'Política de privacidade' }).first().click();
    await expect(page).toHaveURL(/\/privacidade$/);
    await expect(page.getByText(/Vercel/)).toBeVisible();
    await expect(page.getByText(/hospedadas no próprio site/)).toBeVisible();

    await page.getByRole('link', { name: 'Política de cookies' }).first().click();
    await expect(page).toHaveURL(/\/cookies$/);

    await page.getByRole('link', { name: 'Aviso legal' }).first().click();
    await expect(page).toHaveURL(/\/aviso$/);
  });

  test('smoke das rotas principais sem erros de console', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => {
      errors.push(err.message);
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    for (const route of [...STATIC_ROUTES, '/modulos/m1', '/modulos/m1/l1', '/modulos/m1/quiz']) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
});
