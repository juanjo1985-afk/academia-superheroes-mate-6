import { escudoSvg } from '../componentes/escudo';
import { SPRINTS } from '../dominio/contratos';
import { crearPerfilSintetico } from '../dominio/modelo';
import { guardarPerfil, leerPerfil } from '../datos/indexeddb';

type Vista = 'inicio' | 'estado' | 'ruta' | 'datos' | 'accesibilidad';

const vistas: Array<[Vista, string]> = [
  ['inicio', 'Inicio'],
  ['estado', 'Estado S0'],
  ['ruta', 'Ruta S1-S10'],
  ['datos', 'Datos sintéticos'],
  ['accesibilidad', 'Accesibilidad'],
];

function tarjeta(titulo: string, texto: string, estado: string): string {
  return `<article class="tarjeta"><p class="estado">${estado}</p><h3>${titulo}</h3><p>${texto}</p></article>`;
}

function contenido(vista: Vista): string {
  if (vista === 'inicio') {
    return `
      <section aria-labelledby="titulo-vista">
        <p class="eyebrow">Sprint 0 · Gobierno y base técnica</p>
        <h2 id="titulo-vista" tabindex="-1">La Academia está en construcción</h2>
        <p class="intro">Esta pantalla real de S0 deja la base preparada. Todavía no hay perfiles de alumnado, ejercicios jugables, héroes ni villanos: llegan en los sprints siguientes y aquí no se fingen.</p>
        <div class="rejilla">
          ${tarjeta('Base técnica', 'Vite, TypeScript estricto, pruebas unitarias y E2E.', 'Real en S0')}
          ${tarjeta('Contenido bruto', '54 temas y 440 registros marcados como no validados.', 'Inventariado')}
          ${tarjeta('Accesorios', 'Motor de accesorios y personalizaciones en standby por decisión de Juanjo.', 'En pausa')}
        </div>
      </section>`;
  }
  if (vista === 'estado') {
    return `
      <section aria-labelledby="titulo-vista">
        <p class="eyebrow">Estado honesto</p>
        <h2 id="titulo-vista" tabindex="-1">Qué existe y qué no</h2>
        <div class="rejilla">
          ${tarjeta('Existe', 'Arranque accesible, contratos, modelo de perfil, IndexedDB sintético y gobierno del repo.', 'S0')}
          ${tarjeta('No existe todavía', 'Perfiles reales, mapa jugable, motor matemático, economía, héroes, villanos y Omega.', 'S1-S8')}
          ${tarjeta('No validado', 'Banco de ejercicios, teoría, glosario, catalán, derechos y accesibilidad con lector de pantalla.', 'Pendiente humano')}
        </div>
      </section>`;
  }
  if (vista === 'ruta') {
    const filas = SPRINTS.map(
      ([codigo, nombre, estado]) => `<li><strong>${codigo}</strong><span>${nombre}</span><em>${estado}</em></li>`,
    ).join('');
    return `
      <section aria-labelledby="titulo-vista">
        <p class="eyebrow">Matriz canónica aprobada</p>
        <h2 id="titulo-vista" tabindex="-1">Ruta incremental S0-S10</h2>
        <p>UX y validación de contenido trabajan en paralelo desde S0. Cada fin de sprint se enseñará con un recorrido HTML por todas las pantallas existentes.</p>
        <ol class="ruta">${filas}</ol>
      </section>`;
  }
  if (vista === 'datos') {
    return `
      <section aria-labelledby="titulo-vista">
        <p class="eyebrow">Prototipo técnico</p>
        <h2 id="titulo-vista" tabindex="-1">Datos sintéticos en IndexedDB</h2>
        <p>Este botón guarda un perfil inventado de prueba en este navegador y lo vuelve a leer. No usa datos reales de menores y no crea todavía perfiles de producto.</p>
        <button class="accion" type="button" data-accion="probar-datos">Guardar y recuperar dato sintético</button>
        <p class="resultado" data-resultado-datos aria-live="polite">Sin ejecutar todavía.</p>
      </section>`;
  }
  return `
    <section aria-labelledby="titulo-vista">
      <p class="eyebrow">Línea base WCAG 2.2 AA</p>
      <h2 id="titulo-vista" tabindex="-1">Accesibilidad desde el principio</h2>
      <ul class="lista">
        <li>Enlace para saltar al contenido y foco visible.</li>
        <li>Navegación completa por teclado y orden de lectura claro.</li>
        <li>Contraste alto, objetivos táctiles amplios y texto que no depende solo del color.</li>
        <li>Movimiento reducido respetando la preferencia del sistema.</li>
        <li>Pendiente: prueba con lector de pantalla, dispositivos reales y alumnado.</li>
      </ul>
    </section>`;
}

export function montarInicio(raiz: HTMLElement): void {
  let vista: Vista = 'inicio';
  const pintar = (moverFoco = false): void => {
    raiz.innerHTML = `
      <header class="cabecera">
        ${escudoSvg()}
        <div>
          <p class="marca">Academia de Superhéroes</p>
          <h1>Mate 6.º</h1>
          <p>Aprender matemáticas con misiones, héroes y villanos. Base S0, sin humo.</p>
        </div>
      </header>
      <nav class="nav" aria-label="Pantallas del Sprint 0">
        ${vistas
          .map(
            ([id, etiqueta]) =>
              `<button type="button" data-vista="${id}" ${id === vista ? 'aria-current="page"' : ''}>${etiqueta}</button>`,
          )
          .join('')}
      </nav>
      <main id="contenido" class="contenido">${contenido(vista)}</main>
      <footer class="pie">Sprint 0 · Repo privado · Código MIT · Contenido no licenciado ni validado todavía</footer>`;

    raiz.querySelectorAll<HTMLButtonElement>('[data-vista]').forEach((boton) => {
      boton.addEventListener('click', () => {
        vista = boton.dataset.vista as Vista;
        pintar(true);
      });
    });

    const botonDatos = raiz.querySelector<HTMLButtonElement>('[data-accion="probar-datos"]');
    botonDatos?.addEventListener('click', async () => {
      const salida = raiz.querySelector<HTMLElement>('[data-resultado-datos]');
      if (salida) salida.textContent = 'Guardando dato sintético…';
      const perfil = crearPerfilSintetico();
      const guardado = await guardarPerfil(perfil);
      if (!guardado.ok) {
        if (salida) salida.textContent = guardado.mensaje;
        return;
      }
      const leido = await leerPerfil(perfil.id);
      if (salida) {
        salida.textContent =
          leido.ok && leido.valor
            ? `Recuperado tras guardar: ${leido.valor.alias}, ${leido.valor.corazones.actuales} corazones, esquema v${leido.valor.versionEsquema}. Recarga la página y vuelve a esta pantalla para repetir la lectura.`
            : 'No se pudo recuperar el dato sintético.';
      }
    });

    if (moverFoco) raiz.querySelector<HTMLElement>('#titulo-vista')?.focus();
  };
  pintar();
}
