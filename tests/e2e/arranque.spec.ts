import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

async function crearPrimerPerfil(page: Page): Promise<string> {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Elige tu perfil' })).toBeVisible();
  await page.getByRole('button', { name: 'Crear perfil' }).click();
  await page.getByLabel('Alias inventado').fill('Nova');
  await page.getByRole('radio', { name: 'Heroína', exact: true }).check();
  await page.getByLabel('Coleta alta con mechones azules').check();
  await page.getByLabel('Medio', { exact: true }).check();
  await page.getByLabel('Azul y dorado').check();
  await expect(page.getByText(/Heroína, peinado coleta alta/)).toBeVisible();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await expect(page.getByRole('heading', { name: 'Crea el PIN de adulto' })).toBeVisible();
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('246810');
  await page.getByLabel('Repite el PIN').fill('246810');
  await page.getByRole('button', { name: 'Crear PIN' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  const clave = (await page.locator('.clave').textContent())?.trim() ?? '';
  expect(clave).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
  await page.getByLabel('La he guardado en un sitio seguro').check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await page.getByRole('button', { name: 'Mapa', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  return clave;
}

test('S1 crea perfil con avatar, PIN y clave; persiste tras recarga', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Elige tu perfil' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Entrar como Nova' })).toBeVisible();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByRole('heading', { name: 'Centro de Poder Numérico' })).toBeVisible();
  await expect(page.getByText('0 % · 0 de 11 temas')).toBeVisible();
});

test('S1 panel adulto, editar, reiniciar y borrar con doble confirmación', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).first().click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await page.getByRole('button', { name: 'Editar' }).click();
  await page.getByLabel('Alias inventado').fill('Nova Prime');
  await page.getByRole('button', { name: 'Guardar cambios' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova Prime' })).toBeVisible();

  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).first().click();
  await page.getByRole('button', { name: 'Reiniciar progreso' }).click();
  await expect(page.getByRole('dialog')).toContainText('No se puede deshacer');
  await page.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await page.getByLabel('PIN de adulto', { exact: true }).fill('246810');
  await page.getByRole('button', { name: 'Reiniciar definitivamente' }).click();
  await expect(page.getByText(/Progreso de Nova Prime reiniciado/)).toBeVisible();

  await page.getByRole('button', { name: 'Borrar perfil' }).click();
  await page.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await page.getByLabel('PIN de adulto', { exact: true }).fill('0000');
  await page.getByRole('button', { name: 'Borrar definitivamente' }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Ese PIN no coincide');
  await page.getByLabel('PIN de adulto', { exact: true }).fill('246810');
  await page.getByRole('button', { name: 'Borrar definitivamente' }).click();
  await expect(page.getByText('Perfil Nova Prime borrado.')).toBeVisible();
});

test('S1 recupera PIN con clave y genera clave nueva', async ({ page }) => {
  const clave = await crearPrimerPerfil(page);
  await page.getByRole('button', { name: 'Cambiar de perfil' }).click();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await page.getByRole('button', { name: 'Cerrar sesión de adulto' }).click();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await page.getByRole('button', { name: 'He olvidado el PIN' }).click();
  await page.getByLabel('Clave de recuperación', { exact: true }).fill(clave);
  await page.getByRole('button', { name: 'Comprobar clave' }).click();
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('135790');
  await page.getByLabel('Repite el PIN').fill('135790');
  await page.getByRole('button', { name: 'Guardar PIN nuevo' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  await expect(page.locator('.clave')).not.toHaveText(clave);
});

test('S1 teclado y movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Publicación' }).click();
  await expect(page.getByRole('heading', { name: 'Publicación y estado del contenido' })).toBeVisible();
  await expect(page.getByText('Accesorios y personalizaciones siguen en standby.')).toBeVisible();
});

test('S2 mapa, zona, temas en orden y gasto de estrellas', async ({ page }) => {
  await crearPrimerPerfil(page);
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  await expect(page.getByText('⭐ 0 estrellas')).toBeVisible();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await expect(page.getByRole('heading', { name: 'Centro de Poder Numérico' })).toBeVisible();
  await expect(page.getByText('0 % · 0 de 11 temas completados.')).toBeVisible();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Explicación', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al mapa' }).click();

  // Saldo sintético de prueba: ganar estrellas es S4.
  await page.evaluate(async () => {
    const bd = await new Promise<IDBDatabase>((resolve, reject) => {
      const peticion = indexedDB.open('academia-superheroes-mate-6', 2);
      peticion.onsuccess = () => resolve(peticion.result);
      peticion.onerror = () => reject(peticion.error);
    });
    const perfiles = await new Promise<any[]>((resolve, reject) => {
      const peticion = bd.transaction('perfiles').objectStore('perfiles').getAll();
      peticion.onsuccess = () => resolve(peticion.result);
      peticion.onerror = () => reject(peticion.error);
    });
    perfiles[0].economia.estrellasSaldo = 10;
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(perfiles[0]);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    bd.close();
  });
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText('⭐ 10 estrellas')).toBeVisible();
  await page.getByRole('button', { name: 'Abrir por 2 estrellas' }).click();
  await expect(page.getByRole('dialog')).toContainText('te quedarán 8');
  await page.getByRole('button', { name: 'Abrir zona' }).click();
  await expect(page.getByRole('heading', { name: 'Laboratorio de Fracciones', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al mapa' }).click();
  await expect(page.getByText('⭐ 8 estrellas')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText('⭐ 8 estrellas')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Entrar en Laboratorio de Fracciones' })).toBeVisible();
});

test('S3 reto con intentos, ayuda, mayoría y estrella', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Explicación', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await expect(page.getByText('Pregunta 1 de 10')).toBeVisible();
  await page.getByLabel('Tu respuesta').fill('999');
  await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await expect(page.getByText(/Te quedan 2 intentos/)).toBeVisible();
  await expect(page.getByText(/Orientación/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Probar otra vez' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pedir pista' })).toBeVisible();
  const respuestas = ['7000', '6.000 + 40 + 0,2 + 0,008', '3,09 < 3,109 < 3,9', 'No: 0,45 < 0,50.', '6000', '8.000 + 30 + 0,4 + 0,006.', '2,053 < 2,305 < 2,35.', '80000', '700.000 + 9.000 + 300 + 6', '90.099 < 90.909 < 99.009'];
  for (const [indice, respuesta] of respuestas.entries()) {
    await page.getByLabel('Tu respuesta').fill(respuesta);
    await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
    await expect(page.getByText('¡Correcto! Buen trabajo.')).toBeVisible();
    await page.getByRole('button', { name: indice === respuestas.length - 1 ? 'Ver resultado' : 'Siguiente ejercicio' }).click();
  }
  await expect(page.getByRole('heading', { name: '¡Tema completado!' })).toBeVisible();
  await expect(page.getByText('Has acertado 10 de 10.')).toBeVisible();
  await expect(page.getByText('⭐ +1 estrella')).toBeVisible();
  await page.getByRole('button', { name: 'Volver a la zona' }).click();
  await expect(page.getByText('9 % · 1 de 11 temas completados.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Empezar MAT-02' })).toBeVisible();
});

test('S4 progreso, créditos e historial', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.getByRole('button', { name: 'Mi progreso' }).click();
  await expect(page.getByRole('heading', { name: 'Mi progreso' })).toBeVisible();
  await expect(page.getByText('0 de 54 temas completados')).toBeVisible();
  await expect(page.getByText('Movimientos recientes')).toBeVisible();
});

test('S5 corazones, bloqueo sin corazones y repaso con recompensa diaria', async ({ page }) => {
  await crearPrimerPerfil(page);
  await expect(page.getByText('5 de 5 corazones')).toBeVisible();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await page.getByLabel('Tu respuesta').fill('999');
  await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await expect(page.getByText(/−1 corazón; te quedan 4/)).toBeVisible();
  await expect(page.getByText('4 de 5 corazones')).toBeVisible();

  // Estado sintético: 0 corazones y 5 errores conocidos para el repaso.
  await page.evaluate(async () => {
    const bd = await new Promise<IDBDatabase>((resolve, reject) => {
      const peticion = indexedDB.open('academia-superheroes-mate-6', 2);
      peticion.onsuccess = () => resolve(peticion.result);
      peticion.onerror = () => reject(peticion.error);
    });
    const perfiles = await new Promise<any[]>((resolve, reject) => {
      const peticion = bd.transaction('perfiles').objectStore('perfiles').getAll();
      peticion.onsuccess = () => resolve(peticion.result);
      peticion.onerror = () => reject(peticion.error);
    });
    perfiles[0].corazones.actuales = 0;
    perfiles[0].corazones.ultimaRecuperacionEn = new Date().toISOString();
    perfiles[0].erroresPendientes = ['EJ-MAT01-T01', 'EJ-MAT01-T02', 'EJ-MAT01-T03', 'EJ-MAT01-T04', 'EJ-MAT01-T05'];
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(perfiles[0]);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    bd.close();
  });
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText('0 de 5 corazones')).toBeVisible();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Explicación', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Empezar el reto' })).toBeDisabled();
  await page.getByRole('button', { name: 'Ir al repaso' }).click();
  await expect(page.getByRole('heading', { name: 'Repaso de errores y refuerzo' })).toBeVisible();
  await expect(page.getByText('Errores pendientes:')).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el repaso' }).click();
  const respuestas = ['7000', '6.000 + 40 + 0,2 + 0,008', '3,09 < 3,109 < 3,9', 'No: 0,45 < 0,50.', '6000'];
  for (const [indice, respuesta] of respuestas.entries()) {
    await page.getByLabel('Tu respuesta').fill(respuesta);
    await page.getByLabel('Tu respuesta').press('Enter'); // envío por teclado, mismo formulario
    await expect(page.getByText('¡Correcto! Error superado.')).toBeVisible();
    await page.getByRole('button', { name: indice === respuestas.length - 1 ? 'Ver resultado del repaso' : 'Siguiente ejercicio' }).click();
  }
  await expect(page.getByRole('heading', { name: '¡Repaso completado!' })).toBeVisible();
  await expect(page.getByText('❤️ +1 corazón')).toBeVisible();
  await expect(page.getByText('⭐ +1 estrella')).toBeVisible();
  await expect(page.getByText('1 de 5 corazones')).toBeVisible();
  await expect(page.getByText('Errores pendientes:')).toBeVisible();
});

test('S6 equipo: recluta por 1 estrella, cambia activo y persiste', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.evaluate(async () => {
    const bd = await new Promise<IDBDatabase>((resolve, reject) => {
      const q = indexedDB.open('academia-superheroes-mate-6', 2);
      q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error);
    });
    const perfiles = await new Promise<any[]>((resolve, reject) => {
      const q = bd.transaction('perfiles').objectStore('perfiles').getAll();
      q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error);
    });
    perfiles[0].economia.estrellasSaldo = 5;
    for (let i = 1; i <= 11; i += 1) {
      const codigo = `MAT-${String(i).padStart(2, '0')}`;
      perfiles[0].progresoTemas[codigo] = { codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() };
    }
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(perfiles[0]);
      tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
    });
    bd.close();
  });
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await page.getByRole('button', { name: 'Equipo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Tu equipo de héroes' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Voltix/ })).toBeVisible();
  await page.locator('[data-reclutar-heroe="voltix"]').click();
  await expect(page.getByRole('dialog')).toContainText('Cuesta 1 estrella');
  await page.getByRole('button', { name: 'Reclutar héroe' }).click();
  await expect(page.getByText(/Voltix reclutado por 1 estrella/)).toBeVisible();
  await expect(page.getByText('Héroe activo: Voltix')).toBeVisible();
  await page.locator('[data-reclutar-heroe="quantor"]').click();
  await page.getByRole('button', { name: 'Reclutar héroe' }).click();
  await page.getByRole('button', { name: 'Activar a Quantor' }).click();
  await expect(page.getByText('Quantor es ahora tu héroe activo.')).toBeVisible();
  await page.getByRole('button', { name: 'Volver al mapa' }).click();
  await expect(page.getByText(/Héroe activo: Quantor/)).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText(/Héroe activo: Quantor/)).toBeVisible();
});

test('S7 villano bloqueado, combate ganado con estrella y persiste', async ({ page }) => {
  await crearPrimerPerfil(page);
  // UX-11 día 1: sin Equipo/Villanos/Omega en la nav.
  await expect(page.getByRole('button', { name: 'Villanos', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Equipo', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Omega', exact: true })).toHaveCount(0);
  await expect(page.getByText('Algo grande te espera al final')).toBeVisible();

  // Estado sintético: zona 1 completada para desbloquear al villano.
  await page.evaluate(async () => {
    const bd = await new Promise<IDBDatabase>((resolve, reject) => {
      const q = indexedDB.open('academia-superheroes-mate-6', 2);
      q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error);
    });
    const perfiles = await new Promise<any[]>((resolve, reject) => {
      const q = bd.transaction('perfiles').objectStore('perfiles').getAll();
      q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error);
    });
    for (let i = 1; i <= 11; i += 1) {
      const codigo = `MAT-${String(i).padStart(2, '0')}`;
      perfiles[0].progresoTemas[codigo] = {
        codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10,
        estrellaGanada: true, actualizadoEn: new Date().toISOString(),
      };
    }
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(perfiles[0]);
      tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
    });
    bd.close();
  });
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText(/Caos Numérico.*Disponible/)).toBeVisible();
  await page.getByRole('button', { name: 'Villanos', exact: true }).click();
  await page.locator('[data-villano="caos-numerico"]').click();
  await expect(page.getByText(/Disponible/)).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el combate' }).click();
  await expect(page.getByRole('heading', { name: 'Contra Caos Numérico' })).toBeVisible();
  await expect(page.getByText('Pregunta 1 de 10')).toBeVisible();
  await page.getByLabel('Tu respuesta').fill('999');
  await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await expect(page.getByText(/−1 corazón; te quedan 4/)).toBeVisible();
  const respuestas = ['7000', '8,38', '34', '−5 < −2 < 0 < +1', '31,55', '102', '8, resto 1', '256', '6, 12, 18, 24, 30.', 'sí; no divisible por 2, 3 o 5 (basta probar primos hasta √31).'];
  for (const [indice, respuesta] of respuestas.entries()) {
    await page.getByLabel('Tu respuesta').fill(respuesta);
    await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
    await expect(page.getByText('¡Correcto! Buen golpe al villano.')).toBeVisible();
    await page.getByRole('button', { name: indice === respuestas.length - 1 ? 'Ver resultado del combate' : 'Siguiente ejercicio' }).click();
  }
  await expect(page.getByRole('heading', { name: /Caos Numérico derrotado/ })).toBeVisible();
  await expect(page.getByText('Has acertado 10 de 10.')).toBeVisible();
  await expect(page.getByText('⭐ +1 estrella')).toBeVisible();
  await expect(page.getByText(/Villanos ganados: 1 de 6/)).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText(/Caos Numérico.*Ganado/)).toBeVisible();
  await page.getByRole('button', { name: 'Mi progreso', exact: true }).click();
  await expect(page.getByText('1 de 6 ganados')).toBeVisible();
});

test('S8 Omega bloqueado, combate final 30 de 30 con insignia y persiste', async ({ page }) => {
  await crearPrimerPerfil(page);
  // UX-11: Omega no se revela hasta 54 temas y 6 villanos.
  await expect(page.getByRole('button', { name: 'Omega', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Mi progreso', exact: true }).click();
  await expect(page.getByText('Desafío final')).toBeVisible();
  await expect(page.getByText('¿Qué es esto?')).toBeVisible();

  // Estado sintético: 54 temas completados y 6 villanos ganados.
  await page.evaluate(async () => {
    const bd = await new Promise<IDBDatabase>((resolve, reject) => {
      const q = indexedDB.open('academia-superheroes-mate-6', 2);
      q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error);
    });
    const perfiles = await new Promise<any[]>((resolve, reject) => {
      const q = bd.transaction('perfiles').objectStore('perfiles').getAll();
      q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error);
    });
    for (let i = 1; i <= 54; i += 1) {
      const codigo = `MAT-${String(i).padStart(2, '0')}`;
      perfiles[0].progresoTemas[codigo] = {
        codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10,
        estrellaGanada: true, actualizadoEn: new Date().toISOString(),
      };
    }
    perfiles[0].zonasAbiertas = ['zona-1', 'zona-2', 'zona-3', 'zona-4', 'zona-5', 'zona-6'];
    for (const villano of Object.values<any>(perfiles[0].villanos)) {
      villano.derrotado = true; villano.combates = 1;
    }
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(perfiles[0]);
      tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
    });
    bd.close();
  });
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText(/Omega Prime, desafío final/)).toBeVisible();
  await expect(page.getByText(/Disponible: 30 preguntas, solo se gana con 30 de 30/)).toBeVisible();
  await page.getByRole('button', { name: 'Omega', exact: true }).click();
  await expect(page.getByText(/Disponible/)).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el combate final' }).click();
  await expect(page.getByRole('heading', { name: 'Contra Omega Prime' })).toBeVisible();
  await expect(page.getByText('Pregunta 1 de 30')).toBeVisible();
  await page.getByLabel('Tu respuesta').fill('999');
  await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await expect(page.getByText(/−1 corazón; te quedan 4/)).toBeVisible();
  const respuestas = [
    '7.000', '8,38', '34', '−5 < −2 < 0 < +1', '31,55',
    '5 partes coloreadas de 6', '12/20', '5/8', '5/7', '3/10',
    '35 €; cada entrada cuesta 7 €.', '0,6 y 60 %.', '30 €; 40 × 0,75.', '30 m.',
    '3 kg por 9,60 €: 3,20 €/kg frente a 3,50 €/kg.',
    'Jarra graduada.', '4,6 m.', '15 cm.', '135 min.', 'Agudo, recto y obtuso.',
    '6 lados.', '8 cm.', '6.', '90°.', 'I.',
    'Solución razonada. 17 y 21', 'Solución razonada. 11', 'Solución razonada. x = 23',
    'Solución razonada. 12 €', 'Solución razonada. Iniciar → sumar 3 a 4 → mostrar 7.',
  ];
  for (const [indice, respuesta] of respuestas.entries()) {
    await page.getByLabel('Tu respuesta').fill(respuesta);
    await page.getByLabel('Tu respuesta').press('Enter');
    await expect(page.getByText('¡Correcto! Buen golpe a Omega Prime.')).toBeVisible();
    await page.getByRole('button', { name: indice === respuestas.length - 1 ? 'Ver resultado del combate final' : 'Siguiente ejercicio' }).click();
  }
  await expect(page.getByRole('heading', { name: /Omega Prime derrotado/ })).toBeVisible();
  await expect(page.getByText('Has acertado 30 de 30.')).toBeVisible();
  await expect(page.getByText('🏅 Insignia Omega conseguida')).toBeVisible();
  await expect(page.getByText(/\+150 de energía/)).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByText(/Ganado, insignia Omega conseguida/)).toBeVisible();
  await page.getByRole('button', { name: 'Mi progreso' }).click();
  await expect(page.getByText(/Insignia Omega conseguida/)).toBeVisible();
});


async function sinViolacionesAxe(page: Page, pantalla: string): Promise<void> {
  const resultados = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(resultados.violations, `${pantalla}: ${JSON.stringify(resultados.violations.map((v) => ({ id: v.id, nodos: v.nodes.map((n) => n.target) })), null, 2)}`).toEqual([]);
}

test('S9 exporta un perfil con PIN e importa añadiendo o sustituyendo', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).first().click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();

  await page.getByRole('button', { name: 'Exportar JSON de Nova' }).click();
  await expect(page.getByRole('dialog')).toContainText('No contiene PIN, hash ni clave');
  await page.getByLabel('PIN de adulto para exportar').fill('0000');
  await page.getByRole('button', { name: 'Descargar JSON' }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Ese PIN no coincide');
  await page.getByLabel('PIN de adulto para exportar').fill('246810');
  const descargaPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar JSON' }).click();
  const descarga = await descargaPromise;
  expect(descarga.suggestedFilename()).toMatch(/^academia-perfil-nova-\d{4}-\d{2}-\d{2}\.json$/);
  const rutaDescarga = await descarga.path();
  if (!rutaDescarga) throw new Error('Sin ruta de descarga');
  const exportado = JSON.parse(await readFile(rutaDescarga, 'utf8')) as Record<string, unknown>;
  expect(exportado.versionExportacion).toBe(8);
  expect((exportado.perfil as Record<string, unknown>).alias).toBe('Nova');
  expect(JSON.stringify(exportado).toLowerCase()).not.toContain('"pin"');
  await expect(page.getByText(/JSON de Nova descargado/)).toBeVisible();

  // Importar el mismo archivo: vista previa y conflicto de alias.
  await page.getByLabel('Archivo JSON del perfil').setInputFiles(rutaDescarga);
  await page.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await page.getByRole('button', { name: 'Revisar archivo' }).click();
  await expect(page.getByRole('heading', { name: 'Vista previa de importación' })).toBeVisible();
  await expect(page.getByText(/Ya existe un perfil con el alias Nova/)).toBeVisible();
  await expect(page.getByLabel('Alias final en este dispositivo')).toHaveValue('Nova 2');
  await page.getByLabel(/Añadir como perfil nuevo/).check();
  await page.getByLabel('PIN de adulto para confirmar la importación').fill('246810');
  await page.getByRole('button', { name: 'Importar perfil' }).click();
  await expect(page.getByText('Perfil Nova 2 importado como perfil nuevo.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Perfiles (2/5)' })).toBeVisible();

  // Otra vez el mismo archivo, ahora sustituyendo Nova.
  await page.getByLabel('Archivo JSON del perfil').setInputFiles(rutaDescarga);
  await page.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await page.getByRole('button', { name: 'Revisar archivo' }).click();
  await page.getByLabel(/Sustituir el perfil existente Nova/).check();
  await page.getByLabel('Alias final en este dispositivo').fill('Nova');
  await page.getByLabel('PIN de adulto para confirmar la importación').fill('246810');
  await page.getByRole('button', { name: 'Importar perfil' }).click();
  await expect(page.getByText('Perfil Nova importado sustituyendo el existente.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Perfiles (2/5)' })).toBeVisible();

  // Archivo inválido: error claro y sin cambios.
  await page.getByLabel('Archivo JSON del perfil').setInputFiles({
    name: 'malo.json', mimeType: 'application/json', buffer: Buffer.from('{"pin":"246810"}'),
  });
  await page.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await page.getByRole('button', { name: 'Revisar archivo' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'No se ha importado nada' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Perfiles (2/5)' })).toBeVisible();
});

test('S9 accesibilidad axe WCAG 2.2 AA y teclado en diálogo', async ({ page }) => {
  await page.goto('/');
  await sinViolacionesAxe(page, 'selector');
  await page.getByRole('button', { name: 'Crear perfil' }).click();
  await sinViolacionesAxe(page, 'editor');
  await page.getByLabel('Alias inventado').fill('Nova');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  await sinViolacionesAxe(page, 'mapa sin PIN de adulto');
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await sinViolacionesAxe(page, 'crear PIN');
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('246810');
  await page.getByLabel('Repite el PIN').fill('246810');
  await page.getByRole('button', { name: 'Crear PIN' }).click();
  await sinViolacionesAxe(page, 'clave');
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await page.getByLabel('La he guardado en un sitio seguro').check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await page.getByRole('button', { name: 'Mapa', exact: true }).click();
  await sinViolacionesAxe(page, 'mapa');
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await sinViolacionesAxe(page, 'zona');
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await sinViolacionesAxe(page, 'tema');
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await sinViolacionesAxe(page, 'reto');
  await page.getByRole('button', { name: 'Mi progreso', exact: true }).click();
  await page.getByRole('button', { name: 'Salir y reanudar luego' }).click();
  await sinViolacionesAxe(page, 'progreso');
  // UX-11 día 1: Equipo/Villanos/Omega ocultos; empty states en progreso.
  await expect(page.getByRole('button', { name: 'Equipo', exact: true })).toHaveCount(0);
  await expect(page.getByText('¿Qué es esto?')).toBeVisible();
  await page.getByRole('button', { name: 'Repaso', exact: true }).click();
  await sinViolacionesAxe(page, 'repaso');
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  await expect(page.getByText(/Contraste alto:/)).toBeVisible();
  await expect(page.getByText(/desactivado/).first()).toBeVisible();
  await sinViolacionesAxe(page, 'ajustes toggles con estado');
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).first().click();
  await sinViolacionesAxe(page, 'panel adulto');
  await page.getByLabel('Contraste alto').check();
  await page.getByLabel('Texto grande').check();
  await page.getByLabel('Movimiento reducido').check();
  await sinViolacionesAxe(page, 'panel con ajustes de accesibilidad');

  // Diálogo exportar: foco dentro, Tab atrapado y Escape cierra.
  await page.getByRole('button', { name: 'Exportar JSON de Nova' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await sinViolacionesAxe(page, 'diálogo exportar');
  await expect(page.getByLabel('PIN de adulto para exportar')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Cancelar' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Descargar JSON' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('PIN de adulto para exportar')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  // UX-15: el foco vuelve al botón que abrió el diálogo.
  await expect(page.getByRole('button', { name: 'Exportar JSON de Nova' })).toBeFocused();
  // En panel, «Más» ya viene abierto: solo abrirlo si Publicación está oculta.
  if (!(await page.getByRole('button', { name: 'Publicación' }).isVisible())) {
    await page.locator('.nav-mas summary').click();
  }
  await page.getByRole('button', { name: 'Publicación' }).click();
  await sinViolacionesAxe(page, 'ruta');
});

test('P0 ajustes sin PIN, TTS, explicación real y economía solvente', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ajustes' }).click();
  await expect(page.getByRole('heading', { name: 'Ajustes' })).toBeVisible();
  await expect(page.getByText('Sin PIN')).toBeVisible();
  await expect(page.getByLabel(/Lectura en voz alta/)).toBeChecked();
  await expect(page.getByRole('button', { name: 'Probar la voz' })).toBeVisible();
  const axe = await new AxeBuilder({ page }).include('#contenido').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations).toEqual([]);
  await crearPrimerPerfil(page);
  await expect(page.getByText(/no hace falta farmear/)).toBeVisible();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await expect(page.getByText(/Idea clave:/)).toBeVisible();
  await expect(page.getByText(/Nota: explicación escrita por Muse y pendiente de validación docente/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Escuchar la explicación' })).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await expect(page.getByRole('button', { name: 'Escuchar la pregunta' })).toBeVisible();
  await page.getByLabel('Tu respuesta').fill('999');
  await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await expect(page.getByText(/Orientación \(MAT-01\)/)).toBeVisible();
});

test('P1 modo simple, apoyo, salir y reanudar, PIN de perfil', async ({ page }) => {
  await crearPrimerPerfil(page);
  await page.getByRole('button', { name: 'Ajustes' }).first().click();
  await page.getByLabel(/Modo simple/).check();
  await expect(page.locator('body.modo-simple')).toBeVisible();
  await page.getByLabel('PIN nuevo de 4 dígitos').fill('1357');
  await page.getByRole('button', { name: 'Poner mi PIN' }).click();
  await expect(page.getByText(/PIN de perfil guardado/)).toBeVisible();
  await page.getByRole('button', { name: 'Mapa' }).click();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await expect(page.getByText(/Dominado.*80 % a primer intento/)).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await expect(page.locator('.formato-respuesta')).toBeVisible();
  await expect(page.getByText('Bloc de notas (no se corrige)')).toBeVisible();
  await expect(page.getByRole('button', { name: /Ayuda extra con 20 de energía/ })).toBeVisible();
  await page.getByRole('button', { name: 'Salir del reto' }).click();
  await expect(page.getByRole('dialog')).toContainText('reanudar donde lo dejaste');
  await page.getByRole('button', { name: 'Salir y reanudar luego' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await page.getByRole('button', { name: /Continuar el reto/ }).click();
  await expect(page.getByText(/Pregunta 1 de/)).toBeVisible();
  const axe = await new AxeBuilder({ page }).include('#contenido').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations).toEqual([]);
});

test('Seguridad+P2/P3 privacidad, glosario en pregunta y PIN 6-8', async ({ page }) => {
  await crearPrimerPerfil(page);
  await expect(page.getByText(/Estás aquí:/)).toBeVisible();
  await page.getByRole('button', { name: 'Ajustes' }).first().click();
  await expect(page.getByRole('heading', { name: 'Privacidad local' })).toBeVisible();
  await expect(page.getByText(/en claro, sin cifrar/)).toBeVisible();
  await page.getByLabel(/Contraste alto/).check();
  await expect(page.locator('body.contraste-alto')).toBeVisible();
  await page.getByRole('button', { name: 'Mapa' }).click();
  await expect(page.getByText(/Deshabilitado: te faltan/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await expect(page.getByText(/Completa el tema anterior para abrirlo/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await expect(page.getByText('Palabras de este tema (glosario)')).toBeVisible();
  await page.getByText('Palabras de este tema (glosario)').click();
  await expect(page.getByText(/Valor posicional/)).toBeVisible();
});

test('UX-B nav por rol, PIN al entrar en adulto, clave ineludible y corazones positivos', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Crear perfil' }).click();
  await page.getByLabel('Alias inventado').fill('Nova');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  await expect(page.locator('.corazones')).toContainText('el repaso te ayuda a recuperarlos');
  const nav = page.getByRole('navigation', { name: 'Navegación principal' });
  await expect(nav.getByRole('button', { name: 'Mapa', exact: true })).toBeVisible();
  await expect(nav.getByRole('button', { name: 'Panel de adulto' })).toBeHidden();
  await expect(nav.getByRole('button', { name: 'Publicación' })).toBeHidden();
  await page.locator('.nav-mas summary').click();
  await expect(nav.getByRole('button', { name: 'Panel de adulto' })).toBeVisible();
  await nav.getByRole('button', { name: 'Panel de adulto' }).click();
  await expect(page.getByRole('heading', { name: 'Crea el PIN de adulto' })).toBeVisible();
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('246810');
  await page.getByLabel('Repite el PIN').fill('246810');
  await page.getByRole('button', { name: 'Crear PIN' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await expect(page.getByText(/Sin esta clave no podrás recuperar el acceso/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continuar' })).toBeDisabled();
  await page.getByLabel('La he guardado en un sitio seguro').check();
  await expect(page.getByRole('button', { name: 'Continuar' })).toBeEnabled();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
});

test('UX-C jerarquía pregunta, siguiente tema, glosario↔tema y cabecera compacta', async ({ page }) => {
  await crearPrimerPerfil(page);
  // Mapa: siguiente tema único + leyenda icono+texto
  await expect(page.locator('.siguiente-paso')).toContainText('▶ Siguiente tema');
  await expect(page.locator('.leyenda-estados')).toContainText('★ Dominado');
  await expect(page.locator('.leyenda-estados')).toContainText('🔒 Bloqueado');
  // Cabecera compacta Mate 8: sin desborde horizontal
  const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(desborde).toBeLessThanOrEqual(0);
  const altoCabecera = await page.locator('.cabecera').evaluate((el) => el.getBoundingClientRect().height);
  expect(altoCabecera).toBeLessThan(140);
  await page.getByRole('button', { name: '▶ Empezar MAT-01 ahora' }).click();
  await expect(page.getByRole('button', { name: 'Glosario de MAT-01' })).toBeVisible();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  // Jerarquía: enunciado antes que respuesta, apoyos secundarios después del formulario
  const orden = await page.evaluate(() => {
    const y = (sel: string) => document.querySelector(sel)?.getBoundingClientRect().top ?? -1;
    return { enunciado: y('.pregunta .enunciado'), respuesta: y('#form-reto'), apoyos: y('.apoyos-secundarios') };
  });
  expect(orden.enunciado).toBeGreaterThanOrEqual(0);
  expect(orden.enunciado).toBeLessThan(orden.respuesta);
  expect(orden.respuesta).toBeLessThan(orden.apoyos);
  await expect(page.getByText('Palabras de este tema (glosario)')).toBeVisible();
  // Glosario completo desde la pregunta y vuelta al tema
  await page.getByText('Palabras de este tema (glosario)').click();
  await page.getByRole('button', { name: 'Ver MAT-01 en el glosario completo' }).click();
  await expect(page.getByRole('heading', { name: 'Glosario', exact: true })).toBeVisible();
  await expect(page.locator('#glosario-resultados')).toContainText('de 108 términos');
  await page.getByRole('button', { name: 'Ir al tema MAT-01' }).click();
  await expect(page.getByRole('button', { name: 'Glosario de MAT-01' })).toBeVisible();
  const axe = await new AxeBuilder({ page }).include('#contenido').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations).toEqual([]);
});
