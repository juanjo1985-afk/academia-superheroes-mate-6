// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { montarAplicacion } from '../../src/pantallas/aplicacion';
import { crearPerfilSintetico, type PerfilAlumno } from '../../src/dominio/modelo';
import { guardarConfigAdulto, guardarPerfil, listarPerfiles, NOMBRE_BD } from '../../src/datos/indexeddb';
import { normalizarClave, type ConfigAdulto, type Verificador } from '../../src/dominio/seguridad';
import { ejerciciosDeTema, type Ejercicio } from '../../src/dominio/ejercicios';
import { seleccionarRepaso } from '../../src/dominio/corazones';
import { seleccionarCombate } from '../../src/dominio/villanos';
import { seleccionarOmega } from '../../src/dominio/omega';
import { ZONAS } from '../../src/dominio/zonas';
import { crearExportacionPerfil } from '../../src/dominio/intercambio';

const PIN = '246810';
const CLAVE = 'ABCD-EFGH-JKLM-NPQR-STUV';
let raiz: HTMLElement;
let descargas: string[] = [];

async function limpiarBd(): Promise<void> {
  await new Promise<void>((resolve) => {
    const peticion = indexedDB.deleteDatabase(NOMBRE_BD);
    peticion.onsuccess = () => resolve();
    peticion.onerror = () => resolve();
    peticion.onblocked = () => resolve();
  });
}

// Verificador de siembra con pocas iteraciones: comprobarVerificador usa las
// guardadas, así la suite no paga PBKDF2 de 210k en cada montaje.
async function verificadorRapido(secreto: string): Promise<Verificador> {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: 1000 }, clave, 256);
  const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
  return { algoritmo: 'PBKDF2-SHA256', iteraciones: 1000, sal: b64(sal), hash: b64(new Uint8Array(bits)) };
}

async function configPin(): Promise<ConfigAdulto> {
  const ahora = new Date().toISOString();
  return {
    pin: await verificadorRapido(PIN),
    recuperacion: await verificadorRapido(normalizarClave(CLAVE)),
    intentosFallidos: 0, bloqueadoHasta: null, creadoEn: ahora, actualizadoEn: ahora,
  };
}

function perfilBase(alias = 'Nova', id = 'perfil-1'): PerfilAlumno {
  const p = crearPerfilSintetico();
  p.id = id;
  p.alias = alias;
  return p;
}

async function montar(perfiles: PerfilAlumno[] = [], conPin = false): Promise<void> {
  await limpiarBd();
  for (const p of perfiles) await guardarPerfil(p);
  if (conPin) await guardarConfigAdulto(await configPin());
  document.body.innerHTML = '<div id="app"></div>';
  raiz = document.querySelector('#app')!;
  await montarAplicacion(raiz);
}

const texto = () => raiz.textContent ?? '';
async function esperar(condicion: () => boolean, descripcion = ''): Promise<void> {
  await vi.waitFor(() => expect(condicion(), `${descripcion} || ${texto().slice(0, 2500)}`).toBe(true), { timeout: 8000, interval: 10 });
}
const esperarTexto = (t: string) => esperar(() => texto().includes(t), `texto: ${t}`);

function clic(selector: string): void {
  const el = raiz.querySelector<HTMLElement>(selector);
  if (!el) throw new Error(`Sin elemento ${selector}. Vista: ${texto().slice(0, 300)}`);
  el.click();
}
function campo(formId: string, nombre: string, valor: string): void {
  const input = raiz.querySelector<HTMLInputElement>(`#${formId} [name="${nombre}"]`);
  if (!input) throw new Error(`Sin campo ${nombre} en ${formId}`);
  input.value = valor;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
function enviar(formId: string): void {
  const form = raiz.querySelector<HTMLFormElement>(`#${formId}`);
  if (!form) throw new Error(`Sin formulario ${formId}. Vista: ${texto().slice(0, 300)}`);
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}
async function enviarPin(formId: string, pin: string, pin2?: string): Promise<void> {
  campo(formId, 'pin', pin);
  if (pin2 !== undefined) campo(formId, 'pin2', pin2);
  enviar(formId);
}
function responder(formId: string, ejercicio: Ejercicio, correcta = true): void {
  const valor = correcta ? ejercicio.respuesta : 'respuesta-imposible-999';
  const radios = [...raiz.querySelectorAll<HTMLInputElement>(`#${formId} input[name="respuesta"]`)];
  if (radios.length > 1 || radios[0]?.type === 'radio') {
    const elegido = correcta ? radios.find((r) => r.value === valor) : radios.find((r) => r.value !== ejercicio.respuesta);
    if (!elegido) throw new Error(`Sin opción para ${ejercicio.id}`);
    elegido.checked = true;
  } else {
    campo(formId, 'respuesta', valor);
  }
  enviar(formId);
}
async function responderYSiguiente(formId: string, siguiente: string, ejercicio: Ejercicio, correcta = true): Promise<void> {
  responder(formId, ejercicio, correcta);
  await esperar(() => !!raiz.querySelector(siguiente), `botón ${siguiente}`);
  clic(siguiente);
}
function completarZona(p: PerfilAlumno, indiceZona: number): void {
  const zona = ZONAS[indiceZona]!;
  for (const tema of zona.temas) {
    p.progresoTemas[tema.codigo] = {
      codigoMat: tema.codigo, estado: 'completado', intentos: 6, aciertos: 6,
      estrellaGanada: true, actualizadoEn: new Date().toISOString(),
    };
  }
  if (!p.zonasAbiertas.includes(zona.id)) p.zonasAbiertas.push(zona.id);
}
function completarTodo(p: PerfilAlumno): void {
  ZONAS.forEach((_, i) => completarZona(p, i));
  for (const v of Object.values(p.villanos)) { v.derrotado = true; v.combates = 1; }
}

beforeEach(() => {
  descargas = [];
  URL.createObjectURL = vi.fn(() => 'blob:prueba');
  URL.revokeObjectURL = vi.fn();
  HTMLAnchorElement.prototype.click = function (this: HTMLAnchorElement) { descargas.push(this.download); };
});

describe('aplicación DOM: primer uso y reto', () => {
  it('UX-B sin perfiles: publicación, crear perfil al mapa, PIN al entrar en adulto y clave ineludible', async () => {
    await montar();
    expect(texto()).toContain('Elige tu perfil');
    expect(texto()).toContain('Contenido en revisión. Úsalo con un adulto.');
    clic('[data-nav="ruta"]');
    expect(texto()).toContain('NO_VALIDADO');
    expect(texto()).toContain('Publicación y estado del contenido');
    expect(texto()).toContain('Catalán desactivado');
    clic('[data-nav="panel"]');
    expect(texto()).toContain('Crea el PIN de adulto');
    clic('[data-cancelar]');
    expect(texto()).toContain('Elige tu perfil');

    clic('[data-crear]');
    expect(texto()).toContain('Crea tu héroe o heroína');
    expect(texto()).toContain('128 combinaciones');
    // Alias inválido.
    campo('form-perfil', 'alias', 'N');
    enviar('form-perfil');
    await esperarTexto('Crea tu héroe');
    expect(raiz.querySelector('[role="alert"]')).not.toBeNull();
    // Cambiar base re-renderiza peinados/trajes y conserva el alias.
    campo('form-perfil', 'alias', 'Nova');
    const heroina = raiz.querySelector<HTMLInputElement>('input[name="base"][value="heroina"]')!;
    heroina.checked = true;
    heroina.dispatchEvent(new Event('input', { bubbles: true }));
    expect(raiz.querySelector<HTMLInputElement>('input[name="alias"]')!.value).toBe('Nova');
    // Cambiar peinado/tono/traje actualiza la vista previa.
    const tono = raiz.querySelector<HTMLInputElement>('input[name="tono"][value="3"]')!;
    tono.checked = true;
    tono.dispatchEvent(new Event('input', { bubbles: true }));
    expect(texto()).toContain('Vista previa');
    enviar('form-perfil');
    await esperarTexto('Hola, Nova');
    expect(texto()).toContain('El PIN de adulto se pondrá al entrar en la zona de adulto');
    expect(raiz.querySelector('.nav-mas summary')?.textContent).toContain('Más');
    expect(raiz.querySelector('[data-nav="panel"]')?.closest('details')).not.toBeNull();
    clic('[data-nav="panel"]');
    await esperarTexto('Crea el PIN de adulto');
    // PIN que no coincide.
    await enviarPin('form-pin-inicial', PIN, '1111');
    await esperarTexto('debe tener de 6 a 8 dígitos y coincidir');
    await enviarPin('form-pin-inicial', PIN, PIN);
    await esperarTexto('Clave de recuperación');
    const clave = raiz.querySelector('.clave')!.textContent!;
    expect(clave.length).toBeGreaterThan(10);
    expect(raiz.querySelector('nav')).toBeNull();
    expect(texto()).toContain('Sin esta clave no podrás recuperar el acceso si olvidas el PIN');
    expect(texto()).toContain('La he guardado en un sitio seguro');
    const boton = raiz.querySelector<HTMLButtonElement>('[data-clave-ok]')!;
    expect(boton.disabled).toBe(true);
    const casilla = raiz.querySelector<HTMLInputElement>('#clave-guardada')!;
    casilla.checked = true;
    casilla.dispatchEvent(new Event('change', { bubbles: true }));
    expect(boton.disabled).toBe(false);
    boton.click();
    await esperarTexto('Panel de adulto');
    clic('[data-nav="mapa"]');
    await esperarTexto('Hola, Nova');
    expect(texto()).toContain('Centro de Poder Numérico');
    expect(texto()).toContain('5 de 5 corazones');
    const guardados = await listarPerfiles();
    expect(guardados.ok && guardados.valor).toHaveLength(1);
  });

  it('reto completo: vacío, fallo con ayuda, aciertos, resultado y progreso', async () => {
    const p = perfilBase();
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    expect(texto()).toContain('Hola, Nova');
    clic('[data-zona="zona-1"]');
    expect(texto()).toContain('MAT-01');
    expect(texto()).toContain('Al final de esta zona hay un combate');
    expect(texto()).not.toContain('Caos Numérico');
    clic('[data-tema="MAT-01"]');
    expect(texto()).toContain('Explicación');
    clic('[data-empezar-reto]');
    const ejercicios = ejerciciosDeTema('MAT-01');
    expect(texto()).toContain(ejercicios[0]!.enunciado);
    // Respuesta vacía no consume intento.
    enviar('form-reto');
    await esperarTexto('Escribe o elige una respuesta');
    // Fallo: pierde corazón y muestra ayuda.
    responder('form-reto', ejercicios[0]!, false);
    await esperarTexto('−1 corazón; te quedan 4');
    expect(texto()).toContain('Ayudas');
    // UX-11 día 1: Equipo ni siquiera aparece en la nav durante el reto.
    expect(raiz.querySelector('[data-nav="equipo"]')).toBeNull();
    expect(texto()).toContain('Pregunta 1 de');
    expect(texto()).not.toContain('Tu equipo de héroes');
    // Acierta esta y el resto.
    await responderYSiguiente('form-reto', '[data-siguiente]', ejercicios[0]!);
    for (const ejercicio of ejercicios.slice(1)) {
      await esperarTexto(ejercicio.enunciado);
      await responderYSiguiente('form-reto', '[data-siguiente]', ejercicio);
    }
    await esperarTexto('¡Tema completado!');
    expect(texto()).toContain('+1 estrella');
    expect(texto()).toContain('de energía');
    clic('[data-nav="progreso"]');
    expect(texto()).toContain('Mi progreso');
    expect(texto()).toContain('1 de 54 temas');
    clic('[data-nav="mapa"]');
    clic('[data-zona="zona-1"]');
    expect(texto()).toContain('★ Dominado');
    // Repetir tema completado: sin estrella duplicada al cerrar.
    clic('[data-tema="MAT-01"]');
    expect(texto()).toContain('★ Dominado');
    clic('[data-nav="mapa"]');
    expect(texto()).toContain('Hola, Nova');
  });

  it('sin corazones: tema bloqueado y repaso recupera; repaso sin completar', async () => {
    const p = perfilBase();
    p.corazones.actuales = 0;
    p.erroresPendientes = [ejerciciosDeTema('MAT-01')[0]!.id];
    const sesion = seleccionarRepaso(structuredClone(p));
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    clic('[data-zona="zona-1"]');
    clic('[data-tema="MAT-01"]');
    expect(texto()).toContain('Toca repasar para recuperar corazones');
    expect(texto()).toContain('El repaso te ayuda a recuperar corazones');
    expect(raiz.querySelector<HTMLButtonElement>('[data-empezar-reto]')!.disabled).toBe(true);
    clic('[data-nav="repaso"]');
    expect(texto()).toContain('Errores pendientes:');
    clic('[data-empezar-repaso]');
    // Primera: fallo y luego acierto (error superado).
    responder('form-repaso', sesion[0]!, false);
    await esperarTexto('En repaso no pierdes corazones');
    await responderYSiguiente('form-repaso', '[data-siguiente-repaso]', sesion[0]!);
    for (const ejercicio of sesion.slice(1)) {
      await esperarTexto(ejercicio.enunciado);
      await responderYSiguiente('form-repaso', '[data-siguiente-repaso]', ejercicio);
    }
    await esperarTexto('¡Repaso completado!');
    expect(texto()).toContain('+1 estrella');
    expect(texto()).toContain('1 de 5 corazones');
  });

  it('repaso sin mayoría: agota intentos y no da recompensa', async () => {
    const p = perfilBase();
    const sesion = seleccionarRepaso(structuredClone(p));
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    clic('[data-nav="repaso"]');
    clic('[data-empezar-repaso]');
    for (const [i, ejercicio] of sesion.entries()) {
      await esperarTexto(ejercicio.enunciado);
      if (i < 3) {
        for (let intento = 0; intento < 3; intento++) {
          responder('form-repaso', ejercicio, false);
          await esperar(() => texto().includes('Se acabaron los intentos') || texto().includes('no pierdes corazones'));
        }
        await esperarTexto('Respuesta correcta:');
        clic('[data-siguiente-repaso]');
      } else {
        await responderYSiguiente('form-repaso', '[data-siguiente-repaso]', ejercicio);
      }
    }
    await esperarTexto('Repaso sin completar');
  });

  it('último corazón en reto detiene y manda al repaso; Geometrix evita pérdida', async () => {
    const p = perfilBase();
    p.corazones.actuales = 1;
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    clic('[data-zona="zona-1"]');
    clic('[data-tema="MAT-01"]');
    clic('[data-empezar-reto]');
    responder('form-reto', ejerciciosDeTema('MAT-01')[0]!, false);
    await esperarTexto('Toca repasar: completar el repaso te devuelve 1 corazón');
    clic('[data-siguiente]');
    await esperarTexto('El repaso te ayuda a recuperar corazones');

    const g = perfilBase('Geo', 'perfil-geo');
    g.heroes.geometrix.reclutado = true;
    g.heroeActivo = 'geometrix';
    await montar([g], true);
    clic('[data-entrar="perfil-geo"]');
    expect(texto()).toContain('Héroe activo:');
    expect(texto()).toContain('Geometrix');
    clic('[data-zona="zona-1"]');
    clic('[data-tema="MAT-01"]');
    clic('[data-empezar-reto]');
    responder('form-reto', ejerciciosDeTema('MAT-01')[0]!, false);
    await esperarTexto('Geometrix evitó que perdieras un corazón');
    expect(texto()).toContain('5 de 5 corazones');
  });

  it('recuperación offline de corazones al montar', async () => {
    const p = perfilBase();
    p.corazones.actuales = 2;
    p.corazones.ultimaRecuperacionEn = new Date(Date.now() - 3 * 3600_000).toISOString();
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    expect(texto()).toContain('5 de 5 corazones');
  });
});

describe('aplicación DOM: zonas, equipo, villanos y Omega', () => {
  it('abrir zona con diálogo cancelar/confirmar y reclutar/activar héroe', async () => {
    const p = perfilBase();
    p.economia.estrellasSaldo = 10;
    p.economia.estrellasHistoricas = 10;
    p.heroes.voltix.reclutado = true;
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    expect(texto()).toContain('Puedes abrirla ahora');
    clic('[data-abrir-zona="zona-2"]');
    expect(texto()).toContain('Abrir Laboratorio de Fracciones');
    expect(texto()).toContain('te quedarán 8');
    // Escape cierra el diálogo.
    raiz.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(raiz.querySelector('.dialogo')).toBeNull();
    // UX-15: el foco vuelve al control que abrió el diálogo.
    expect(document.activeElement).toBe(raiz.querySelector('[data-abrir-zona="zona-2"]'));
    clic('[data-abrir-zona="zona-2"]');
    clic('[data-abrir-cancelar]');
    expect(raiz.querySelector('.dialogo')).toBeNull();
    expect(document.activeElement).toBe(raiz.querySelector('[data-abrir-zona="zona-2"]'));
    clic('[data-abrir-zona="zona-2"]');
    clic('[data-abrir-confirmar]');
    await esperarTexto('Laboratorio de Fracciones abierta por 2 estrellas');
    clic('[data-nav="equipo"]');
    expect(texto()).toContain('Tu equipo de héroes');
    expect(texto()).toContain('Voltix');
    clic('[data-activar-heroe="voltix"]');
    await esperarTexto('Voltix es ahora tu héroe activo');
    expect(texto()).toContain('6 corazones');
    // Reclutar Fractia con diálogo.
    clic('[data-reclutar-heroe="fractia"]');
    expect(texto()).toContain('Reclutar a Fractia');
    clic('[data-reclutar-cancelar]');
    clic('[data-reclutar-heroe="fractia"]');
    clic('[data-reclutar-confirmar]');
    await esperarTexto('Fractia reclutado por 1 estrella');
    clic('[data-activar-heroe="fractia"]');
    await esperarTexto('Fractia es ahora tu héroe activo');
    clic('[data-nav="repaso"]');
    expect(texto()).toContain('+2 corazones');
  });

  it('villano bloqueado, disponible y combate ganado; repetir', async () => {
    const p = perfilBase();
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    // UX-11 día 1: Villanos no aparece en la nav ni en el mapa.
    expect(raiz.querySelector('[data-nav="villanos"]')).toBeNull();
    expect(raiz.querySelector('[data-nav="equipo"]')).toBeNull();
    expect(raiz.querySelector('[data-nav="omega"]')).toBeNull();
    expect(texto()).toContain('Algo grande te espera al final');
    expect(texto()).not.toContain('Caos Numérico');

    const q = perfilBase('Luna', 'perfil-2');
    completarZona(q, 0);
    const combate = seleccionarCombate(structuredClone(q), 'caos-numerico');
    await montar([q], true);
    clic('[data-entrar="perfil-2"]');
    clic('[data-nav="villanos"]');
    clic('[data-villano="caos-numerico"]');
    expect(texto()).toContain('Disponible');
    clic('[data-empezar-combate]');
    // Vacío y fallo antes de ganar.
    enviar('form-combate');
    await esperarTexto('Escribe o elige una respuesta');
    responder('form-combate', combate[0]!, false);
    await esperarTexto('−1 corazón; te quedan 4');
    await responderYSiguiente('form-combate', '[data-siguiente-combate]', combate[0]!);
    for (const ejercicio of combate.slice(1)) {
      await esperarTexto(ejercicio.enunciado);
      await responderYSiguiente('form-combate', '[data-siguiente-combate]', ejercicio);
    }
    await esperarTexto('derrotado!');
    expect(texto()).toContain('+1 estrella');
    expect(texto()).toContain('1 de 6');
    clic('[data-villano="caos-numerico"]');
    expect(texto()).toContain('Repetir combate');
    expect(texto()).toContain('misma energía');
  });

  it('Omega bloqueado, disponible, 29/30 pierde y 30/30 gana con insignia', { timeout: 120000 }, async () => {
    const p = perfilBase();
    await montar([p], true);
    clic('[data-entrar="perfil-1"]');
    // UX-11: Omega no se revela hasta 54 temas y 6 villanos.
    expect(raiz.querySelector('[data-nav="omega"]')).toBeNull();
    clic('[data-nav="progreso"]');
    expect(texto()).toContain('Desafío final');
    expect(texto()).toContain('¿Qué es esto?');
    expect(texto()).toContain('Energía:');

    const q = perfilBase('Sol', 'perfil-3');
    completarTodo(q);
    const seleccion = seleccionarOmega(structuredClone(q));
    await montar([q], true);
    clic('[data-entrar="perfil-3"]');
    clic('[data-nav="omega"]');
    expect(texto()).toContain('Disponible');
    clic('[data-empezar-omega]');
    for (const [i, ejercicio] of seleccion.entries()) {
      await esperarTexto(ejercicio.enunciado);
      if (i === 0) {
        for (let intento = 0; intento < 3; intento++) {
          responder('form-omega', ejercicio, false);
          await esperar(() => texto().includes('Se acabaron los intentos') || texto().includes('−1 corazón'));
        }
        await esperarTexto('Respuesta correcta:');
        clic('[data-siguiente-omega]');
      } else {
        await responderYSiguiente('form-omega', '[data-siguiente-omega]', ejercicio);
      }
    }
    await esperarTexto('Omega Prime sigue en pie');
    expect(texto()).toContain('29 de 30');
    // Al perder/no perfecto no se muestra el Omega dañado.
    expect(document.querySelector('img[alt="Omega Prime dañado a mitad del combate"]')).toBeNull();
    expect(document.querySelector('img[alt="Omega Prime derrotado"]')).toBeNull();
    clic('[data-nav="omega"]');
    // Segunda vez: rotación distinta, pleno.
    const q2 = structuredClone(q);
    q2.omega.combates = 1;
    const seleccion2 = seleccionarOmega(q2);
    clic('[data-empezar-omega]');
    for (const [i, ejercicio] of seleccion2.entries()) {
      await esperarTexto(ejercicio.enunciado);
      if (i === 13) expect(document.querySelector('img[alt="Omega Prime dañado a mitad del combate"]')).toBeNull();
      if (i === 14) expect(document.querySelector('img[alt="Omega Prime dañado a mitad del combate"]')).not.toBeNull();
      await responderYSiguiente('form-omega', '[data-siguiente-omega]', ejercicio);
    }
    await esperarTexto('¡Omega Prime derrotado!');
    expect(document.querySelector('img[alt="Omega Prime derrotado"]')).not.toBeNull();
    expect(texto()).toContain('Insignia Omega conseguida');
    expect(texto()).toContain('+150 de energía');
    clic('[data-nav="progreso"]');
    expect(texto()).toContain('Insignia Omega conseguida');
    clic('[data-nav="omega"]');
    expect(texto()).toContain('Repetir el combate final');
  });
});

describe('aplicación DOM: panel de adulto', () => {
  async function entrarPanel(): Promise<void> {
    clic('[data-nav="panel"]');
    await esperarTexto('Introduce el PIN de adulto');
    await enviarPin('form-pin', '0000');
    await esperarTexto('Ese PIN no coincide');
    await enviarPin('form-pin', PIN);
    await esperar(() => raiz.querySelector('#titulo-vista')?.textContent === 'Panel de adulto');
  }
  function ponerArchivo(formId: string, contenido: string, nombre: string): void {
    // jsdom no tiene DataTransfer ni recoge files definidos a mano en FormData;
    // se sustituye solo el transporte del archivo, la importación es la real.
    vi.stubGlobal('File', window.File);
    const archivo = new window.File([contenido], nombre, { type: 'application/json' });
    const input = raiz.querySelector<HTMLInputElement>(`#${formId} input[name="archivo"]`)!;
    Object.defineProperty(input, 'files', { value: [archivo], configurable: true });
    const FormDataReal = window.FormData;
    class FormDataConArchivo extends FormDataReal {
      override get(nombreCampo: string): FormDataEntryValue | null {
        return nombreCampo === 'archivo' ? archivo : super.get(nombreCampo);
      }
    }
    vi.stubGlobal('FormData', FormDataConArchivo);
  }

  it('PIN, ajustes, cambiar PIN, exportar e importar añadir/sustituir/cancelar', { timeout: 120000 }, async () => {
    const p = perfilBase();
    completarZona(p, 0);
    await montar([p], true);
    await entrarPanel();
    expect(texto()).toContain('Progreso de Nova');
    expect(texto()).toContain('Importar un perfil JSON');
    // Ajustes de accesibilidad.
    for (const clave of ['movimientoReducido', 'contrasteAlto', 'textoGrande', 'sonido']) {
      const casilla = raiz.querySelector<HTMLInputElement>(`[data-ajuste="${clave}"]`)!;
      casilla.checked = true;
      casilla.dispatchEvent(new Event('change', { bubbles: true }));
      await esperar(() => {
        const actual = raiz.querySelector<HTMLInputElement>(`[data-ajuste="${clave}"]`);
        return actual !== casilla && actual?.checked === true && texto().includes('Ajuste guardado');
      });
    }
    expect(document.body.classList.contains('contraste-alto')).toBe(true);
    // Cambiar PIN: actual mal, nuevo que no coincide, correcto.
    campo('form-cambiar-pin', 'actual', '0000');
    campo('form-cambiar-pin', 'nuevo', '135790');
    campo('form-cambiar-pin', 'nuevo2', '135790');
    enviar('form-cambiar-pin');
    await esperarTexto('Ese PIN no coincide');
    campo('form-cambiar-pin', 'actual', PIN);
    campo('form-cambiar-pin', 'nuevo', '135790');
    campo('form-cambiar-pin', 'nuevo2', '9999');
    enviar('form-cambiar-pin');
    await esperarTexto('debe tener de 6 a 8 dígitos y coincidir');
    campo('form-cambiar-pin', 'actual', PIN);
    campo('form-cambiar-pin', 'nuevo', '135790');
    campo('form-cambiar-pin', 'nuevo2', '135790');
    enviar('form-cambiar-pin');
    await esperarTexto('PIN cambiado');
    const pinNuevo = '135790';
    // Exportar: cancelar, PIN mal, PIN bien descarga.
    clic('[data-exportar="perfil-1"]');
    expect(texto()).toContain('Exportar a Nova');
    clic('[data-exportar-cancelar]');
    expect(raiz.querySelector('.dialogo')).toBeNull();
    clic('[data-exportar="perfil-1"]');
    await enviarPin('form-exportar', '0000');
    await esperarTexto('Ese PIN no coincide');
    await enviarPin('form-exportar', pinNuevo);
    await esperarTexto('JSON de Nova descargado');
    expect(descargas).toHaveLength(1);
    expect(descargas[0]).toContain('.json');
    // Importar archivo inválido.
    ponerArchivo('form-importar', 'no es json', 'mal.json');
    campo('form-importar', 'pin', pinNuevo);
    enviar('form-importar');
    await esperarTexto('No se ha importado nada');
    // Importar válido con conflicto de alias: cancelar primero.
    const exportado = crearExportacionPerfil(perfilBase('Nova', 'perfil-importado'));
    if (!exportado.ok) throw new Error(exportado.mensaje);
    const contenido = JSON.stringify(exportado.valor);
    ponerArchivo('form-importar', contenido, 'nova.json');
    campo('form-importar', 'pin', pinNuevo);
    enviar('form-importar');
    await esperarTexto('Vista previa de importación');
    expect(texto()).toContain('Ya existe un perfil con el alias Nova');
    clic('[data-importar-cancelar]');
    await esperarTexto('Importación cancelada');
    // Añadir como nuevo.
    ponerArchivo('form-importar', contenido, 'nova.json');
    campo('form-importar', 'pin', pinNuevo);
    enviar('form-importar');
    await esperarTexto('Vista previa de importación');
    campo('form-confirmar-importacion', 'pin', pinNuevo);
    enviar('form-confirmar-importacion');
    await esperarTexto('importado como perfil nuevo');
    expect(texto()).toContain('Perfiles (2/5)');
    // Sustituir el existente.
    ponerArchivo('form-importar', contenido, 'nova.json');
    campo('form-importar', 'pin', pinNuevo);
    enviar('form-importar');
    await esperarTexto('Vista previa de importación');
    const sustituir = raiz.querySelector<HTMLInputElement>('input[name="modo"][value="sustituir"]')!;
    sustituir.checked = true;
    campo('form-confirmar-importacion', 'alias', 'Nova');
    campo('form-confirmar-importacion', 'pin', pinNuevo);
    enviar('form-confirmar-importacion');
    await esperarTexto('importado sustituyendo el existente');
    // Cerrar sesión y volver a pedir PIN.
    clic('[data-cerrar-sesion]');
    await esperarTexto('Sesión de adulto cerrada');
    clic('[data-nav="panel"]');
    await esperarTexto('Introduce el PIN de adulto');
    clic('[data-cancelar]');
    await esperarTexto('Elige tu perfil');
  });

  it('editar, crear otro, reiniciar y borrar con doble confirmación', async () => {
    const p = perfilBase();
    completarZona(p, 0);
    await montar([p], true);
    await entrarPanel();
    clic('[data-editar="perfil-1"]');
    expect(texto()).toContain('Edita alias y avatar');
    campo('form-perfil', 'alias', 'Nova Prime');
    enviar('form-perfil');
    await esperarTexto('Hola, Nova Prime');
    clic('[data-nav="panel"]');
    await esperar(() => raiz.querySelector('#titulo-vista')?.textContent === 'Panel de adulto');
    clic('[data-crear]');
    campo('form-perfil', 'alias', 'Leo');
    enviar('form-perfil');
    await esperarTexto('Hola, Leo');
    clic('[data-nav="selector"]');
    expect(texto()).toContain('Entrar como Leo');
    clic('[data-nav="panel"]');
    await esperar(() => raiz.querySelector('#titulo-vista')?.textContent === 'Panel de adulto');
    // Reiniciar: cancelar, PIN mal, PIN bien.
    clic('[data-reiniciar="perfil-1"]');
    expect(texto()).toContain('No se puede deshacer');
    clic('[data-sensible-cancelar]');
    clic('[data-reiniciar="perfil-1"]');
    clic('[data-sensible-paso2]');
    await enviarPin('form-sensible', '0000');
    await esperarTexto('Ese PIN no coincide');
    await enviarPin('form-sensible', PIN);
    await esperarTexto('reiniciado');
    // Borrar Leo.
    const botonBorrar = [...raiz.querySelectorAll<HTMLButtonElement>('[data-borrar]')]
      .find((b) => b.getAttribute('aria-label')?.includes('Leo'))!;
    botonBorrar.click();
    expect(texto()).toContain('Borrar Leo');
    clic('[data-sensible-paso2]');
    await enviarPin('form-sensible', PIN);
    await esperarTexto('Perfil Leo borrado');
    expect(texto()).toContain('Perfiles (1/5)');
  }, 30000);

  it('recuperar PIN con clave: mal, bien, PIN nuevo y clave nueva', async () => {
    await montar([perfilBase()], true);
    clic('[data-nav="panel"]');
    await esperarTexto('Introduce el PIN de adulto');
    clic('[data-recuperar]');
    expect(texto()).toContain('Introduce la clave de recuperación');
    campo('form-recuperar', 'clave', 'XXXX-XXXX');
    enviar('form-recuperar');
    await esperarTexto('no es correcta');
    campo('form-recuperar', 'clave', CLAVE.toLowerCase());
    enviar('form-recuperar');
    await esperarTexto('Crea un PIN nuevo');
    await enviarPin('form-pin-nuevo', '135790', '9999');
    await esperarTexto('debe tener de 6 a 8 dígitos y coincidir');
    await enviarPin('form-pin-nuevo', '135790', '135790');
    await esperarTexto('Clave de recuperación');
    const casilla = raiz.querySelector<HTMLInputElement>('#clave-guardada')!;
    casilla.checked = true;
    casilla.dispatchEvent(new Event('change', { bubbles: true }));
    clic('[data-clave-ok]');
    await esperar(() => raiz.querySelector('#titulo-vista')?.textContent === 'Panel de adulto');
  }, 30000);

  it('máximo de 5 perfiles en selector y panel; diálogo con Tab atrapado', async () => {
    const perfiles = [1, 2, 3, 4, 5].map((i) => perfilBase(`Alias${i}`, `perfil-${i}`));
    await montar(perfiles, true);
    expect(texto()).toContain('Máximo alcanzado');
    await entrarPanel();
    expect(texto()).toContain('Perfiles (5/5)');
    expect(raiz.querySelector('[data-crear]')).toBeNull();
    clic('[data-borrar="perfil-1"]');
    const dialogo = raiz.querySelector('.dialogo')!;
    const botones = [...dialogo.querySelectorAll<HTMLButtonElement>('button')];
    botones.at(-1)!.focus();
    raiz.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(document.activeElement).toBe(botones[0]);
    raiz.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }));
    expect(document.activeElement).toBe(botones.at(-1));
    clic('[data-sensible-cancelar]');
  }, 30000);
});
