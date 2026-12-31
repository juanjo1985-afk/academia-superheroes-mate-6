// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IMAGENES, type ClaveImagen } from '../../src/activos/imagenes';
import { avatarHtml, capasAvatar, descripcionAvatar } from '../../src/componentes/avatar';
import { escudoSvg } from '../../src/componentes/escudo';
import { CONTRATOS, SPRINTS } from '../../src/dominio/contratos';
import type { AvatarPerfil, BaseAvatar, PerfilAlumno, Resultado, TonoPiel } from '../../src/dominio/modelo';
import { PEINADOS, TRAJES } from '../../src/dominio/perfiles';
import { montarInicio } from '../../src/pantallas/inicio';
import { MARCADOR_QA, instalarQa } from '../../src/qa/api';

type Guardar = (perfil: PerfilAlumno) => Promise<Resultado<PerfilAlumno>>;
type Leer = (id: string) => Promise<Resultado<PerfilAlumno | null>>;

// Por defecto se delega en la implementación real de IndexedDB (con
// fake-indexeddb); cada test puede sustituir una operación para forzar
// las ramas de error de la vista de datos.
const control = vi.hoisted(() => ({
  guardar: null as Guardar | null,
  leer: null as Leer | null,
}));

vi.mock('../../src/datos/indexeddb', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../src/datos/indexeddb')>();
  return {
    ...actual,
    guardarPerfil: (perfil: PerfilAlumno) =>
      control.guardar ? control.guardar(perfil) : actual.guardarPerfil(perfil),
    leerPerfil: (id: string) => (control.leer ? control.leer(id) : actual.leerPerfil(id)),
  };
});

// main.ts monta la aplicación completa; aquí solo se comprueba su cableado.
const montarAplicacionMock = vi.hoisted(() =>
  vi.fn(async (raiz: HTMLElement) => {
    raiz.innerHTML = '<p data-app-montada>Aplicación montada</p>';
  }),
);
vi.mock('../../src/pantallas/aplicacion', () => ({ montarAplicacion: montarAplicacionMock }));

function montar(): HTMLElement {
  const raiz = document.createElement('div');
  document.body.append(raiz);
  montarInicio(raiz);
  return raiz;
}

function botonVista(raiz: HTMLElement, vista: string): HTMLButtonElement {
  const boton = raiz.querySelector<HTMLButtonElement>(`[data-vista="${vista}"]`);
  if (!boton) throw new Error(`Falta el botón de la vista ${vista}`);
  return boton;
}

function irA(raiz: HTMLElement, vista: string): void {
  botonVista(raiz, vista).click();
}

function tituloVista(raiz: HTMLElement): HTMLHeadingElement {
  const titulo = raiz.querySelector<HTMLHeadingElement>('#titulo-vista');
  if (!titulo) throw new Error('Falta #titulo-vista');
  return titulo;
}

function tarjetas(raiz: HTMLElement): Array<{ estado: string; titulo: string; texto: string }> {
  return [...raiz.querySelectorAll('.tarjeta')].map((tarjeta) => ({
    estado: tarjeta.querySelector('.estado')?.textContent ?? '',
    titulo: tarjeta.querySelector('h3')?.textContent ?? '',
    texto: tarjeta.querySelectorAll('p')[1]?.textContent ?? '',
  }));
}

beforeEach(() => {
  document.body.innerHTML = '';
  control.guardar = null;
  control.leer = null;
  delete (window as unknown as Record<string, unknown>)[MARCADOR_QA];
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('montarInicio: cabecera, navegación y pie', () => {
  it('pinta marca, título, escudo y pie reales de S0', () => {
    const raiz = montar();
    expect(raiz.querySelector('.marca')?.textContent).toBe('Academia de Superhéroes');
    expect(raiz.querySelector('h1')?.textContent).toBe('Mate 6.º');
    expect(raiz.querySelector('.cabecera')?.textContent).toContain(
      'Aprender matemáticas con misiones, héroes y villanos. Base S0, sin humo.',
    );
    const escudo = raiz.querySelector('header svg.escudo');
    expect(escudo?.querySelector('title')?.textContent).toBe('Escudo de la Academia');
    expect(raiz.querySelector('footer.pie')?.textContent).toBe(
      'Sprint 0 · Repo privado · Código MIT · Contenido no licenciado ni validado todavía',
    );
    expect(raiz.querySelector('main#contenido.contenido')).not.toBeNull();
  });

  it('ofrece las cinco vistas en orden, con aria-current solo en la activa', () => {
    const raiz = montar();
    const nav = raiz.querySelector('nav.nav');
    expect(nav?.getAttribute('aria-label')).toBe('Pantallas del Sprint 0');
    const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-vista]')];
    expect(botones.map((b) => [b.dataset.vista, b.textContent, b.type])).toEqual([
      ['inicio', 'Inicio', 'button'],
      ['estado', 'Estado S0', 'button'],
      ['ruta', 'Ruta S1-S10', 'button'],
      ['datos', 'Datos sintéticos', 'button'],
      ['accesibilidad', 'Accesibilidad', 'button'],
    ]);
    expect(botones.map((b) => b.getAttribute('aria-current'))).toEqual([
      'page',
      null,
      null,
      null,
      null,
    ]);

    irA(raiz, 'ruta');
    const trasRuta = [...raiz.querySelectorAll<HTMLButtonElement>('[data-vista]')];
    expect(trasRuta.map((b) => b.getAttribute('aria-current'))).toEqual([
      null,
      null,
      'page',
      null,
      null,
    ]);
  });

  it('al cambiar de vista mueve el foco al título de la vista', () => {
    const raiz = montar();
    expect(document.activeElement).not.toBe(tituloVista(raiz));
    for (const vista of ['estado', 'ruta', 'datos', 'accesibilidad', 'inicio']) {
      irA(raiz, vista);
      const titulo = tituloVista(raiz);
      expect(titulo.getAttribute('tabindex')).toBe('-1');
      expect(document.activeElement).toBe(titulo);
      const seccion = raiz.querySelector('main section');
      expect(seccion?.getAttribute('aria-labelledby')).toBe('titulo-vista');
    }
  });

  it('volver a pulsar la vista activa la repinta sin romper', () => {
    const raiz = montar();
    irA(raiz, 'inicio');
    expect(tituloVista(raiz).textContent).toBe('La Academia está en construcción');
    expect(botonVista(raiz, 'inicio').getAttribute('aria-current')).toBe('page');
  });

  it('remontar sobre la misma raíz sustituye el contenido anterior', () => {
    const raiz = montar();
    irA(raiz, 'accesibilidad');
    montarInicio(raiz);
    expect(tituloVista(raiz).textContent).toBe('La Academia está en construcción');
    expect(raiz.querySelectorAll('header.cabecera')).toHaveLength(1);
    expect(raiz.querySelectorAll('[data-vista]')).toHaveLength(5);
  });
});

describe('montarInicio: vista inicio', () => {
  it('muestra el aviso honesto de S0 y sus tres tarjetas', () => {
    const raiz = montar();
    expect(raiz.querySelector('.eyebrow')?.textContent).toBe('Sprint 0 · Gobierno y base técnica');
    expect(tituloVista(raiz).textContent).toBe('La Academia está en construcción');
    expect(raiz.querySelector('.intro')?.textContent).toBe(
      'Esta pantalla real de S0 deja la base preparada. Todavía no hay perfiles de alumnado, ' +
        'ejercicios jugables, héroes ni villanos: llegan en los sprints siguientes y aquí no se fingen.',
    );
    expect(tarjetas(raiz)).toEqual([
      {
        estado: 'Real en S0',
        titulo: 'Base técnica',
        texto: 'Vite, TypeScript estricto, pruebas unitarias y E2E.',
      },
      {
        estado: 'Inventariado',
        titulo: 'Contenido bruto',
        texto: '54 temas y 440 registros marcados como no validados.',
      },
      {
        estado: 'En pausa',
        titulo: 'Accesorios',
        texto: 'Motor de accesorios y personalizaciones en standby por decisión de Juanjo.',
      },
    ]);
  });
});

describe('montarInicio: vista estado', () => {
  it('separa lo que existe, lo que no y lo no validado', () => {
    const raiz = montar();
    irA(raiz, 'estado');
    expect(raiz.querySelector('.eyebrow')?.textContent).toBe('Estado honesto');
    expect(tituloVista(raiz).textContent).toBe('Qué existe y qué no');
    expect(tarjetas(raiz)).toEqual([
      {
        estado: 'S0',
        titulo: 'Existe',
        texto: 'Arranque accesible, contratos, modelo de perfil, IndexedDB sintético y gobierno del repo.',
      },
      {
        estado: 'S1-S8',
        titulo: 'No existe todavía',
        texto: 'Perfiles reales, mapa jugable, motor matemático, economía, héroes, villanos y Omega.',
      },
      {
        estado: 'Pendiente humano',
        titulo: 'No validado',
        texto: 'Banco de ejercicios, teoría, glosario, catalán, derechos y accesibilidad con lector de pantalla.',
      },
    ]);
  });
});

describe('montarInicio: vista ruta', () => {
  it('lista los once sprints S0-S10 con nombre y estado de la matriz', () => {
    const raiz = montar();
    irA(raiz, 'ruta');
    expect(raiz.querySelector('.eyebrow')?.textContent).toBe('Matriz canónica aprobada');
    expect(tituloVista(raiz).textContent).toBe('Ruta incremental S0-S10');
    expect(raiz.querySelector('main section > p:not(.eyebrow)')?.textContent).toBe(
      'UX y validación de contenido trabajan en paralelo desde S0. Cada fin de sprint se ' +
        'enseñará con un recorrido HTML por todas las pantallas existentes.',
    );
    const filas = [...raiz.querySelectorAll('ol.ruta > li')].map((li) => [
      li.querySelector('strong')?.textContent,
      li.querySelector('span')?.textContent,
      li.querySelector('em')?.textContent,
    ]);
    expect(filas).toEqual([
      ['S0', 'Gobierno y base técnica', 'Aceptado'],
      ['S1', 'Perfiles y PIN', 'Esta entrega'],
      ['S2', 'Mapa y zonas', 'Pendiente'],
      ['S3', 'Motor matemático', 'Pendiente'],
      ['S4', 'Progreso y economía', 'Pendiente'],
      ['S5', 'Corazones y repaso', 'Pendiente'],
      ['S6', 'Héroes y habilidades', 'Pendiente'],
      ['S7', 'Villanos', 'Pendiente'],
      ['S8', 'Omega Prime', 'Pendiente'],
      ['S9', 'JSON, seguridad y accesibilidad', 'Diseño desde S0; cierre pendiente'],
      ['S10', 'Contenido y publicación', 'Validación desde S0; cierre pendiente'],
    ]);
    // La vista se alimenta de SPRINTS, no de una copia desincronizada.
    expect(filas).toEqual(SPRINTS.map(([codigo, nombre, estado]) => [codigo, nombre, estado]));
  });
});

describe('montarInicio: vista accesibilidad', () => {
  it('enumera la línea base WCAG y lo pendiente humano', () => {
    const raiz = montar();
    irA(raiz, 'accesibilidad');
    expect(raiz.querySelector('.eyebrow')?.textContent).toBe('Línea base WCAG 2.2 AA');
    expect(tituloVista(raiz).textContent).toBe('Accesibilidad desde el principio');
    const puntos = [...raiz.querySelectorAll('ul.lista > li')].map((li) => li.textContent);
    expect(puntos).toEqual([
      'Enlace para saltar al contenido y foco visible.',
      'Navegación completa por teclado y orden de lectura claro.',
      'Contraste alto, objetivos táctiles amplios y texto que no depende solo del color.',
      'Movimiento reducido respetando la preferencia del sistema.',
      'Pendiente: prueba con lector de pantalla, dispositivos reales y alumnado.',
    ]);
  });
});

describe('montarInicio: vista datos sintéticos', () => {
  function irADatos(raiz: HTMLElement): { boton: HTMLButtonElement; salida: HTMLElement } {
    irA(raiz, 'datos');
    const boton = raiz.querySelector<HTMLButtonElement>('[data-accion="probar-datos"]');
    const salida = raiz.querySelector<HTMLElement>('[data-resultado-datos]');
    if (!boton || !salida) throw new Error('Falta el botón o la salida de datos');
    return { boton, salida };
  }

  it('explica que no usa datos reales y parte sin ejecutar', () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    expect(raiz.querySelector('.eyebrow')?.textContent).toBe('Prototipo técnico');
    expect(tituloVista(raiz).textContent).toBe('Datos sintéticos en IndexedDB');
    expect(raiz.querySelector('main section')?.textContent).toContain(
      'No usa datos reales de menores y no crea todavía perfiles de producto.',
    );
    expect(boton.textContent).toBe('Guardar y recuperar dato sintético');
    expect(boton.type).toBe('button');
    expect(boton.classList.contains('accion')).toBe(true);
    expect(salida.getAttribute('aria-live')).toBe('polite');
    expect(salida.textContent).toBe('Sin ejecutar todavía.');
  });

  it('guarda el perfil sintético en IndexedDB y lo recupera de verdad', async () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    boton.click();
    await vi.waitFor(() => {
      expect(salida.textContent).toBe(
        'Recuperado tras guardar: Recluta de prueba, 5 corazones, esquema v7. ' +
          'Recarga la página y vuelve a esta pantalla para repetir la lectura.',
      );
    });
  });

  it('anuncia que está guardando mientras la operación no termina', async () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    let resolver: ((valor: Resultado<PerfilAlumno>) => void) | undefined;
    let capturado: PerfilAlumno | undefined;
    control.guardar = (perfil) => {
      capturado = perfil;
      return new Promise((resolve) => {
        resolver = resolve;
      });
    };
    control.leer = async () => ({ ok: true, valor: capturado ?? null });
    boton.click();
    expect(salida.textContent).toBe('Guardando dato sintético…');
    expect(capturado?.id).toBe('perfil-sintetico-s0');
    expect(capturado?.alias).toBe('Recluta de prueba');
    resolver?.({ ok: true, valor: capturado as PerfilAlumno });
    await vi.waitFor(() => {
      expect(salida.textContent).toContain('Recuperado tras guardar: Recluta de prueba');
    });
  });

  it('si guardar falla, muestra el mensaje del almacén y no intenta leer', async () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    let lecturas = 0;
    control.guardar = async () => ({
      ok: false,
      codigo: 'ALMACEN_NO_DISPONIBLE',
      mensaje: 'No se pudieron guardar los datos en este dispositivo.',
    });
    control.leer = async () => {
      lecturas += 1;
      return { ok: true, valor: null };
    };
    boton.click();
    await vi.waitFor(() => {
      expect(salida.textContent).toBe('No se pudieron guardar los datos en este dispositivo.');
    });
    expect(lecturas).toBe(0);
  });

  it('si la lectura devuelve error, avisa de que no se pudo recuperar', async () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    control.leer = async () => ({
      ok: false,
      codigo: 'ALMACEN_NO_DISPONIBLE',
      mensaje: 'No se pudieron guardar los datos en este dispositivo.',
    });
    boton.click();
    await vi.waitFor(() => {
      expect(salida.textContent).toBe('No se pudo recuperar el dato sintético.');
    });
  });

  it('si la lectura no encuentra el perfil, avisa de que no se pudo recuperar', async () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    control.leer = async () => ({ ok: true, valor: null });
    boton.click();
    await vi.waitFor(() => {
      expect(salida.textContent).toBe('No se pudo recuperar el dato sintético.');
    });
  });

  it('sin elemento de salida no rompe ni en error ni en éxito', async () => {
    const raiz = montar();
    const { boton, salida } = irADatos(raiz);
    salida.remove();
    let guardados = 0;
    control.guardar = async (perfil) => {
      guardados += 1;
      return guardados === 1
        ? { ok: false, codigo: 'ALMACEN_NO_DISPONIBLE', mensaje: 'Fallo forzado.' }
        : { ok: true, valor: perfil };
    };
    control.leer = async () => ({ ok: true, valor: null });
    boton.click();
    await vi.waitFor(() => expect(guardados).toBe(1));
    boton.click();
    await vi.waitFor(() => expect(guardados).toBe(2));
    expect(raiz.querySelector('[data-resultado-datos]')).toBeNull();
    expect(boton.isConnected).toBe(true);
  });

  it('al salir y volver a datos, la salida vuelve a «sin ejecutar»', () => {
    const raiz = montar();
    irADatos(raiz);
    irA(raiz, 'inicio');
    const { salida } = irADatos(raiz);
    expect(salida.textContent).toBe('Sin ejecutar todavía.');
  });
});

const BASES: BaseAvatar[] = ['heroe', 'heroina'];
const TONOS: TonoPiel[] = [1, 2, 3, 4];

const PEINADO_TEXTO: Record<BaseAvatar, Record<string, string>> = {
  heroe: {
    corto: 'corto despeinado',
    rizado: 'rizado',
    flequillo: 'flequillo con mechones azules',
    cresta: 'cresta',
  },
  heroina: {
    corto: 'corto con mechones turquesa',
    trenza: 'trenza lateral',
    melena: 'melena ondulada',
    coleta: 'coleta alta con mechones azules',
  },
};
const TRAJE_TEXTO: Record<BaseAvatar, Record<string, string>> = {
  heroe: { naranja: 'naranja', verde: 'verde', rojo: 'rojo', azul: 'azul y dorado' },
  heroina: { rosa: 'rosa', verde: 'verde', rojo: 'rojo', azul: 'azul y dorado' },
};

describe('avatar: capas de todas las combinaciones', () => {
  it('las 128 combinaciones base×tono×peinado×traje dan base, traje y pelo reales', () => {
    let combinaciones = 0;
    for (const base of BASES) {
      expect(PEINADOS[base]).toHaveLength(4);
      expect(TRAJES[base]).toHaveLength(4);
      for (const tonoPiel of TONOS) {
        for (const peinado of PEINADOS[base]) {
          for (const traje of TRAJES[base]) {
            const avatar: AvatarPerfil = { base, peinado: peinado.id, tonoPiel, traje: traje.id };
            const capas = capasAvatar(avatar);
            expect(capas).toEqual([
              IMAGENES[`base-${base}-tono-${tonoPiel}` as ClaveImagen],
              IMAGENES[`traje-${base}-${traje.id}` as ClaveImagen],
              IMAGENES[`pelo-${base}-${peinado.id}` as ClaveImagen],
            ]);
            for (const capa of capas) {
              expect(capa.startsWith('data:image/webp;base64,')).toBe(true);
              expect(capa.length).toBeGreaterThan(1000);
            }
            expect(new Set(capas).size).toBe(3);
            combinaciones += 1;
          }
        }
      }
    }
    expect(combinaciones).toBe(128);
  });

  it('cada tono y cada peinado/trajes cambian solo su capa', () => {
    const base: AvatarPerfil = { base: 'heroina', peinado: 'trenza', tonoPiel: 1, traje: 'rosa' };
    const capasBase = capasAvatar(base);
    for (const tonoPiel of TONOS.slice(1)) {
      const capas = capasAvatar({ ...base, tonoPiel });
      expect(capas[0]).not.toBe(capasBase[0]);
      expect(capas[1]).toBe(capasBase[1]);
      expect(capas[2]).toBe(capasBase[2]);
    }
    for (const peinado of PEINADOS.heroina.filter((p) => p.id !== 'trenza')) {
      const capas = capasAvatar({ ...base, peinado: peinado.id });
      expect(capas[2]).not.toBe(capasBase[2]);
      expect(capas[0]).toBe(capasBase[0]);
    }
    for (const traje of TRAJES.heroina.filter((t) => t.id !== 'rosa')) {
      const capas = capasAvatar({ ...base, traje: traje.id });
      expect(capas[1]).not.toBe(capasBase[1]);
      expect(capas[0]).toBe(capasBase[0]);
    }
    // La misma opción en la otra base es otra imagen (p. ej. pelo corto).
    expect(capasAvatar({ base: 'heroe', peinado: 'corto', tonoPiel: 2, traje: 'azul' })[2]).not.toBe(
      capasAvatar({ base: 'heroina', peinado: 'corto', tonoPiel: 2, traje: 'azul' })[2],
    );
  });

  it('un peinado o traje desconocido deja su capa sin imagen', () => {
    const capas = capasAvatar({ base: 'heroe', peinado: 'mohicano', tonoPiel: 3, traje: 'dorado' });
    expect(capas[0]).toBe(IMAGENES['base-heroe-tono-3']);
    expect(capas[1]).toBeUndefined();
    expect(capas[2]).toBeUndefined();
  });
});

describe('avatar: descripción accesible', () => {
  it('describe base, peinado, tono y traje de todas las opciones', () => {
    for (const base of BASES) {
      const etiquetaBase = base === 'heroe' ? 'Héroe' : 'Heroína';
      for (const tonoPiel of TONOS) {
        for (const peinado of PEINADOS[base]) {
          for (const traje of TRAJES[base]) {
            const descripcion = descripcionAvatar({
              base,
              peinado: peinado.id,
              tonoPiel,
              traje: traje.id,
            });
            expect(descripcion).toBe(
              `${etiquetaBase}, peinado ${PEINADO_TEXTO[base][peinado.id]}, ` +
                `tono de piel ${['claro','medio claro','medio','oscuro'][tonoPiel-1]}, traje ${TRAJE_TEXTO[base][traje.id]}`,
            );
          }
        }
      }
    }
  });

  it('con peinado o traje desconocidos usa el identificador tal cual', () => {
    expect(
      descripcionAvatar({ base: 'heroina', peinado: 'mohicano', tonoPiel: 4, traje: 'dorado' }),
    ).toBe('Heroína, peinado mohicano, tono de piel oscuro, traje dorado');
    expect(
      descripcionAvatar({ base: 'heroe', peinado: 'cresta', tonoPiel: 1, traje: 'plateado' }),
    ).toBe('Héroe, peinado cresta, tono de piel claro, traje plateado');
  });
});

describe('avatar: HTML por capas', () => {
  it('monta un span role=img con tres imágenes decorativas en orden', () => {
    const avatar: AvatarPerfil = { base: 'heroina', peinado: 'coleta', tonoPiel: 2, traje: 'verde' };
    const contenedor = document.createElement('div');
    contenedor.innerHTML = avatarHtml(avatar, 'Luna');
    const span = contenedor.querySelector('span.avatar');
    expect(span?.getAttribute('role')).toBe('img');
    expect(span?.getAttribute('aria-label')).toBe(
      'Avatar de Luna: Heroína, peinado coleta alta con mechones azules, tono de piel medio claro, traje verde',
    );
    const imagenes = [...contenedor.querySelectorAll('img')];
    expect(imagenes.map((img) => img.getAttribute('src'))).toEqual(capasAvatar(avatar));
    for (const img of imagenes) {
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('aria-hidden')).toBe('true');
      expect(img.getAttribute('draggable')).toBe('false');
      expect(img.draggable).toBe(false);
    }
  });

  it('añade la clase extra cuando se pide y no cuando no', () => {
    const avatar: AvatarPerfil = { base: 'heroe', peinado: 'rizado', tonoPiel: 4, traje: 'rojo' };
    const conClase = document.createElement('div');
    conClase.innerHTML = avatarHtml(avatar, 'Sol', 'avatar-grande');
    expect(conClase.querySelector('span')?.className).toBe('avatar avatar-grande');
    expect(conClase.querySelector('span')?.getAttribute('aria-label')).toBe(
      'Avatar de Sol: Héroe, peinado rizado, tono de piel oscuro, traje rojo',
    );
    const sinClase = document.createElement('div');
    sinClase.innerHTML = avatarHtml(avatar, 'Sol');
    expect(sinClase.querySelector('span')?.classList.contains('avatar')).toBe(true);
    expect(sinClase.querySelector('span')?.classList).toHaveLength(1);
  });
});

describe('escudoSvg', () => {
  it('genera el hexágono azul con la A dorada y el rayo, etiquetado', () => {
    const contenedor = document.createElement('div');
    contenedor.innerHTML = escudoSvg();
    const svg = contenedor.querySelector('svg.escudo');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 120 120');
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-labelledby')).toBe('escudo-titulo escudo-desc');
    expect(svg?.querySelector('title#escudo-titulo')?.textContent).toBe('Escudo de la Academia');
    expect(svg?.querySelector('desc#escudo-desc')?.textContent).toBe(
      'Hexágono azul con una A dorada y un rayo de energía.',
    );
    const poligono = svg?.querySelector('polygon');
    expect(poligono?.getAttribute('points')).toBe('60,6 104,31 104,82 60,114 16,82 16,31');
    expect(poligono?.getAttribute('fill')).toBe('#123a7a');
    expect(poligono?.getAttribute('stroke')).toBe('#f5b921');
    expect(poligono?.getAttribute('stroke-width')).toBe('6');
    const trazos = [...(svg?.querySelectorAll('path') ?? [])];
    expect(trazos).toHaveLength(2);
    expect(trazos[0]?.getAttribute('d')).toBe('M38 84 L60 34 L82 84 M47 66 H73');
    expect(trazos[0]?.getAttribute('stroke')).toBe('#ffd65c');
    expect(trazos[0]?.getAttribute('fill')).toBe('none');
    expect(trazos[1]?.getAttribute('d')).toBe('M66 18 L50 48 H63 L54 76 L82 42 H68 Z');
    expect(trazos[1]?.getAttribute('fill')).toBe('#38d6ff');
    expect(trazos[1]?.getAttribute('opacity')).toBe('0.9');
  });

  it('es determinista entre llamadas', () => {
    expect(escudoSvg()).toBe(escudoSvg());
  });
});

describe('contratos y sprints', () => {
  it('CONTRATOS es exactamente la matriz CT-01 a CT-10', () => {
    expect(CONTRATOS.map((fila) => [...fila])).toEqual([
      ['CT-01', 'Perfil y configuración', 'S1'],
      ['CT-02', 'Corazones', 'S5'],
      ['CT-03', 'Ejercicios y evaluación', 'S3'],
      ['CT-04', 'Reclutas y beneficios', 'S6'],
      ['CT-05', 'Omega Prime', 'S8'],
      ['CT-06', 'Exportación e importación', 'S9'],
      ['CT-07', 'PIN adulto', 'S1/S9'],
      ['CT-08', 'Persistencia y migración', 'S0/S9'],
      ['CT-09', 'Accesibilidad e interfaz', 'S0-S10'],
      ['CT-10', 'Errores y auditoría', 'S0-S10'],
    ]);
  });

  it('los códigos de contrato son únicos y cada fila tiene sprint asignado', () => {
    const codigos = CONTRATOS.map(([codigo]) => codigo);
    expect(new Set(codigos).size).toBe(CONTRATOS.length);
    for (const [codigo, nombre, sprint] of CONTRATOS) {
      expect(codigo).toMatch(/^CT-\d{2}$/);
      expect(nombre.length).toBeGreaterThan(0);
      expect(sprint).toMatch(/^S\d+([/-]S?\d+)?$/);
    }
  });

  it('SPRINTS recorre S0 a S10 en orden, sin huecos ni repetidos', () => {
    expect(SPRINTS).toHaveLength(11);
    expect(SPRINTS.map(([codigo]) => codigo)).toEqual([
      'S0', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10',
    ]);
    for (const [, nombre, estado] of SPRINTS) {
      expect(nombre.length).toBeGreaterThan(0);
      expect(estado.length).toBeGreaterThan(0);
    }
    expect(SPRINTS[0]).toEqual(['S0', 'Gobierno y base técnica', 'Aceptado']);
    expect(SPRINTS[10]).toEqual([
      'S10',
      'Contenido y publicación',
      'Validación desde S0; cierre pendiente',
    ]);
  });
});

describe('qa/api', () => {
  it('instala el marcador QA en window con versión y ruta', () => {
    const ventana = window as unknown as Record<string, unknown>;
    expect(MARCADOR_QA).toBe('__academiaQA');
    expect(ventana[MARCADOR_QA]).toBeUndefined();
    instalarQa();
    expect(ventana[MARCADOR_QA]).toEqual({ version: 's1', ruta: '/qa/intercambio' });
  });

  it('reinstalar sobrescribe el marcador anterior', () => {
    const ventana = window as unknown as Record<string, unknown>;
    ventana[MARCADOR_QA] = { version: 'vieja', ruta: '/otra' };
    instalarQa();
    instalarQa();
    expect(ventana[MARCADOR_QA]).toEqual({ version: 's1', ruta: '/qa/intercambio' });
  });
});

describe('main.ts', () => {
  it('sin #app lanza el error de contenedor, tras fijar los fondos', async () => {
    document.body.innerHTML = '<p>sin aplicación</p>';
    vi.stubEnv('VITE_QA', '0');
    vi.resetModules();
    await expect(import('../../src/main')).rejects.toThrow('Falta el contenedor principal #app.');
    const estilo = document.documentElement.style;
    expect(estilo.getPropertyValue('--fondo-escritorio')).toContain('data:image/webp;base64,');
    expect(estilo.getPropertyValue('--fondo-movil')).toContain('data:image/webp;base64,');
    expect(estilo.getPropertyValue('--fondo-escritorio')).not.toBe(
      estilo.getPropertyValue('--fondo-movil'),
    );
  });

  it('con #app monta la aplicación sobre ese elemento y no instala QA sin VITE_QA=1', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    vi.stubEnv('VITE_QA', '0');
    montarAplicacionMock.mockClear();
    vi.resetModules();
    await import('../../src/main');
    const raiz = document.querySelector('#app');
    expect(montarAplicacionMock).toHaveBeenCalledTimes(1);
    expect(montarAplicacionMock).toHaveBeenCalledWith(raiz);
    expect(raiz?.querySelector('[data-app-montada]')?.textContent).toBe('Aplicación montada');
    // Da tiempo a un posible import diferido antes de negar el marcador.
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect((window as unknown as Record<string, unknown>)[MARCADOR_QA]).toBeUndefined();
  });

  it('con VITE_QA=1 instala el marcador QA además de montar', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    vi.stubEnv('VITE_QA', '1');
    montarAplicacionMock.mockClear();
    vi.resetModules();
    await import('../../src/main');
    expect(montarAplicacionMock).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => {
      expect((window as unknown as Record<string, unknown>)[MARCADOR_QA]).toEqual({
        version: 's1',
        ruta: '/qa/intercambio',
      });
    });
  });
});
