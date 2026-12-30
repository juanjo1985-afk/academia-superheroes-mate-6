import { expect, test } from '@playwright/test';

test('arranque S0, navegación por teclado y estados honestos', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Mate 6.º' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'La Academia está en construcción' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Accesorios' })).toBeVisible();
  await expect(page.getByText('En pausa')).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();

  await page.getByRole('button', { name: 'Ruta S1-S10' }).click();
  await expect(page.getByRole('heading', { name: 'Ruta incremental S0-S10' })).toBeVisible();
  await expect(page.getByText('Omega Prime')).toBeVisible();
});

test('IndexedDB sintético sobrevive a la recarga', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Datos sintéticos' }).click();
  await page.getByRole('button', { name: 'Guardar y recuperar dato sintético' }).click();
  await expect(page.getByText(/Recuperado tras guardar: Recluta de prueba/)).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: 'Datos sintéticos' }).click();
  await page.getByRole('button', { name: 'Guardar y recuperar dato sintético' }).click();
  await expect(page.getByText(/3 corazones, esquema v1/)).toBeVisible();
});

test('movimiento reducido no rompe el arranque', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Accesibilidad' }).click();
  await expect(page.getByRole('heading', { name: 'Accesibilidad desde el principio' })).toBeVisible();
});
