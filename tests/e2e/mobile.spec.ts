import { expect, test } from '@playwright/test';

test('responsivo (390px): sem rolagem horizontal, colmeia em 4 colunas e menu mobile', async ({
  page,
}) => {
  await page.goto('/');
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
  await expect(page.locator('.hx-card')).toHaveAttribute('data-cols', '4');

  const menuBtn = page.getByRole('button', { name: 'Abrir menu' });
  await menuBtn.click();
  await expect(page.locator('.app')).toHaveClass(/menu/);
  await page.keyboard.press('Escape');
  await expect(page.locator('.app')).not.toHaveClass(/menu/);
});
