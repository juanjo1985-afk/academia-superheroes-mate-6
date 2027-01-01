import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { EJERCICIOS, EJERCICIOS_REFUERZO, ejerciciosDeTema, type Ejercicio } from '../../src/dominio/ejercicios';
import { esCorrecta } from '../../src/dominio/motor';
import { ZONAS } from '../../src/dominio/zonas';
import { GLOSARIO } from '../../src/dominio/glosario';
import { seleccionarCombate } from '../../src/dominio/villanos';
import { seleccionarOmega } from '../../src/dominio/omega';
import { seleccionarRepaso } from '../../src/dominio/corazones';
import { crearPerfilSintetico } from '../../src/dominio/modelo';

/**
 * Cobertura Playwright completa en los 3 dispositivos emulados
 * (Huawei Mate 8 principal, iPhone 14 WebKit, Samsung Tab 10 supuesto):
 * todas las pantallas/estados con axe y sin desbordamiento horizontal,
 * los 332 ejercicios de tema y los 108 de refuerzo respondidos en el
 * navegador por lotes parametrizados, las 54 explicaciones y el glosario.
 */

const revisadas: string[] = [];

async function sinDesbordamiento(page: Page, nombre: string, soloPregunta = false): Promise<void> {
  const problemas = await page.evaluate((solo: boolean) => {
    const ancho = document.documentElement.clientWidth;
    const salida: string[] = [];
    if (document.documentElement.scrollWidth > ancho + 1) {
      salida.push(`scrollWidth ${document.documentElement.scrollWidth} > ${ancho}`);
    }
    for (const el of document.querySelectorAll(solo ? '.pregunta, .pregunta *' : 'body *')) {
      const r = el.getBoundingClientRect();
      const estilo = getComputedStyle(el);
      if (estilo.display === 'none' || estilo.visibility === 'hidden' || r.width === 0) continue;
      if (el.classList.contains('sr-solo') || el.classList.contains('saltar')) continue;
      // UX-C: la nav móvil es una fila desplazable a propósito; sus botones
      // fuera del viewport no son desbordamiento de página.
      let enDesplazable = false;
      for (let p = el.parentElement; p; p = p.parentElement) {
        const ep = getComputedStyle(p);
        if ((ep.overflowX === 'auto' || ep.overflowX === 'scroll') && p.scrollWidth > p.clientWidth + 1) { enDesplazable = true; break; }
      }
      if (!enDesplazable && (r.right > ancho + 1.5 || r.left < -1.5)) {
        salida.push(`${el.tagName}.${String(el.className).slice(0, 40)} ${Math.round(r.left)}..${Math.round(r.right)} "${(el.textContent ?? '').trim().slice(0, 40)}"`);
      }
      if (el instanceof HTMLElement && el.tagName === 'BUTTON' && el.scrollWidth > el.clientWidth + 2 && estilo.overflowX === 'hidden') {
        salida.push(`botón con texto cortado: "${(el.textContent ?? '').trim().slice(0, 40)}"`);
      }
    }
    return salida.slice(0, 15);
  }, soloPregunta);
  expect(problemas, `Desbordamiento en ${nombre}`).toEqual([]);
}

async function pantalla(page: Page, nombre: string, conAxe = true): Promise<void> {
  revisadas.push(nombre);
  console.log(`[pantalla] ${nombre}`);
  await sinDesbordamiento(page, nombre);
  if (conAxe) {
    const resultados = await new AxeBuilder({ page }).include('#contenido')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      resultados.violations,
      `Axe en ${nombre}: ${JSON.stringify(resultados.violations.map((v) => ({ id: v.id, nodos: v.nodes.map((n) => n.target) })))}`,
    ).toEqual([]);
  }
}

async function crearPrimerPerfil(page: Page): Promise<string> {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Elige tu perfil' })).toBeVisible();
  await page.getByRole('button', { name: 'Crear perfil' }).click();
  await page.getByLabel('Alias inventado').fill('Nova');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('246810');
  await page.getByLabel('Repite el PIN').fill('246810');
  await page.getByRole('button', { name: 'Crear PIN' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  const clave = (await page.locator('.clave').textContent())?.trim() ?? '';
  await page.getByLabel('La he guardado en un sitio seguro').check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await page.getByRole('button', { name: 'Mapa', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
  return clave;
}

interface Siembra {
  estrellas?: number;
  corazones?: number;
  temasCompletados?: number;
  zonasAbiertas?: boolean;
  villanosGanados?: number;
  errores?: string[];
  heroesReclutados?: boolean;
}

async function sembrar(page: Page, siembra: Siembra): Promise<void> {
  await page.evaluate(async (s: Siembra) => {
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
    if (s.estrellas !== undefined) { p.economia.estrellasSaldo = s.estrellas; p.economia.estrellasHistoricas = Math.max(p.economia.estrellasHistoricas, s.estrellas); }
    if (s.corazones !== undefined) { p.corazones.actuales = s.corazones; p.corazones.ultimaRecuperacionEn = new Date().toISOString(); }
    if (s.temasCompletados !== undefined) {
      p.progresoTemas = {};
      for (let i = 1; i <= s.temasCompletados; i += 1) {
        const codigo = `MAT-${String(i).padStart(2, '0')}`;
        p.progresoTemas[codigo] = { codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() };
      }
    }
    if (s.zonasAbiertas) p.zonasAbiertas = ['zona-1', 'zona-2', 'zona-3', 'zona-4', 'zona-5', 'zona-6'];
    if (s.villanosGanados !== undefined) {
      Object.values<any>(p.villanos).forEach((v, i) => {
        v.derrotado = i < (s.villanosGanados ?? 0);
        v.combates = v.derrotado ? 1 : 0;
        v.recompensaAplicada = v.derrotado;
        v.derrotadoEn = v.derrotado ? new Date().toISOString() : null;
      });
    }
    if (s.errores) p.erroresPendientes = s.errores;
    if (s.heroesReclutados) {
      for (const h of Object.values<any>(p.heroes)) { h.reclutado = true; h.reclutadoEn = new Date().toISOString(); }
      p.heroeActivo = 'voltix';
    }
    await new Promise<void>((resolve, reject) => {
      const tx = bd.transaction('perfiles', 'readwrite');
      tx.objectStore('perfiles').put(p);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    bd.close();
  }, siembra);
  await page.reload();
  await page.getByRole('button', { name: 'Entrar como Nova' }).click();
  await expect(page.getByRole('heading', { name: 'Hola, Nova' })).toBeVisible();
}

async function responderCorrecto(page: Page, ejercicio: Ejercicio, ultimo: boolean, botonFinal: string): Promise<void> {
  await expect(page.locator('.pregunta h3')).toHaveText(ejercicio.enunciado);
  await sinDesbordamiento(page, `ejercicio ${ejercicio.id}`, true);
  if (ejercicio.opciones) {
    const correcta = ejercicio.opciones.find((o) => esCorrecta(ejercicio, o));
    if (!correcta) throw new Error(`Sin opción correcta en ${ejercicio.id}`);
    await page.getByRole('radio', { name: correcta, exact: true }).check();
    await page.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  } else {
    await page.getByLabel('Tu respuesta').fill(ejercicio.respuesta);
    await page.getByLabel('Tu respuesta').press('Enter');
  }
  const feedback = page.locator('.pregunta .resultado');
  try {
    await feedback.waitFor({ state: 'visible', timeout: 4000 });
  } catch {
    throw new Error(`Respuesta no aceptada en ${ejercicio.id}: ${await page.locator('.pregunta').innerText()}`);
  }
  await page.getByRole('button', { name: ultimo ? botonFinal : 'Siguiente ejercicio' }).click();
}

async function responderMal(page: Page, veces = 3): Promise<void> {
  for (let i = 0; i < veces; i += 1) {
    await page.getByLabel('Tu respuesta').fill('respuesta-imposible-zzz');
    await page.getByLabel('Tu respuesta').press('Enter');
    await page.waitForTimeout(60);
  }
}

test('completo: acceso, glosario, publicación y panel de adulto', async ({ page }) => {
  await page.goto('/');
  await pantalla(page, 'selector sin perfiles');

  // Glosario completo: 108 términos, búsqueda y filtros por zona y tema.
  await page.getByRole('button', { name: 'Glosario', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Glosario', exact: true })).toBeVisible();
  await expect(page.getByText(`${GLOSARIO.length} de ${GLOSARIO.length} términos`)).toBeVisible();
  await expect(page.locator('.glosario-termino dt')).toHaveCount(GLOSARIO.length);
  await pantalla(page, 'glosario completo');
  await page.getByLabel('Buscar en el glosario').fill('perimetro');
  await expect(page.locator('.glosario-termino dt', { hasText: 'Perímetro' })).toBeVisible();
  await pantalla(page, 'glosario búsqueda');
  await page.getByLabel('Zona', { exact: true }).selectOption('zona-2', { force: true });
  await expect(page.getByText(/Sin resultados/)).toBeVisible();
  await pantalla(page, 'glosario sin resultados');
  await page.getByRole('button', { name: 'Limpiar filtros' }).click();
  await expect(page.getByText(`${GLOSARIO.length} de ${GLOSARIO.length} términos`)).toBeVisible();
  await page.getByLabel('Tema', { exact: true }).selectOption('MAT-29', { force: true });
  await expect(page.getByText(`2 de ${GLOSARIO.length} términos`)).toBeVisible();
  await pantalla(page, 'glosario filtro tema');

  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Publicación' }).click();
  await expect(page.getByRole('heading', { name: 'Publicación y estado del contenido' })).toBeVisible();
  await pantalla(page, 'publicación');

  const clave = await crearPrimerPerfil(page);
  await pantalla(page, 'mapa tras crear perfil');
  await page.getByRole('button', { name: 'Cambiar de perfil' }).click();
  await pantalla(page, 'selector con perfil');

  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await expect(page.getByRole('heading', { name: 'Panel de adulto' })).toBeVisible();
  await pantalla(page, 'panel de adulto');
  await page.getByLabel('Contraste alto').check();
  await page.getByLabel('Texto grande').check();
  await page.getByLabel('Movimiento reducido').check();
  await pantalla(page, 'panel con ajustes de accesibilidad');
  await page.getByLabel('Contraste alto').uncheck();
  await page.getByLabel('Texto grande').uncheck();
  await page.getByLabel('Movimiento reducido').uncheck();

  // Exportar, vista previa de importación e importación rechazada.
  await page.getByRole('button', { name: 'Exportar JSON de Nova' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await pantalla(page, 'diálogo exportar');
  await page.getByLabel('PIN de adulto para exportar').fill('246810');
  const descargaPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar JSON' }).click();
  const ruta = await (await descargaPromise).path();
  if (!ruta) throw new Error('Sin descarga de exportación');
  await page.getByLabel('Archivo JSON del perfil').setInputFiles(ruta);
  await page.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await page.getByRole('button', { name: 'Revisar archivo' }).click();
  await expect(page.getByRole('heading', { name: 'Vista previa de importación' })).toBeVisible();
  await pantalla(page, 'vista previa importación');
  await page.getByRole('button', { name: 'Cancelar importación' }).click();
  await page.getByLabel('Archivo JSON del perfil').setInputFiles({
    name: 'malo.json', mimeType: 'application/json', buffer: Buffer.from('{"pin":"246810"}'),
  });
  await page.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await page.getByRole('button', { name: 'Revisar archivo' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'No se ha importado nada' })).toBeVisible();
  await pantalla(page, 'importación rechazada');

  // Diálogo sensible en dos pasos, sin borrar.
  await page.getByRole('button', { name: 'Borrar perfil de Nova', exact: true }).click();
  await pantalla(page, 'diálogo borrar paso 1');
  await page.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await pantalla(page, 'diálogo borrar paso 2');
  await page.getByRole('button', { name: 'Cancelar' }).click();

  // Cerrar sesión, PIN, recuperación y PIN nuevo.
  await page.getByRole('button', { name: 'Cerrar sesión de adulto' }).click();
  await page.locator('.nav-mas summary').click();
  await page.getByRole('button', { name: 'Panel de adulto' }).click();
  await expect(page.getByRole('heading', { name: 'Introduce el PIN de adulto' })).toBeVisible();
  await pantalla(page, 'entrada PIN');
  await page.getByRole('button', { name: 'He olvidado el PIN' }).click();
  await pantalla(page, 'recuperación');
  await page.getByLabel('Clave de recuperación', { exact: true }).fill(clave);
  await page.getByRole('button', { name: 'Comprobar clave' }).click();
  await expect(page.getByRole('heading', { name: 'Crea un PIN nuevo' })).toBeVisible();
  await pantalla(page, 'PIN nuevo');
  await page.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('135790');
  await page.getByLabel('Repite el PIN').fill('135790');
  await page.getByRole('button', { name: 'Guardar PIN nuevo' }).click();
  await expect(page.getByRole('heading', { name: 'Clave de recuperación' })).toBeVisible();
  await pantalla(page, 'clave nueva');
  console.log(`Pantallas/estados acceso+glosario+panel: ${revisadas.length}`);
});

test('completo: juego básico, equipo, repaso, villanos y Omega bloqueados', async ({ page }) => {
  await crearPrimerPerfil(page);
  await pantalla(page, 'mapa zonas bloqueadas');

  // Diálogo abrir zona con saldo sintético.
  await sembrar(page, { estrellas: 5 });
  await page.getByRole('button', { name: 'Abrir por 2 estrellas' }).click();
  await expect(page.getByRole('dialog')).toContainText('Laboratorio de Fracciones');
  await pantalla(page, 'diálogo abrir zona');
  await page.getByRole('button', { name: 'Cancelar' }).click();

  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await pantalla(page, 'zona 1 temas en orden');
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Explicación', exact: true })).toBeVisible();
  await pantalla(page, 'tema explicación');
  await page.getByRole('button', { name: 'Glosario de MAT-01' }).click();
  await expect(page.getByText(`2 de ${GLOSARIO.length} términos`)).toBeVisible();
  await pantalla(page, 'glosario desde tema');
  await page.getByRole('button', { name: 'Mapa', exact: true }).click();
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await page.getByRole('button', { name: 'Empezar el reto' }).click();
  await pantalla(page, 'reto primera pregunta');
  await responderMal(page, 1);
  await expect(page.getByText(/Orientación/)).toBeVisible();
  await pantalla(page, 'reto fallo con ayuda');
  const ejercicios = ejerciciosDeTema('MAT-01');
  for (const [i, ej] of ejercicios.entries()) {
    await responderCorrecto(page, ej, i === ejercicios.length - 1, 'Ver resultado');
  }
  await expect(page.getByRole('heading', { name: '¡Tema completado!' })).toBeVisible();
  await pantalla(page, 'resultado tema completado');
  await page.getByRole('button', { name: 'Volver a la zona' }).click();
  await pantalla(page, 'zona con progreso');

  await page.getByRole('button', { name: 'Mi progreso' }).click();
  await pantalla(page, 'mi progreso');
  // UX-11: Equipo se revela al completar la primera zona.
  await expect(page.getByRole('button', { name: 'Equipo', exact: true })).toHaveCount(0);
  await sembrar(page, { temasCompletados: 11 });
  await page.getByRole('button', { name: 'Equipo', exact: true }).click();
  await pantalla(page, 'equipo sin reclutar');
  await page.locator('[data-reclutar-heroe="voltix"]').click();
  await pantalla(page, 'diálogo reclutar héroe');
  await page.getByRole('button', { name: 'Reclutar héroe' }).click();
  await expect(page.getByText(/Héroe activo: Voltix/)).toBeVisible();
  await pantalla(page, 'equipo héroe activo');

  // Repaso: primero sin completar (3 fallos totales, 2 aciertos), luego completado.
  const perfilRepaso = crearPerfilSintetico();
  perfilRepaso.progresoTemas['MAT-01'] = { codigoMat: 'MAT-01', estado: 'completado', intentos: 11, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() };
  const sesion = seleccionarRepaso(perfilRepaso);
  await page.getByRole('button', { name: 'Repaso', exact: true }).click();
  await pantalla(page, 'repaso introducción');
  await page.getByRole('button', { name: 'Empezar el repaso' }).click();
  await pantalla(page, 'repaso primera pregunta');
  for (const [i, ej] of sesion.entries()) {
    if (i < 3) {
      await expect(page.locator('.pregunta h3')).toHaveText(ej.enunciado);
      await responderMal(page, 3);
      await expect(page.getByText(/Respuesta correcta/)).toBeVisible();
      if (i === 0) await pantalla(page, 'repaso fallo con solución');
      await page.getByRole('button', { name: i === sesion.length - 1 ? 'Ver resultado del repaso' : 'Siguiente ejercicio' }).click();
    } else {
      await responderCorrecto(page, ej, i === sesion.length - 1, 'Ver resultado del repaso');
    }
  }
  await expect(page.getByRole('heading', { name: 'Repaso sin completar' })).toBeVisible();
  await pantalla(page, 'repaso resultado sin completar');
  await page.getByRole('button', { name: 'Otro repaso' }).click();
  await page.getByRole('button', { name: 'Empezar el repaso' }).click();
  // Segunda sesión: errores ya resueltos o no, se responde leyendo el enunciado.
  for (let i = 0; i < 5; i += 1) {
    const enunciado = await page.locator('.pregunta h3').textContent();
    const ej = [...EJERCICIOS, ...EJERCICIOS_REFUERZO].find((e) => e.enunciado === enunciado);
    if (!ej) throw new Error(`Ejercicio de repaso no identificado: ${enunciado}`);
    await responderCorrecto(page, ej, i === 4, 'Ver resultado del repaso');
  }
  await expect(page.getByRole('heading', { name: '¡Repaso completado!' })).toBeVisible();
  await pantalla(page, 'repaso resultado completado');

  await page.getByRole('button', { name: 'Villanos', exact: true }).click();
  await pantalla(page, 'villanos revelados tras zona 1');
  await page.locator('[data-villano="caos-numerico"]').click();
  await pantalla(page, 'villano disponible detalle');
  // UX-11: Omega aún no se revela.
  await expect(page.getByRole('button', { name: 'Omega', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Mi progreso' }).click();
  await pantalla(page, 'omega sin revelar en progreso');

  // Sin corazones: teoría y glosario abiertos, reto bloqueado.
  await sembrar(page, { corazones: 0 });
  await pantalla(page, 'mapa sin corazones');
  await page.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await page.getByRole('button', { name: 'Repasar MAT-01' }).click();
  await expect(page.getByRole('button', { name: 'Empezar el reto' })).toBeDisabled();
  await pantalla(page, 'tema sin corazones');
  console.log(`Pantallas/estados juego básico: ${revisadas.length}`);
});

test('completo: estados avanzados, combate, Omega ganado y las 6 zonas', async ({ page }) => {
  await crearPrimerPerfil(page);
  await sembrar(page, { temasCompletados: 11, estrellas: 20, corazones: 5 });
  await pantalla(page, 'mapa villano disponible');
  await page.getByRole('button', { name: 'Villanos', exact: true }).click();
  await pantalla(page, 'villanos uno disponible');
  await page.locator('[data-villano="caos-numerico"]').click();
  await pantalla(page, 'villano disponible detalle');
  await page.getByRole('button', { name: 'Empezar el combate' }).click();
  await pantalla(page, 'combate primera pregunta');
  await responderMal(page, 1);
  await pantalla(page, 'combate fallo con ayuda');
  const combate = seleccionarCombate(crearPerfilSintetico(), 'caos-numerico');
  for (const [i, ej] of combate.entries()) {
    await responderCorrecto(page, ej, i === combate.length - 1, 'Ver resultado del combate');
  }
  await expect(page.getByRole('heading', { name: /Caos Numérico derrotado/ })).toBeVisible();
  await pantalla(page, 'combate resultado ganado');
  await page.getByRole('button', { name: 'Volver a villanos' }).click();
  await pantalla(page, 'villanos uno ganado');
  await page.locator('[data-villano="caos-numerico"]').click();
  await pantalla(page, 'villano ganado detalle');

  await sembrar(page, { temasCompletados: 54, zonasAbiertas: true, villanosGanados: 6, estrellas: 30, corazones: 5, heroesReclutados: true });
  await pantalla(page, 'mapa todo completado omega disponible');
  for (const zona of ZONAS) {
    await page.getByRole('button', { name: `Entrar en ${zona.nombre}`, exact: true }).click();
    await expect(page.getByRole('heading', { name: zona.nombre, exact: true })).toBeVisible();
    await pantalla(page, `zona completada ${zona.id}`);
    await page.getByRole('button', { name: 'Volver al mapa' }).click();
  }
  await page.getByRole('button', { name: 'Equipo', exact: true }).click();
  await pantalla(page, 'equipo todos reclutados');
  await page.getByRole('button', { name: 'Omega', exact: true }).click();
  await pantalla(page, 'omega disponible');
  await page.getByRole('button', { name: 'Empezar el combate final' }).click();
  await pantalla(page, 'omega combate primera pregunta');
  await responderMal(page, 1);
  await pantalla(page, 'omega combate fallo');
  const omega = seleccionarOmega(crearPerfilSintetico());
  expect(omega).toHaveLength(30);
  for (const [i, ej] of omega.entries()) {
    await responderCorrecto(page, ej, i === omega.length - 1, 'Ver resultado del combate final');
  }
  await expect(page.getByRole('heading', { name: /Omega Prime derrotado/ })).toBeVisible();
  await expect(page.getByAltText('Omega Prime derrotado')).toBeVisible();
  await pantalla(page, 'omega resultado ganado');
  await page.getByRole('button', { name: 'Volver a Omega Prime' }).click();
  await pantalla(page, 'omega ganado');
  await page.getByRole('button', { name: 'Mi progreso' }).first().click();
  await pantalla(page, 'progreso con insignia omega');
  console.log(`Pantallas/estados avanzados: ${revisadas.length}`);
});

for (const zona of ZONAS) {
  const partes: Array<typeof zona.temas> = [];
  for (let i = 0; i < zona.temas.length; i += 8) partes.push(zona.temas.slice(i, i + 8));
  partes.forEach((temasParte, indiceParte) => {
  test(`completo: ejercicios y explicaciones de ${zona.nombre} parte ${indiceParte + 1}/${partes.length}`, async ({ page }) => {
    await crearPrimerPerfil(page);
    await sembrar(page, { temasCompletados: 54, zonasAbiertas: true, corazones: 5 });
    await page.getByRole('button', { name: `Entrar en ${zona.nombre}`, exact: true }).click();
    let ejercicios = 0;
    let explicaciones = 0;
    for (const [indiceTema, tema] of temasParte.entries()) {
      await page.getByRole('button', { name: `Repasar ${tema.codigo}` }).click();
      await expect(page.getByRole('heading', { name: tema.titulo })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Explicación', exact: true })).toBeVisible();
      await expect(page.getByText(/pendiente de validación docente/)).toBeVisible();
      explicaciones += 1;
      await sinDesbordamiento(page, `explicación ${tema.codigo}`);
      if (indiceTema === 0) await pantalla(page, `explicación ${tema.codigo} con axe`);
      await page.getByRole('button', { name: 'Empezar el reto' }).click();
      const lista = ejerciciosDeTema(tema.codigo);
      for (const [i, ej] of lista.entries()) {
        await responderCorrecto(page, ej, i === lista.length - 1, 'Ver resultado');
        ejercicios += 1;
      }
      await expect(page.getByRole('heading', { name: '¡Tema completado!' })).toBeVisible();
      await page.getByRole('button', { name: 'Volver a la zona' }).click();
    }
    const esperados = EJERCICIOS.filter((e) => temasParte.some((t) => t.codigo === e.codigoMat)).length;
    expect(ejercicios).toBe(esperados);
    expect(explicaciones).toBe(temasParte.length);
    console.log(`${zona.nombre} parte ${indiceParte + 1}: ${ejercicios} ejercicios, ${explicaciones} explicaciones`);
  });
  });
}

for (const mitad of [0, 1, 2, 3]) {
  test(`completo: ejercicios de refuerzo cuarto ${mitad + 1} de 4`, async ({ page }) => {
    await crearPrimerPerfil(page);
    const lote = EJERCICIOS_REFUERZO.slice(mitad * 27, mitad * 27 + 27);
    let respondidos = 0;
    for (let inicio = 0; inicio < lote.length; inicio += 5) {
      const grupo = lote.slice(inicio, inicio + 5);
      // Lotes parametrizados: los 5 ejercicios del grupo entran como errores
      // pendientes y se responden uno a uno en la sesión de repaso real.
      const sesion = grupo.length === 5 ? grupo : [...grupo, ...lote.slice(0, 5 - grupo.length)];
      await sembrar(page, { errores: sesion.map((e) => e.id), corazones: 5 });
      await page.getByRole('button', { name: 'Repaso', exact: true }).click();
      await page.getByRole('button', { name: 'Empezar el repaso' }).click();
      for (const [i, ej] of sesion.entries()) {
        await responderCorrecto(page, ej, i === sesion.length - 1, 'Ver resultado del repaso');
        if (i < grupo.length) respondidos += 1;
      }
      await expect(page.getByRole('heading', { name: '¡Repaso completado!' })).toBeVisible();
    }
    expect(respondidos).toBe(27);
    console.log(`Refuerzo cuarto ${mitad + 1}: ${respondidos} ejercicios`);
  });
}
