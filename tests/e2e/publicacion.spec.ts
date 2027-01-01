import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('S10 muestra NO_VALIDADO, privacidad e idioma y vista de publicación accesible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/Contenido en revisión\. Úsalo con un adulto\./)).toBeVisible();
  await expect(page.getByText(/Sprint 10/)).toHaveCount(0);
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Publicación' }).click();
  await expect(page.getByText(/NO_VALIDADO\. Banco y explicaciones/)).toBeVisible();
  await expect(page.getByText(/catalán desactivado hasta revisión humana/)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Publicación y estado del contenido' })).toBeVisible();
  await expect(page.getByText('/academia-superheroes-mate-6/')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sin cuentas' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Completas' })).toBeVisible();
  await expect(page.getByText('MIT solo código')).toBeVisible();
  const resultados = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(resultados.violations).toEqual([]);
});
