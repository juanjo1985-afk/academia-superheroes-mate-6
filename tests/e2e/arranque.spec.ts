import { expect, test, type Page } from '@playwright/test';

async function crearPrimerPerfil(page: Page): Promise<string> {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Elige tu perfil' })).toBeVisible();
  await page.getByRole('button', { name: 'Crear perfil' }).click();
  await page.getByLabel('Alias inventado').fill('Nova');
  await page.getByRole('radio', { name: 'Heroína', exact: true }).check();
  await page.getByLabel('Coleta alta con mechones azules').check();
  await page.getByLabel('Tono 3').check();
  await page.getByLabel('Azul y dorado').check();
  await expect(page.getByText(/Heroína, peinado coleta alta/)).toBeVisible();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Crea el PIN de adulto' })).toBeVisible();
  await page.getByLabel('PIN de 4 dígitos', { exact: true }).fill('2468');
  await page.getByLabel('Repite el PIN').fill('2468');
  await page.getByRole('button', { name: 'Crear PIN' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  const clave = (await page.locator('.clave').textContent())?.trim() ?? '';
  expect(clave).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
  await page.getByLabel('La he guardado en un lugar seguro').check();
  await page.getByRole('button', { name: 'Terminar' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  return clave;
}

test('S1 crea perfil con avatar, PIN y clave; persiste tras recarga', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Elige tu perfil' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Entrar como Nova' })).toBeVisible();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText('La aventura llega en S2')).toBeVisible();
});

test('S1 panel adulto, editar, reiniciar y borrar con doble confirmación', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.getByRole('button', { name: 'Panel de adulto' }).first().click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await page.getByRole('button', { name: 'Editar' }).click();
  await page.getByLabel('Alias inventado').fill('Nova Prime');
  await page.getByRole('button', { name: 'Guardar cambios' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova Prime' })).toBeVisible();

  await page.getByRole('button', { name: 'Panel de adulto' }).first().click();
  await page.getByRole('button', { name: 'Reiniciar progreso' }).click();
  await expect(page.getByRole('dialog')).toContainText('No se puede deshacer');
  await page.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await page.getByLabel('PIN de adulto').fill('2468');
  await page.getByRole('button', { name: 'Reiniciar definitivamente' }).click();
  await expect(page.getByText(/Progreso de Nova Prime reiniciado/)).toBeVisible();

  await page.getByRole('button', { name: 'Borrar perfil' }).click();
  await page.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await page.getByLabel('PIN de adulto').fill('0000');
  await page.getByRole('button', { name: 'Borrar definitivamente' }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('PIN incorrecto');
  await page.getByLabel('PIN de adulto').fill('2468');
  await page.getByRole('button', { name: 'Borrar definitivamente' }).click();
  await expect(page.getByText('Perfil Nova Prime borrado.')).toBeVisible();
});

test('S1 recupera PIN con clave y genera clave nueva', async ({ page }) => {
  const clave = await crearPrimerPerfil(page);
  await page.getByRole('button', { name: 'Cambiar de perfil' }).click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await page.getByRole('button', { name: 'Cerrar sesión de adulto' }).click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await page.getByRole('button', { name: 'He olvidado el PIN' }).click();
  await page.getByLabel('Clave de recuperación', { exact: true }).fill(clave);
  await page.getByRole('button', { name: 'Comprobar clave' }).click();
  await page.getByLabel('PIN de 4 dígitos', { exact: true }).fill('1357');
  await page.getByLabel('Repite el PIN').fill('1357');
  await page.getByRole('button', { name: 'Guardar PIN nuevo' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  await expect(page.locator('.clave')).not.toHaveText(clave);
});

test('S1 teclado y movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();
  await page.getByRole('button', { name: 'Ruta S2-S10' }).click();
  await expect(page.getByRole('heading', { name: 'Qué viene después' })).toBeVisible();
  await expect(page.getByText('Accesorios y personalizaciones siguen en standby.')).toBeVisible();
});
