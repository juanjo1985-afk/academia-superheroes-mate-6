import { expect, test, type Page } from '@playwright/test';
import { EJERCICIOS, EJERCICIOS_REFUERZO, ejerciciosDeTema, type Ejercicio } from '../../src/dominio/ejercicios';
import { ayudasProgresivas, esCorrecta } from '../../src/dominio/motor';
import { ZONAS } from '../../src/dominio/zonas';

/**
 * Cada ejercicio del banco (332 de tema + 108 de refuerzo) forzando los
 * 3 fallos en el navegador: tras cada fallo se comprueba el feedback de
 * error y la ayuda progresiva exacta visible (1, 2 y 3 ayudas), y al
 * agotarse los intentos, la respuesta correcta. Pedido por Juanjo el
 * 31 dic 2026; se ejecuta en el proyecto huawei-mate-8.
 *
 * Corazones: cada fallo en reto cuesta 1 corazón (máx. 5). Para no
 * detener la sesión se adelanta el reloj emulado 30 min antes de cada
 * fallo salvo el primero, usando la recuperación real del diseño
 * (+1 corazón por hora): quedan siempre 4 tras cada fallo.
 * En repaso no se pierden corazones, por diseño.
 */

interface Conteos {
  ejercicios: number;
  errores: number;
  ayudasComprobadas: number;
  opcionMultiple: number;
  escrita: number;
  pistaPropia: number;
  pistaGenerica: number;
  agotados: number;
}

function conteosNuevos(): Conteos {
  return { ejercicios: 0, errores: 0, ayudasComprobadas: 0, opcionMultiple: 0, escrita: 0, pistaPropia: 0, pistaGenerica: 0, agotados: 0 };
}

async function crearPrimerPerfil(page: Page): Promise<void> {
  await page.goto('/');
  await page.getByRole('button', { name: 'Crear perfil' }).click();
  await page.getByLabel('Alias inventado').fill('Nova');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('246810');
  await page.getByLabel('Repite el PIN').fill('246810');
  await page.getByRole('button', { name: 'Crear PIN' }).click();
  await page.getByLabel('La he guardado en un sitio seguro').check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await page.getByRole('button', { name: 'Mapa', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
}

async function sembrar(page: Page, errores?: string[]): Promise<void> {
  await page.evaluate(async (ids: string[] | undefined) => {
    const bd = await new Promise<IDBDatabase>((resolve, reject) => {
      const q = indexedDB.open('academia-superheroes-mate-6', 2);
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => reject(q.error);
    });
    const perfiles = await new Promise<any[]>((resolve, reject) => {
      const q = bd.transaction('perfiles').objectStore('perfiles').getAll();
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => reject(q.error);
    });
    const p = perfiles[0];
    p.corazones.actuales = 5;
    p.corazones.ultimaRecuperacionEn = new Date().toISOString();
    p.zonasAbiertas = ['zona-1', 'zona-2', 'zona-3', 'zona-4', 'zona-5', 'zona-6'];
    p.progresoTemas = {};
    for (let i = 1; i <= 54; i += 1) {
      const codigo = `MAT-${String(i).padStart(2, '0')}`;
      p.progresoTemas[codigo] = { codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() };
    }
    if (ids) p.erroresPendientes = ids;
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(p);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    bd.close();
  }, errores);
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
}

async function sinDesbordamientoPregunta(page: Page, id: string): Promise<void> {
  const problema = await page.evaluate(() => {
    const ancho = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > ancho + 1) return `scrollWidth ${document.documentElement.scrollWidth} > ${ancho}`;
    for (const el of document.querySelectorAll('.pregunta, .pregunta *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.right > ancho + 1.5 || r.left < -1.5) return `${el.tagName} ${Math.round(r.left)}..${Math.round(r.right)}`;
    }
    return '';
  });
  expect(problema, `Desbordamiento con ayudas en ${id}`).toBe('');
}

/** Fuerza 3 fallos en el ejercicio visible y comprueba error + ayudas + solución. */
async function agotarConAyudas(
  page: Page,
  ejercicio: Ejercicio,
  conteos: Conteos,
  opciones: { conCorazones: boolean; primerFalloDelTest: () => boolean },
): Promise<void> {
  await expect(page.locator('.pregunta h3')).toHaveText(ejercicio.enunciado);
  const ayudas = ayudasProgresivas(ejercicio);
  expect(ayudas).toHaveLength(3);
  const erronea = ejercicio.opciones?.find((o) => !esCorrecta(ejercicio, o));
  if (ejercicio.opciones && !erronea) throw new Error(`Sin opción errónea en ${ejercicio.id}`);
  if (!ejercicio.opciones && esCorrecta(ejercicio, 'respuesta-imposible-zzz')) {
    throw new Error(`Respuesta de relleno correcta en ${ejercicio.id}`);
  }
  for (let intento = 1; intento <= 3; intento += 1) {
    if (opciones.conCorazones && !opciones.primerFalloDelTest()) {
      await page.clock.fastForward(60 * 60 * 1000);
    }
    if (ejercicio.opciones) {
      await page.getByRole('radio', { name: erronea!, exact: true }).check();
      await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
    } else {
      await page.getByLabel('Tu respuesta').fill('respuesta-imposible-zzz');
      await page.getByLabel('Tu respuesta').press('Enter');
    }
    conteos.errores += 1;
    const feedback = page.locator('.pregunta .error[role="alert"]');
    await expect(feedback).toBeVisible();
    if (intento < 3) {
      await expect(feedback).toContainText('No es correcto');
      await expect(feedback).toContainText(`Te quedan ${3 - intento} intentos`);
    } else {
      await expect(feedback).toContainText('Se acabaron los intentos');
    }
    if (opciones.conCorazones) {
      await expect(page.locator('.corazones')).toContainText('4 de 5 corazones');
    }
    // Ayuda progresiva exacta: 1 tras el 1.er fallo, 2 tras el 2.º, 3 al agotarse.
    await expect(page.locator('.ayudas li')).toHaveText(ayudas.slice(0, intento));
    conteos.ayudasComprobadas += intento;
  }
  await expect(page.locator('.pregunta .resultado')).toContainText(`Respuesta correcta: ${ejercicio.respuesta}`);
  await sinDesbordamientoPregunta(page, ejercicio.id);
  conteos.ejercicios += 1;
  conteos.agotados += 1;
  if (ejercicio.opciones) conteos.opcionMultiple += 1; else conteos.escrita += 1;
  if (ejercicio.pista?.trim()) conteos.pistaPropia += 1; else conteos.pistaGenerica += 1;
}

for (const zona of ZONAS) {
  const partes: Array<typeof zona.temas> = [];
  for (let i = 0; i < zona.temas.length; i += 8) partes.push(zona.temas.slice(i, i + 8));
  partes.forEach((temasParte, indiceParte) => {
    test(`errores y ayudas: tema ${zona.nombre} parte ${indiceParte + 1}/${partes.length}`, async ({ page }) => {
      await page.clock.install();
      await crearPrimerPerfil(page);
      await sembrar(page);
      await page.getByRole('button', { name: `Entrar en ${zona.nombre}`, exact: true }).click();
      const conteos = conteosNuevos();
      let fallos = 0;
      const primerFalloDelTest = () => { fallos += 1; return fallos === 1; };
      for (const tema of temasParte) {
        await page.getByRole('button', { name: `Repasar ${tema.codigo}` }).click();
        await page.getByRole('button', { name: 'Empezar el reto' }).click();
        const lista = ejerciciosDeTema(tema.codigo);
        for (const [i, ej] of lista.entries()) {
          await agotarConAyudas(page, ej, conteos, { conCorazones: true, primerFalloDelTest });
          await page.getByRole('button', { name: i === lista.length - 1 ? 'Ver resultado' : 'Siguiente ejercicio' }).click();
        }
        await expect(page.getByRole('heading', { name: 'Casi, a reforzar' })).toBeVisible();
        await page.getByRole('button', { name: 'Volver a la zona' }).click();
      }
      const esperados = EJERCICIOS.filter((e) => temasParte.some((t) => t.codigo === e.codigoMat)).length;
      expect(conteos.ejercicios).toBe(esperados);
      expect(conteos.errores).toBe(esperados * 3);
      expect(conteos.ayudasComprobadas).toBe(esperados * 6);
      expect(conteos.agotados).toBe(esperados);
      console.log(`[errores-ayudas] tema ${zona.nombre} parte ${indiceParte + 1}: ${JSON.stringify(conteos)}`);
    });
  });
}

for (const cuarto of [0, 1, 2, 3]) {
  test(`errores y ayudas: refuerzo cuarto ${cuarto + 1} de 4`, async ({ page }) => {
    await page.clock.install();
    await crearPrimerPerfil(page);
    const lote = EJERCICIOS_REFUERZO.slice(cuarto * 27, cuarto * 27 + 27);
    const conteos = conteosNuevos();
    for (let inicio = 0; inicio < lote.length; inicio += 5) {
      const grupo = lote.slice(inicio, inicio + 5);
      // Lotes parametrizados de 5 como errores pendientes; cada ejercicio
      // se agota uno a uno en la sesión de repaso real (sin perder corazones).
      const sesion = grupo.length === 5 ? grupo : [...grupo, ...lote.slice(0, 5 - grupo.length)];
      await sembrar(page, sesion.map((e) => e.id));
      await page.getByRole('button', { name: 'Repaso', exact: true }).click();
      await page.getByRole('button', { name: 'Empezar el repaso' }).click();
      for (const [i, ej] of sesion.entries()) {
        if (i < grupo.length) {
          await agotarConAyudas(page, ej, conteos, { conCorazones: false, primerFalloDelTest: () => false });
        } else {
          // Relleno de sesión ya contado en su grupo: se agota sin contar.
          const descarte = conteosNuevos();
          await agotarConAyudas(page, ej, descarte, { conCorazones: false, primerFalloDelTest: () => false });
        }
        await page.getByRole('button', { name: i === sesion.length - 1 ? 'Ver resultado del repaso' : 'Siguiente ejercicio' }).click();
      }
      await expect(page.getByRole('heading', { name: 'Repaso sin completar' })).toBeVisible();
    }
    expect(conteos.ejercicios).toBe(27);
    expect(conteos.errores).toBe(81);
    expect(conteos.ayudasComprobadas).toBe(162);
    expect(conteos.agotados).toBe(27);
    console.log(`[errores-ayudas] refuerzo cuarto ${cuarto + 1}: ${JSON.stringify(conteos)}`);
  });
}
