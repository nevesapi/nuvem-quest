import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const A11Y_ROUTES: readonly string[] = [
  '/',
  '/modulos/m1/l1',
  '/modulos/m1/quiz',
  '/simulado',
  '/termos',
  '/privacidade',
  '/cookies',
  '/aviso',
];

test.describe('Acessibilidade (axe-core)', () => {
  for (const theme of ['dark', 'light'] as const) {
    test(`sem violações sérias ou críticas no tema ${theme}`, async ({ page }) => {
      test.setTimeout(90_000);

      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => {
        localStorage.setItem(
          'nuvem-quest-clf-c02-v1',
          JSON.stringify({ xp: 0, got: {}, theme: t }),
        );
      }, theme);

      for (const route of A11Y_ROUTES) {
        await page.goto(route);
        await expect(page.locator('main h1')).toBeVisible();
        const results = await new AxeBuilder({ page }).analyze();
        const seriousOrCritical = results.violations.filter(
          (v) => v.impact === 'serious' || v.impact === 'critical',
        );
        expect(
          seriousOrCritical,
          `Violações em ${route} (${theme}): ${seriousOrCritical.map((v) => `${v.id}: ${v.help}`).join('; ')}`,
        ).toEqual([]);
      }
    });
  }
});
