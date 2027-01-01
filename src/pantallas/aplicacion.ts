import { IMAGENES } from '../activos/imagenes';
import { FONDO_MAPA_ESCRITORIO, FONDO_MAPA_MOVIL, IMAGENES_ZONA } from '../activos/imagenes-s2';
import { FONDO_RETO_ESCRITORIO, FONDO_RETO_MOVIL, IMAGEN_ACIERTO, IMAGEN_FALLO, IMAGEN_TEMA_COMPLETADO } from '../activos/imagenes-s3';
import { ejerciciosDeTema, type Ejercicio } from '../dominio/ejercicios';
import { FONDO_REPASO_ESCRITORIO, FONDO_REPASO_MOVIL, IMAGEN_CORAZON_LLENO, IMAGEN_CORAZON_RECUPERADO, IMAGEN_CORAZON_VACIO } from '../activos/imagenes-s5';
import { PREGUNTAS_REPASO, aplicarRecuperacion, cerrarRepaso, maxCorazones, minutosParaSiguienteCorazon, perderCorazonConResultado, resolverError, repasosVencidos, seleccionarRepaso, type ResultadoRepaso } from '../dominio/corazones';
import { COSTE_HEROE_ESTRELLAS, HEROES, activarHeroe, heroeActivo, heroePorId, reclutarHeroe } from '../dominio/heroes';
import { FONDO_EQUIPO_ESCRITORIO, FONDO_EQUIPO_MOVIL, IMAGENES_HEROE } from '../activos/imagenes-s6';
import { FONDO_PROGRESO_ESCRITORIO, FONDO_PROGRESO_MOVIL, IMAGEN_CREDITOS, IMAGEN_ZONA_COMPLETADA } from '../activos/imagenes-s4';
import { PREGUNTAS_COMBATE, VILLANOS, cerrarCombate, estadoVillano, seleccionarCombate, villanoDeZona, villanoPorId, villanosGanados, type ResultadoCombate } from '../dominio/villanos';
import { FONDO_VILLANOS_ESCRITORIO, FONDO_VILLANOS_MOVIL, IMAGENES_VILLANO } from '../activos/imagenes-s7';
import { COSTE_AYUDA_CREDITOS, gastarCreditosAyuda, resumenProgreso } from '../dominio/progreso';
import { CREDITOS_PRIMERA_VICTORIA_OMEGA, CREDITOS_REPETICION_OMEGA, OMEGA, PREGUNTAS_OMEGA, cerrarOmega, estadoOmega, nivelOmega, NIVELES_OMEGA, progresoOmega, seleccionarOmega, type ResultadoOmega } from '../dominio/omega';
import { FONDO_OMEGA_ESCRITORIO, FONDO_OMEGA_MOVIL, IMAGEN_INSIGNIA_OMEGA, IMAGEN_OMEGA, IMAGEN_OMEGA_DANADO, IMAGEN_OMEGA_DERROTADO } from '../activos/imagenes-s8';
import { MAX_INTENTOS, ayudasConHeroe, cerrarSesion, esCorrecta, explicacionBreveSolucion, formatoRespuesta, mayoria, opcionesPresentadas, tipoApoyoVisual, type ResultadoSesion } from '../dominio/motor';
import { avatarHtml, descripcionAvatar, TONOS_PIEL } from '../componentes/avatar';
import {
  borrarPerfil,
  guardarAjustes,
  guardarConfigAdulto,
  guardarPerfil,
  importarPerfilTransaccional,
  leerAjustes,
  leerConfigAdulto,
  listarPerfiles,
  type AjustesGlobales,
} from '../datos/indexeddb';
import type { AvatarPerfil, BaseAvatar, IdHeroe, IdVillano, IdZona, PerfilAlumno, TonoPiel } from '../dominio/modelo';
import { ZONAS, abrirZona, estadoTema, progresoZona, siguienteTema, zonaAbierta, zonaPorId } from '../dominio/zonas';
import { dominioRevelado, equipoRevelado, omegaRevelado, villanosRevelados } from '../dominio/revelacion';
import { GLOSARIO, buscarGlosario, terminosDeTema } from '../dominio/glosario';
import { NOTA_EXPLICACIONES, explicacionDeTema } from '../dominio/explicaciones';
import { MAX_PERFILES, PEINADOS, TRAJES, crearPerfil, normalizarAlias, reiniciarProgreso, validarAlias, validarAvatar } from '../dominio/perfiles';
import { LIMITE_IMPORTACION_BYTES, aliasSugerido, analizarImportacion, crearExportacionPerfil, nombreArchivoExportacion, prepararImportacion, type ModoImportacion, type VistaPreviaImportacion } from '../dominio/intercambio';
import {
  MAX_INTENTOS_PIN,
  SESION_ADULTO_MS,
  comprobarVerificador,
  crearVerificador,
  estadoBloqueo,
  generarClaveRecuperacion,
  normalizarClave,
  pinAdultoValido,
  pinAlumnoValido,
  pinVerificableAdulto,
  registrarAcierto,
  registrarFallo,
  type ConfigAdulto,
} from '../dominio/seguridad';

type Vista = 'selector' | 'editor' | 'pin-inicial' | 'clave' | 'pin' | 'recuperar' | 'pin-nuevo' | 'panel' | 'mapa' | 'zona' | 'tema' | 'reto' | 'resultado' | 'progreso' | 'equipo' | 'repaso' | 'repaso-reto' | 'repaso-resultado' | 'villanos' | 'villano' | 'combate' | 'combate-resultado' | 'omega' | 'omega-combate' | 'omega-resultado' | 'glosario' | 'ajustes' | 'ruta';
type AccionSensible = { tipo: 'borrar' | 'reiniciar'; perfil: PerfilAlumno; paso: 1 | 2 };

interface Estado {
  vista: Vista;
  perfiles: PerfilAlumno[];
  config: ConfigAdulto | null;
  ajustes: AjustesGlobales;
  activoId: string | null;
  editandoId: string | null;
  borradorAlias: string;
  borradorAvatar: AvatarPerfil;
  destinoTrasClave: Vista;
  claveMostrada: string | null;
  destinoTrasPin: Vista;
  sesionHasta: number;
  mensaje: string;
  error: string;
  sensible: AccionSensible | null;
  zonaId: IdZona;
  temaCodigo: string | null;
  abrirZonaId: IdZona | null;
  reclutarHeroeId: IdHeroe | null;
  sesion: { codigoMat: string; indice: number; intentosPregunta: number; intentosTotal: number; aciertos: number; aciertosPrimerIntento: number; ayudaCreditos: boolean; feedback: string; feedbackOk: boolean | null; mostrarSolucion: boolean } | null;
  resultado: ResultadoSesion | null;
  repaso: { ejercicios: Ejercicio[]; indice: number; intentosPregunta: number; aciertos: number; ayudaCreditos: boolean; resueltos: string[]; feedback: string; feedbackOk: boolean | null; mostrarSolucion: boolean } | null;
  resultadoRepaso: ResultadoRepaso | null;
  villanoId: IdVillano;
  combate: { villanoId: IdVillano; ejercicios: Ejercicio[]; indice: number; intentosPregunta: number; intentosTotal: number; aciertos: number; ayudaCreditos: boolean; feedback: string; feedbackOk: boolean | null; mostrarSolucion: boolean } | null;
  resultadoCombate: ResultadoCombate | null;
  omegaCombate: { ejercicios: Ejercicio[]; indice: number; intentosPregunta: number; intentosTotal: number; aciertos: number; ayudaCreditos: boolean; feedback: string; feedbackOk: boolean | null; mostrarSolucion: boolean } | null;
  resultadoOmega: ResultadoOmega | null;
  exportarPerfilId: string | null;
  importacionPrevia: VistaPreviaImportacion | null;
  glosarioConsulta: string;
  glosarioZona: IdZona | 'todas';
  glosarioTema: string | 'todos';
  salidaPendiente: Vista | null;
  pinAlumnoPerfilId: string | null;
  historialVistas: Vista[];
}

const avatarDefecto: AvatarPerfil = { base: 'heroe', peinado: 'corto', tonoPiel: 2, traje: 'azul' };

function esc(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);
}

export async function montarAplicacion(raiz: HTMLElement): Promise<void> {
  const [perfilesRes, configRes, ajustes] = await Promise.all([listarPerfiles(), leerConfigAdulto(), leerAjustes()]);
  const estado: Estado = {
    vista: 'selector',
    perfiles: perfilesRes.ok ? perfilesRes.valor : [],
    config: configRes.ok ? configRes.valor : null,
    ajustes,
    activoId: null,
    editandoId: null,
    borradorAlias: '',
    borradorAvatar: { ...avatarDefecto },
    destinoTrasClave: 'panel',
    claveMostrada: null,
    destinoTrasPin: 'panel',
    sesionHasta: 0,
    mensaje: '',
    error: perfilesRes.ok ? '' : perfilesRes.mensaje,
    sensible: null,
    zonaId: 'zona-1',
    temaCodigo: null,
    abrirZonaId: null,
    reclutarHeroeId: null,
    sesion: null,
    resultado: null,
    repaso: null,
    resultadoRepaso: null,
    villanoId: 'caos-numerico',
    combate: null,
    resultadoCombate: null,
    omegaCombate: null,
    resultadoOmega: null,
    exportarPerfilId: null,
    importacionPrevia: null,
    glosarioConsulta: '',
    glosarioZona: 'todas',
    glosarioTema: 'todos',
    salidaPendiente: null,
    pinAlumnoPerfilId: null,
    historialVistas: [],
  };
  // S5: recuperación offline de corazones al abrir la web.
  for (const perfil of estado.perfiles) {
    const recuperacion = aplicarRecuperacion(perfil);
    if (recuperacion.recuperados > 0) {
      const guardado = await guardarPerfil(recuperacion.perfil);
      if (guardado.ok) {
        estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? recuperacion.perfil : x));
      }
    }
  }

  const activo = () => estado.perfiles.find((p) => p.id === estado.activoId) ?? null;
  const sesionValida = () => Date.now() < estado.sesionHasta;
  const aplicarAjustes = () => {
    document.body.classList.toggle('movimiento-reducido', estado.ajustes.movimientoReducido);
    document.body.classList.toggle('contraste-alto', estado.ajustes.contrasteAlto);
    document.body.classList.toggle('texto-grande', estado.ajustes.textoGrande);
    document.body.classList.toggle('modo-simple', estado.ajustes.modoSimple);
  };

  function cabecera(): string {
    const p = activo();
    // UX-11: Equipo, Villanos y Omega aparecen en la nav al desbloquearse.
    const navEquipo = p && equipoRevelado(p) ? `<button type="button" data-nav="equipo" ${estado.vista === 'equipo' ? 'aria-current="page"' : ''}>Equipo</button>` : '';
    const navVillanos = p && villanosRevelados(p) ? `<button type="button" data-nav="villanos" ${['villanos','villano','combate','combate-resultado'].includes(estado.vista) ? 'aria-current="page"' : ''}>Villanos</button>` : '';
    const navOmega = p && omegaRevelado(p) ? `<button type="button" data-nav="omega" ${['omega','omega-combate','omega-resultado'].includes(estado.vista) ? 'aria-current="page"' : ''}>Omega</button>` : '';
    return `<header class="cabecera">
      <img class="escudo" src="${IMAGENES.escudo}" alt="Escudo hexagonal de la Academia con una A dorada" />
      <div><p class="marca">Academia de Superhéroes</p><h1>Mate 6.º</h1>
      <p>Sin cuentas: todo queda en este dispositivo.</p></div>
    </header>
    <nav class="nav" aria-label="Navegación principal">
      ${estado.activoId ? `<button type="button" data-nav="mapa" ${['mapa','zona','tema','reto','resultado'].includes(estado.vista) ? 'aria-current="page"' : ''}>Mapa</button><button type="button" data-nav="progreso" ${estado.vista === 'progreso' ? 'aria-current="page"' : ''}>Mi progreso</button>${navEquipo}<button type="button" data-nav="repaso" ${['repaso','repaso-reto','repaso-resultado'].includes(estado.vista) ? 'aria-current="page"' : ''}>Repaso</button>${navVillanos}${navOmega}` : ''}
      <button type="button" data-nav="glosario" ${estado.vista === 'glosario' ? 'aria-current="page"' : ''}>Glosario</button>
      <button type="button" data-nav="ajustes" ${estado.vista === 'ajustes' ? 'aria-current="page"' : ''}>Ajustes</button>
      <button type="button" data-nav="selector" ${estado.vista === 'selector' ? 'aria-current="page"' : ''}>Perfiles</button>
      <details class="nav-mas" ${['panel','ruta','pin','pin-inicial','recuperar','pin-nuevo'].includes(estado.vista) ? 'open' : ''}>
        <summary aria-label="Más, zona de adulto"><span aria-hidden="true">🔒</span> Más</summary>
        <button type="button" class="nav-discreto" data-nav="panel" ${estado.vista === 'panel' ? 'aria-current="page"' : ''}>Panel de adulto</button>
        <button type="button" class="nav-discreto" data-nav="ruta" ${estado.vista === 'ruta' ? 'aria-current="page"' : ''}>Publicación</button>
      </details>
    </nav>
    <p class="estas-aqui" aria-label="Estás aquí">Estás aquí: <strong>${esc(nombreVista())}</strong></p>`;
  }

  function avisos(): string {
    return `${estado.mensaje ? `<p class="resultado" role="status">${esc(estado.mensaje)}</p>` : ''}
      ${estado.error ? `<p class="error" role="alert">${esc(estado.error)}</p>` : ''}`;
  }

  function nombreVista(): string {
    const nombres: Record<Vista, string> = { selector: 'Perfiles', editor: 'Crear o editar perfil', 'pin-inicial': 'PIN de adulto', clave: 'Clave de recuperación', pin: 'PIN de adulto', recuperar: 'Recuperar PIN', 'pin-nuevo': 'PIN nuevo', panel: 'Panel de adulto', mapa: 'Mapa', zona: 'Zona', tema: 'Tema', reto: 'Reto', resultado: 'Resultado', progreso: 'Mi progreso', equipo: 'Equipo', repaso: 'Repaso', 'repaso-reto': 'Repaso', 'repaso-resultado': 'Resultado del repaso', villanos: 'Villanos', villano: 'Villano', combate: 'Combate', 'combate-resultado': 'Resultado del combate', omega: 'Omega Prime', 'omega-combate': 'Combate final', 'omega-resultado': 'Resultado final', glosario: 'Glosario', ajustes: 'Ajustes', ruta: 'Publicación' };
    return nombres[estado.vista];
  }

  function privacidadHtml(): string {
    return `<article class="tarjeta"><h3>Privacidad local</h3>
      <p>Responsable en casa o en el centro: la persona adulta que supervisa el uso. Finalidad: practicar matemáticas de 6.º con perfiles locales.</p>
      <ul>
        <li>Sin cuentas y sin servidor propio: perfiles, progreso, PIN y ajustes quedan <strong>solo en este dispositivo</strong> (IndexedDB del navegador).</li>
        <li>No se ceden datos a terceros desde la app. Usa alias inventado, sin nombre real, apellidos ni colegio.</li>
        <li>Borrar un perfil (panel de adulto, con PIN y doble confirmación) elimina su progreso de este dispositivo.</li>
        <li>El JSON exportado va <strong>en claro, sin cifrar</strong> (decisión documentada): es un dato personal, guárdalo como tal y no lo compartas por canales inseguros. No contiene PIN, hash ni clave de recuperación.</li>
        <li>El PIN de adulto nuevo tiene 6 a 8 dígitos; el antiguo de 4 sigue entrando para migrar, y conviene cambiarlo en el panel. El PIN opcional del alumno sigue en 4 dígitos: protege el perfil de miradas en casa, no es una barrera fuerte.</li>
      </ul></article>`;
  }

  function creditosHtml(): string {
    return `<article class="tarjeta"><h3>Créditos y derechos</h3>
      <p>Código con licencia MIT. Contenido, textos e imágenes <strong>sin licenciar</strong> hasta cerrar derechos; no reutilizar fuera de esta práctica supervisada sin permiso.</p>
      <ul>
        <li>Imágenes S1-S8 aportadas por Juanjo e incrustadas en la app (avatar por capas, zonas, fondos, héroes, villanos, Omega Prime e insignia): procedencia y licencia por imagen pendientes de cerrar.</li>
        <li>440 ejercicios, 54 explicaciones y glosario de 108 términos: NO_VALIDADO, pendientes de revisión docente.</li>
        <li>Inventario por asset en el repositorio: <code>docs/inventario-assets.md</code>.</li>
      </ul></article>`;
  }

  function controlesAjustes(): string {
    const ajuste = (clave: keyof AjustesGlobales, etiqueta: string, femenino = false) =>
      `<label class="confirmar"><input type="checkbox" data-ajuste="${clave}" ${estado.ajustes[clave] ? 'checked' : ''} /> ${etiqueta}: <strong>${estado.ajustes[clave] ? (femenino ? 'activada' : 'activado') : (femenino ? 'desactivada' : 'desactivado')}</strong></label>`;
    return `${ajuste('movimientoReducido', 'Movimiento reducido')}${ajuste('contrasteAlto', 'Contraste alto')}
      ${ajuste('textoGrande', 'Texto grande')}${ajuste('lecturaVoz', 'Lectura en voz alta (botones Escuchar)', true)}
      ${ajuste('sonido', 'Sonido')}${ajuste('modoSimple', 'Modo simple (sin fondos y menos distracciones)')}`;
  }

  function botonEscuchar(texto: string, etiqueta = 'Escuchar'): string {
    if (!estado.ajustes.lecturaVoz) return '';
    return `<button type="button" data-escuchar="${esc(texto)}" aria-label="${esc(etiqueta)}"><span aria-hidden="true">🔊</span> ${esc(etiqueta)}</button>`;
  }

  function opcionesHtml(ejercicio: Ejercicio, resuelta: boolean): string {
    if (!ejercicio.opciones) return `<label class="campo">Tu respuesta<input name="respuesta" autocomplete="off" inputmode="text" ${resuelta ? 'disabled' : ''} /></label>`;
    const mezcladas = opcionesPresentadas(ejercicio, estado.activoId ?? '');
    return `<fieldset class="opciones"><legend>Elige una respuesta</legend><div class="chips-columna">${mezcladas.map((opcion) => `<label><input type="radio" name="respuesta" value="${esc(opcion)}" ${resuelta ? 'disabled' : ''} /> <span>${esc(opcion)}</span></label>`).join('')}</div></fieldset>`;
  }
  function apoyoVisualHtml(ejercicio: Ejercicio): string {
    const tipo = tipoApoyoVisual(ejercicio);
    if (!tipo) return '';
    const fraccion = ejercicio.enunciado.match(/(\d+)\s*\/\s*(\d+)/);
    let visual = '';
    if (tipo === 'fraccion' && fraccion && Number(fraccion[2]) <= 20) {
      const den = Number(fraccion[2]); const num = Math.min(Number(fraccion[1]), den);
      visual = `<div class="barra-fraccion" role="img" aria-label="Barra dividida en ${den} partes iguales, ${num} marcadas">${Array.from({length: den}, (_, i) => `<span class="${i < num ? 'marcada' : ''}"></span>`).join('')}</div>`;
    } else if (tipo === 'recta') visual = '<div class="recta-numerica" role="img" aria-label="Recta numérica esquemática de menos cinco a cinco"><span>−5</span><span>0</span><span>+5</span></div>';
    else if (tipo === 'grafico') visual = '<div class="eje-esquema" role="img" aria-label="Ejes esquemáticos: horizontal y vertical. Usa los datos del enunciado">↗<small>eje vertical · eje horizontal</small></div>';
    else if (tipo === 'tabla') visual = '<table class="tabla-apoyo"><caption>Tabla de apoyo</caption><tr><th>Dato</th><th>Cuenta</th><th>Resultado</th></tr><tr><td>…</td><td>…</td><td>…</td></tr></table>';
    else visual = '<div class="cuadricula-apoyo" role="img" aria-label="Cuadrícula esquemática para dibujar o contar">▦<small>cuadrícula de apoyo</small></div>';
    return `<div class="apoyo-visual"><p><strong>Apoyo visual</strong> (esquema, usa los datos del enunciado):</p>${visual}</div>`;
  }
  // UX-C jerarquía: enunciado y respuesta primero; apoyos secundarios tras el formulario.
  function bloqueApoyo(ejercicio: Ejercicio): string {
    return `<p class="formato-respuesta">💡 ${esc(formatoRespuesta(ejercicio))}</p>${apoyoVisualHtml(ejercicio)}`;
  }
  function bloqueApoyoSecundario(ejercicio: Ejercicio, resuelta: boolean): string {
    const p = activo();
    return `<div class="apoyos-secundarios" aria-label="Apoyos de la pregunta">
      <details class="bloc"><summary>Palabras de este tema (glosario)</summary><dl>${terminosDeTema(ejercicio.codigoMat).map((g) => `<div><dt><strong>${esc(g.termino)}</strong></dt><dd>${esc(g.definicion)}</dd></div>`).join('') || '<p>Sin términos para este tema.</p>'}</dl><p class="nota">Glosario NO_VALIDADO, pendiente de revisión docente. Consultarlo no abandona la sesión ni cuesta corazones.</p><p><button type="button" data-glosario-tema="${ejercicio.codigoMat}">Ver ${ejercicio.codigoMat} en el glosario completo</button></p></details>
      <details class="bloc"><summary>Bloc de notas (no se corrige)</summary><label class="campo">Escribe aquí tus cuentas<textarea rows="3" aria-label="Bloc de notas para cuentas"></textarea></label></details>
      ${!resuelta && p ? `<p><button type="button" data-ayuda-creditos>⚡ Ayuda extra con ${COSTE_AYUDA_CREDITOS} de energía (tienes ${p.economia.creditosEnergia})</button></p>` : ''}</div>`;
  }
  function leyendaEstados(): string {
    return `<p class="leyenda-estados" aria-label="Leyenda de estados"><span>▶ Siguiente tema</span><span>● Disponible</span><span>✓ Completado</span><span>★ Dominado</span><span>🔒 Bloqueado</span></p>`;
  }
  function vistaAjustes(): string {
    const p = activo();
    return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Sin PIN de adulto</p>
      <h2 id="titulo-vista" tabindex="-1">Ajustes</h2>${avisos()}
      <article class="tarjeta"><h3>Accesibilidad</h3>${controlesAjustes()}
      <p class="nota">Estos ajustes no necesitan PIN de adulto${p ? ` y se guardan en tu perfil (${esc(p.alias)}) y en este dispositivo` : ' y se guardan en este dispositivo'}. La lectura en voz alta usa la voz del navegador en castellano; el catalán sigue desactivado hasta revisión humana.</p>
      <p>${botonEscuchar('Hola. Así suena la lectura en voz alta de la Academia.', 'Probar la voz')}</p></article>
      ${privacidadHtml()}
      ${p ? `<article class="tarjeta"><h3>Tu PIN de perfil (opcional)</h3>
      <p>${p.pinAlumno ? 'Tu perfil pide PIN al entrar. Puedes cambiarlo o quitarlo.' : 'Si pones un PIN, nadie podrá entrar en tu perfil sin él. Es opcional.'}</p>
      <form id="form-pin-propio" class="formulario-estrecho">
      <label class="campo">PIN nuevo de 4 dígitos<input name="pin" inputmode="numeric" autocomplete="off" pattern="[0-9]{4}" maxlength="4" type="password" /></label>
      <button class="accion" type="submit">${p.pinAlumno ? 'Cambiar mi PIN' : 'Poner mi PIN'}</button>
      ${p.pinAlumno ? '<button type="button" data-quitar-pin-propio>Quitar mi PIN</button>' : ''}</form></article>` : '<p class="nota">Entra en un perfil para poner tu PIN opcional y guardar ajustes por perfil.</p>'}
      <p><button type="button" data-nav="selector">Volver a perfiles</button></p></section>`;
  }

  function vistaSelector(): string {
    const tarjetas = estado.perfiles
      .map(
        (p) => `<article class="perfil-tarjeta">
          ${avatarHtml(p.avatar, p.alias)}
          <h3>${esc(p.alias)}</h3><p>${esc(descripcionAvatar(p.avatar))}</p>
          <button class="accion" type="button" data-entrar="${p.id}">Entrar como ${esc(p.alias)}</button>
        </article>`,
      )
      .join('');
    return `<section aria-labelledby="titulo-vista">
      <p class="eyebrow">¿Quién entra hoy?</p><h2 id="titulo-vista" tabindex="-1">Elige tu perfil</h2>
      ${avisos()}
      ${estado.perfiles.length === 0 ? '<p class="intro">Todavía no hay perfiles. Crea el primero y entra directamente al mapa; el PIN de adulto se pondrá al entrar en la zona de adulto.</p>' : ''}
      <div class="perfiles">${tarjetas}
        ${estado.perfiles.length < MAX_PERFILES ? `<article class="perfil-tarjeta nueva"><span class="mas" aria-hidden="true">+</span><h3>Nuevo perfil</h3><p>${estado.perfiles.length} de ${MAX_PERFILES} perfiles usados.</p><button class="accion" type="button" data-crear>Crear perfil</button></article>` : `<article class="perfil-tarjeta"><h3>Máximo alcanzado</h3><p>Hay ${MAX_PERFILES} perfiles, el máximo en este dispositivo.</p></article>`}
      </div>
      <p class="nota">Usa un alias inventado. No pongas nombre real, apellidos, colegio ni otros datos personales.</p>
    </section>`;
  }

  function grupoRadio(nombre: string, leyenda: string, opciones: Array<[string, string]>, actual: string): string {
    return `<fieldset class="opciones"><legend>${leyenda}</legend><div class="chips">${opciones
      .map(
        ([valor, etiqueta]) => `<label><input type="radio" name="${nombre}" value="${valor}" ${valor === actual ? 'checked' : ''} /> <span>${etiqueta}</span></label>`,
      )
      .join('')}</div></fieldset>`;
  }

  function grupoTonos(actual: number): string {
    return `<fieldset class="opciones"><legend>Tono de piel</legend><div class="chips">${TONOS_PIEL.map((t) => `<label><input type="radio" name="tono" value="${t.valor}" ${t.valor === actual ? 'checked' : ''} /> <span><span class="muestra-tono" style="background:${t.muestra}" aria-hidden="true"></span>${t.etiqueta}</span></label>`).join('')}</div></fieldset>`;
  }

  function vistaEditor(): string {
    const a = estado.borradorAvatar;
    return `<section aria-labelledby="titulo-vista">
      <p class="eyebrow">${estado.editandoId ? 'Editar perfil' : 'Nuevo perfil'}</p>
      <h2 id="titulo-vista" tabindex="-1">${estado.editandoId ? 'Edita alias y avatar' : 'Crea tu héroe o heroína'}</h2>
      ${avisos()}
      <div class="editor">
        <div class="previa"><h3>Vista previa</h3>${avatarHtml(a, estado.borradorAlias || 'nuevo perfil', 'grande')}
        <p>${esc(descripcionAvatar(a))}</p><p class="nota">128 combinaciones: 2 bases × 4 peinados × 4 tonos × 4 trajes. Sin accesorios, en standby.</p></div>
        <form id="form-perfil" novalidate>
          <label class="campo">Alias inventado
            <input name="alias" value="${esc(estado.borradorAlias)}" minlength="2" maxlength="16" autocomplete="off" required aria-describedby="ayuda-alias" />
          </label><p id="ayuda-alias" class="nota">De 2 a 16 caracteres, único en este dispositivo. Sin nombre real.</p>
          ${grupoRadio('base', 'Base', [['heroe', 'Héroe'], ['heroina', 'Heroína']], a.base)}
          ${grupoRadio('peinado', 'Peinado', PEINADOS[a.base].map((p) => [p.id, p.nombre]), a.peinado)}
          ${grupoTonos(a.tonoPiel)}
          ${grupoRadio('traje', 'Traje', TRAJES[a.base].map((t) => [t.id, t.nombre]), a.traje)}
          <div class="acciones"><button class="accion" type="submit">${estado.editandoId ? 'Guardar cambios' : 'Continuar'}</button>
          <button type="button" data-cancelar>Cancelar</button></div>
        </form>
      </div></section>`;
  }

  function formularioPin(titulo: string, texto: string, id: string, boton: string, doble = false): string {
    const crear = doble;
    return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Solo para quien gestiona perfiles y seguridad</p>
      <h2 id="titulo-vista" tabindex="-1">${titulo}</h2><p class="intro">${texto}</p>${avisos()}
      <form id="${id}" class="formulario-estrecho">
        <label class="campo">${crear ? 'PIN de adulto de 6 a 8 dígitos' : 'PIN de adulto'}<input name="pin" inputmode="numeric" autocomplete="off" pattern="${crear ? '[0-9]{6,8}' : '[0-9]{4,8}'}" maxlength="8" required type="password" /></label>
        ${crear ? '<p class="nota">Elige de 6 a 8 dígitos. Si tu PIN antiguo tenía 4, seguirá entrando hasta que lo cambies.</p>' : ''}
        ${doble ? '<label class="campo">Repite el PIN<input name="pin2" inputmode="numeric" autocomplete="off" pattern="[0-9]{6,8}" maxlength="8" required type="password" /></label>' : ''}
        <button class="accion" type="submit">${boton}</button>
      </form>
      ${id === 'form-pin' ? '<p><button type="button" data-recuperar>He olvidado el PIN</button></p>' : ''}
      <p><button type="button" data-cancelar>Volver a perfiles</button></p></section>`;
  }

  function vistaClave(): string {
    return `<section class="clave-ineludible" aria-labelledby="titulo-vista"><p class="eyebrow">Guárdala ahora: se muestra una sola vez</p>
      <h2 id="titulo-vista" tabindex="-1">Clave de recuperación</h2>${avisos()}
      <p class="intro">Sin esta clave no podrás recuperar el acceso si olvidas el PIN. No la guardes en el mismo dispositivo del alumno.</p>
      <p class="clave" aria-label="Clave de recuperación">${esc(estado.claveMostrada ?? '')}</p>
      <div class="acciones"><button type="button" data-copiar-clave>Copiar clave</button>
      <button type="button" data-descargar-clave>Descargar clave (.txt)</button></div>
      <label class="confirmar"><input type="checkbox" id="clave-guardada" /> La he guardado en un sitio seguro</label>
      <p class="nota">Marca la casilla para continuar. No hay puerta trasera: sin PIN ni esta clave no se podrán usar las funciones de adulto.</p>
      <p><button class="accion" type="button" data-clave-ok disabled>Continuar</button></p></section>`;
  }

  function vistaRecuperar(): string {
    return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Recuperación de adulto</p>
      <h2 id="titulo-vista" tabindex="-1">Introduce la clave de recuperación</h2>${avisos()}
      <form id="form-recuperar" class="formulario-estrecho">
      <label class="campo">Clave de recuperación<input name="clave" autocomplete="off" required /></label>
      <button class="accion" type="submit">Comprobar clave</button></form>
      <p><button type="button" data-cancelar>Volver a perfiles</button></p></section>`;
  }

  function vistaPanel(): string {
    const filas = estado.perfiles
      .map(
        (p) => `<article class="fila-perfil">${avatarHtml(p.avatar, p.alias, 'mini')}
          <div><h3>${esc(p.alias)}</h3><p>${esc(descripcionAvatar(p.avatar))}</p></div>
          <div class="acciones"><button type="button" data-editar="${p.id}" aria-label="Editar perfil de ${esc(p.alias)}">Editar</button>
          <button type="button" data-exportar="${p.id}" aria-label="Exportar JSON de ${esc(p.alias)}">Exportar JSON</button>
          <button type="button" data-reiniciar="${p.id}" aria-label="Reiniciar progreso de ${esc(p.alias)}">Reiniciar progreso</button>
          <button class="peligro" type="button" data-borrar="${p.id}" aria-label="Borrar perfil de ${esc(p.alias)}">Borrar perfil</button></div></article>`,
      )
      .join('');
    const ajuste = (clave: keyof AjustesGlobales, etiqueta: string, femenino = false) =>
      `<label class="confirmar"><input type="checkbox" data-ajuste="${clave}" ${estado.ajustes[clave] ? 'checked' : ''} /> ${etiqueta}: <strong>${estado.ajustes[clave] ? (femenino ? 'activada' : 'activado') : (femenino ? 'desactivada' : 'desactivado')}</strong></label>`;
    return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Sesión de adulto abierta 10 minutos</p>
      <h2 id="titulo-vista" tabindex="-1">Panel de adulto</h2>${avisos()}
      <h3>Perfiles (${estado.perfiles.length}/${MAX_PERFILES})</h3><div class="filas">${filas || '<p>No hay perfiles.</p>'}</div>
      ${estado.perfiles.length < MAX_PERFILES ? '<p><button class="accion" type="button" data-crear>Crear otro perfil</button></p>' : ''}
      ${vistaPreviaImportacion()}
      ${estado.perfiles.map((p) => { const r = resumenProgreso(p); return `<article class="tarjeta"><h3>Progreso de ${esc(p.alias)}</h3>
        <p>${r.porcentaje} % · ${r.temasCompletados} de ${r.temasTotal} temas · ⭐ ${r.estrellasSaldo} en saldo (${r.estrellasHistoricas} ganadas) · ⚡ ${r.creditosEnergia} de energía · ❤️ ${p.corazones.actuales}/${maxCorazones(p)} corazones · Héroe activo: ${heroeActivo(p) ? esc(heroeActivo(p)!.nombre) : 'ninguno'} (${HEROES.filter((h) => p.heroes[h.id].reclutado).length}/6 reclutados) · Villanos ganados: ${villanosGanados(p)}/6 · Omega Prime: ${estadoOmega(p) === 'ganado' ? 'ganado, insignia conseguida' : estadoOmega(p) === 'disponible' ? 'disponible' : 'bloqueado'} (${p.omega.combates} combates, mejor ${p.omega.mejorAciertos} de ${PREGUNTAS_OMEGA}) · ${p.erroresPendientes.length} errores pendientes de repaso</p>
        ${barraProgreso(r.porcentaje, `Progreso total de ${p.alias}: ${r.porcentaje} por ciento`)}
        <ul>${ZONAS.map((z) => { const pz = progresoZona(p, z); const v = villanoDeZona(z.id); const ev = estadoVillano(p, v.id); return `<li>${esc(z.nombre)}: ${pz.porcentaje} % (${pz.completados}/${pz.total}) · Villano ${esc(v.nombre)}: ${ev === 'ganado' ? 'ganado' : ev === 'disponible' ? 'disponible' : 'bloqueado'} (${p.villanos[v.id].combates} combates)</li>`; }).join('')}</ul>
        <details><summary>Detalle por temas</summary><ul>${ZONAS.flatMap((z) => z.temas.map((t) => { const pt = p.progresoTemas[t.codigo]; return `<li>${t.codigo} ${esc(t.titulo)}: ${pt ? `${pt.estado}, ${pt.aciertos} aciertos, ${pt.intentos} intentos` : 'sin empezar'}</li>`; })).join('')}</ul></details>
        <h4>Historial reciente</h4><ul>${[...p.historial].slice(-5).reverse().map((h) => `<li>${esc(h.detalle)}</li>`).join('') || '<li>Sin movimientos todavía.</li>'}</ul></article>`; }).join('')}
      <div class="rejilla">
        <article class="tarjeta"><h3>Ajustes de accesibilidad</h3>
          ${controlesAjustes()}
          <p class="nota">Catalán: pendiente de revisión humana, no se activa en S1.</p></article>
        <article class="tarjeta"><h3>Seguridad</h3>
          <form id="form-cambiar-pin"><label class="campo">PIN actual<input name="actual" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required /></label>
          <label class="campo">PIN nuevo de 6 a 8 dígitos<input name="nuevo" type="password" inputmode="numeric" pattern="[0-9]{6,8}" maxlength="8" required /></label>
          <label class="campo">Repite el PIN nuevo<input name="nuevo2" type="password" inputmode="numeric" pattern="[0-9]{6,8}" maxlength="8" required /></label>
          <button class="accion" type="submit">Cambiar PIN</button></form></article>
        <article class="tarjeta"><h3>Importar un perfil JSON</h3>
          <p>${estado.perfiles.length} perfil(es) guardados en IndexedDB. Sin cuentas ni envío a servidor.</p>
          <p>Exporta <strong>un perfil</strong> desde su fila. El JSON no contiene PIN, hash ni clave de recuperación. Importar exige PIN, valida el archivo completo, máximo 5 MB, y no guarda nada si falla.</p>
          <form id="form-importar">
            <label class="campo">Archivo JSON del perfil
              <input name="archivo" type="file" accept=".json,application/json" required aria-describedby="ayuda-importar" />
            </label>
            <p id="ayuda-importar" class="nota">Un solo perfil, máximo 5 MB. Primero verás una vista previa; todavía no se guardará nada.</p>
            <label class="campo">PIN de adulto para revisar la importación
              <input name="pin" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4,8}" maxlength="8" required />
            </label>
            <button class="accion" type="submit">Revisar archivo</button>
          </form></article>
      </div>
      ${privacidadHtml()}${creditosHtml()}
      <p><button type="button" data-cerrar-sesion>Cerrar sesión de adulto</button></p></section>`;
  }


  function vistaPreviaImportacion(): string {
    const previa = estado.importacionPrevia;
    if (!previa) return '';
    const conflicto = estado.perfiles.find((p) => normalizarAlias(p.alias) === normalizarAlias(previa.perfil.alias));
    const sinHueco = !conflicto && estado.perfiles.length >= MAX_PERFILES;
    const aliasInicial = conflicto ? aliasSugerido(previa.perfil.alias, estado.perfiles) : previa.perfil.alias;
    return `<article class="tarjeta importacion-previa" aria-labelledby="titulo-importacion">
      <h3 id="titulo-importacion" tabindex="-1">Vista previa de importación</h3>
      <p><strong>${esc(previa.perfil.alias)}</strong> · ${esc(descripcionAvatar(previa.perfil.avatar))}</p>
      <ul>
        <li>Temas completados: ${previa.temasCompletados} de ${previa.temasTotal}</li>
        <li>Estrellas en saldo: ${previa.estrellasSaldo} · Energía: ${previa.creditosEnergia}</li>
        <li>Héroes reclutados: ${previa.heroesReclutados} de 6 · Villanos ganados: ${previa.villanosGanados} de 6</li>
        <li>Omega Prime: ${previa.omegaGanado ? 'ganado, con insignia' : 'sin ganar'}</li>
        <li>Versión del archivo: ${previa.versionOrigen} · Exportado: ${esc(previa.exportadoEn.slice(0, 10))}</li>
      </ul>
      ${conflicto ? `<p class="error" role="alert">Ya existe un perfil con el alias ${esc(conflicto.alias)}. Elige si añades el importado con otro alias o sustituyes el existente. Sustituir borra el progreso actual de ${esc(conflicto.alias)} y no se puede deshacer.</p>` : '<p>El alias no existe en este dispositivo.</p>'}
      ${sinHueco ? `<p class="error" role="alert">Ya hay ${MAX_PERFILES} perfiles, el máximo. Borra uno antes de importar este alias nuevo.</p>` : ''}
      <form id="form-confirmar-importacion">
        ${conflicto ? `<fieldset class="opciones"><legend>¿Qué quieres hacer?</legend><div class="chips-columna">
          <label><input type="radio" name="modo" value="anadir" ${estado.perfiles.length >= MAX_PERFILES ? 'disabled' : 'checked'} /> <span>Añadir como perfil nuevo${estado.perfiles.length >= MAX_PERFILES ? ' (sin hueco: ya hay 5)' : ''}</span></label>
          <label><input type="radio" name="modo" value="sustituir" ${estado.perfiles.length >= MAX_PERFILES ? 'checked' : ''} /> <span>Sustituir el perfil existente ${esc(conflicto.alias)}</span></label>
        </div></fieldset>` : '<input type="hidden" name="modo" value="anadir" />'}
        <label class="campo">Alias final en este dispositivo
          <input name="alias" value="${esc(aliasInicial)}" minlength="2" maxlength="16" autocomplete="off" required aria-describedby="ayuda-alias-importar" />
        </label>
        <p id="ayuda-alias-importar" class="nota">Si añades y el alias ya existe, usa uno distinto. Si sustituyes, puedes conservar el mismo alias.</p>
        <label class="campo">PIN de adulto para confirmar la importación
          <input name="pin" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4,8}" maxlength="8" required />
        </label>
        <div class="acciones">
          <button class="accion" type="submit" ${sinHueco ? 'disabled' : ''}>Importar perfil</button>
          <button type="button" data-importar-cancelar>Cancelar importación</button>
        </div>
      </form></article>`;
  }

  function barraProgreso(porcentaje: number, etiqueta: string): string {
    return `<div class="barra" role="progressbar" aria-label="${esc(etiqueta)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${porcentaje}"><span style="width:${porcentaje}%"></span></div>`;
  }

  function heroeActivoHtml(p: PerfilAlumno): string {
    const h = heroeActivo(p);
    if (h) return `<p class="heroe-activo">${h.icono} Héroe activo: <strong>${esc(h.nombre)}</strong> · ${esc(h.habilidad)}</p>`;
    // UX-11: sin Equipo revelado no se presenta el metajuego el día 1.
    if (!equipoRevelado(p)) return '';
    return '<p class="heroe-activo">Sin héroe activo. Recluta uno en Equipo por 1 estrella.</p>';
  }

  // UX-18: empty state = 1 frase de qué falta + 1 CTA al siguiente paso.
  function vacioHtml(titulo: string, frase: string, cta: string): string {
    return `<article class="tarjeta vacio"><p class="estado">🔒 Todavía no</p><h3>${esc(titulo)}</h3><p>${frase}</p><div class="acciones">${cta}</div></article>`;
  }

  // UX-12: economía en un solo término alumno (energía) y «¿Qué es esto?».
  function queEsEstoHtml(p: PerfilAlumno): string {
    const heroe = equipoRevelado(p)
      ? '🦸 <strong>Héroe:</strong> te ayuda con una habilidad. Solo actúa el héroe activo.'
      : '🦸 <strong>Héroe:</strong> aparecerá cuando completes la primera zona.';
    const villano = villanosRevelados(p)
      ? '⚔️ <strong>Villano:</strong> combate de 10 preguntas al completar su zona.'
      : '⚔️ <strong>Villano:</strong> aparecerá cuando completes una zona entera.';
    return `<article class="tarjeta"><h3>¿Qué es esto?</h3><ul class="que-es-esto">
      <li>❤️ <strong>Corazón:</strong> cada fallo cuesta 1. El repaso te ayuda a recuperarlos.</li>
      <li>⭐ <strong>Estrella:</strong> abre zonas nuevas y recluta héroes. Completar temas da más de las que cuesta avanzar.</li>
      <li>⚡ <strong>Energía:</strong> se gana acertando (10 por acierto) y se gasta en la ayuda extra de las preguntas.</li>
      <li>${heroe}</li><li>${villano}</li></ul></article>`;
  }

  function corazonesHtml(p: PerfilAlumno): string {
    const maximo = maxCorazones(p);
    const llenos = '❤️'.repeat(p.corazones.actuales);
    const vacios = '🤍'.repeat(Math.max(0, maximo - p.corazones.actuales));
    const minutos = minutosParaSiguienteCorazon(p);
    const visual = IMAGEN_CORAZON_LLENO.src && IMAGEN_CORAZON_VACIO.src
      ? `<span class="corazones-imagenes" aria-hidden="true">${Array.from({ length: maximo }, (_, i) => `<img class="corazon-imagen" src="${i < p.corazones.actuales ? IMAGEN_CORAZON_LLENO.src : IMAGEN_CORAZON_VACIO.src}" alt="" />`).join('')}</span>`
      : `<span class="corazon-pendiente" role="img" aria-label="Imagen de corazón pendiente de entregar"><span aria-hidden="true">${llenos}${vacios}</span><small>Imagen pendiente</small></span>`;
    const ayuda = p.corazones.actuales === 0
      ? ` · El repaso te ayuda a recuperar corazones${minutos ? `. Siguiente corazón en ${minutos} min` : ''}.`
      : minutos
        ? ` · El repaso te ayuda a recuperar corazones. Siguiente corazón en ${minutos} min.`
        : ' · Corazones llenos: a practicar. Si bajan, el repaso te ayuda a recuperarlos.';
    return `<p class="corazones">${visual} <strong>${p.corazones.actuales} de ${maximo} corazones</strong>${ayuda}</p>`;
  }

  function fondoProgreso(): string {
    return FONDO_PROGRESO_ESCRITORIO.src && FONDO_PROGRESO_MOVIL.src
      ? ` style="--fondo-progreso:url(${FONDO_PROGRESO_ESCRITORIO.src});--fondo-progreso-movil:url(${FONDO_PROGRESO_MOVIL.src})"` : '';
  }

  function fondoRepaso(): string {
    return FONDO_REPASO_ESCRITORIO.src && FONDO_REPASO_MOVIL.src
      ? ` style="--fondo-repaso:url(${FONDO_REPASO_ESCRITORIO.src});--fondo-repaso-movil:url(${FONDO_REPASO_MOVIL.src})"` : '';
  }

  function imagenZona(zonaId: IdZona, nombre: string): string {
    const imagen = IMAGENES_ZONA[zonaId];
    const zona = zonaPorId(zonaId);
    if (imagen.src) return `<img class="zona-imagen" src="${imagen.src}" alt="Ilustración de ${esc(nombre)}" />`;
    return `<div class="zona-imagen zona-pendiente ${zona.claseColor}" role="img" aria-label="Imagen de ${esc(nombre)} pendiente de entregar"><span aria-hidden="true">${zona.icono}</span><small>Imagen pendiente</small></div>`;
  }

  function vistaMapa(): string {
    const p = activo();
    if (!p) return vistaSelector();
    const tarjetas = ZONAS.map((zona) => {
      const abierta = zonaAbierta(p, zona.id);
      const progreso = progresoZona(p, zona);
      const completada = progreso.completados === progreso.total;
      const estadoZona = completada ? 'Completada' : abierta ? 'Abierta' : 'Bloqueada';
      const faltan = zona.costeEstrellas - p.economia.estrellasSaldo;
      return `<article class="zona-tarjeta ${abierta ? '' : 'bloqueada'}">
        ${imagenZona(zona.id, zona.nombre)}
        <div class="zona-cuerpo">
          <p class="estado">${abierta ? (completada ? '✓ Completada' : '● Abierta') : '🔒 Bloqueada'}</p>
          <h3>${esc(zona.nombre)}</h3>
          <p>${zona.desde} a ${zona.hasta} · ${progreso.porcentaje} % · ${progreso.completados} de ${progreso.total} temas</p>
          ${barraProgreso(progreso.porcentaje, `Progreso de ${zona.nombre}: ${progreso.porcentaje} por ciento`)}
          ${abierta
            ? `<button class="accion" type="button" data-zona="${zona.id}">Entrar en ${esc(zona.nombre)}</button>`
            : `<p>Cuesta <strong>${zona.costeEstrellas} estrellas</strong>.${faltan > 0 ? ` Te faltan ${faltan}.` : ' Puedes abrirla ahora.'}</p>
               <button class="accion" type="button" data-abrir-zona="${zona.id}" ${faltan > 0 ? 'disabled aria-describedby="motivo-zona-' + zona.id + '"' : ''}>Abrir por ${zona.costeEstrellas} estrellas</button>${faltan > 0 ? `<small id="motivo-zona-${zona.id}">Deshabilitado: te faltan ${faltan} estrellas. Completa temas para ganarlas.</small>` : ''}`}
          ${(() => { const v = villanoDeZona(zona.id); const ev = estadoVillano(p, v.id); return ev === 'bloqueado' ? '' : `<p>Villano: <strong>${v.icono} ${esc(v.nombre)}</strong> · ${ev === 'ganado' ? '✓ Ganado' : '⚔️ Disponible'}</p>`; })()}
          <span class="sr-solo">Estado: ${estadoZona}</span>
        </div></article>`;
    }).join('');
    const fondoMapa = FONDO_MAPA_ESCRITORIO.src && FONDO_MAPA_MOVIL.src
      ? ` style="--fondo-mapa:url(${FONDO_MAPA_ESCRITORIO.src});--fondo-mapa-movil:url(${FONDO_MAPA_MOVIL.src})"` : '';
    return `<section class="mapa-vista" aria-labelledby="titulo-vista"${fondoMapa}>
      <div class="mapa-cabecera">${avatarHtml(p.avatar, p.alias, 'mini')}
        <div><p class="eyebrow">Mapa de la Academia</p>
        <h2 id="titulo-vista" tabindex="-1">Hola, ${esc(p.alias)}</h2>
        <p class="saldo" aria-label="Saldos">⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</p>${corazonesHtml(p)}${heroeActivoHtml(p)}</div>
      </div>${avisos()}
      ${(() => { const abierta = ZONAS.find((z) => zonaAbierta(p, z.id) && siguienteTema(p, z)); const sig = abierta ? siguienteTema(p, abierta) : null; return sig && abierta ? `<article class="tarjeta siguiente-paso"><p class="estado">▶ Siguiente tema</p><h3>${sig.codigo} · ${esc(sig.titulo)}</h3><p>${esc(abierta.nombre)}. Un solo paso: empieza por aquí.</p><button class="accion" type="button" data-tema="${sig.codigo}">▶ Empezar ${sig.codigo} ahora</button></article>` : '<article class="tarjeta siguiente-paso"><p class="estado">✓ Todos los temas completados</p><p>Ya no queda siguiente tema: repasa y domina temas.</p></article>'; })()}
      ${leyendaEstados()}
      <p class="intro">La primera zona está abierta. Las demás se abren gastando estrellas; ganas estrellas completando temas${villanosRevelados(p) ? ', el repaso diario y derrotando al villano de cada zona completada' : ' y con el repaso diario'}. Cada fallo cuesta 1 corazón y el repaso te ayuda a recuperarlos.${equipoRevelado(p) ? ' En Equipo reclutas héroes por 1 estrella.' : ' Al completar la primera zona aparecerá tu Equipo de héroes.'} Completar temas da más estrellas de las que cuesta avanzar: no hace falta farmear.</p>
      <div class="zonas">${tarjetas}</div>
      ${omegaRevelado(p) ? (() => { const eo = estadoOmega(p); const po = progresoOmega(p); return `<article class="tarjeta omega-tarjeta ${eo}"><h3>${OMEGA.icono} Omega Prime, desafío final</h3><p>Estado: <strong>${eo === 'ganado' ? '✓ Ganado, insignia Omega conseguida' : eo === 'disponible' ? '⚔️ Disponible: 30 preguntas, solo se gana con 30 de 30' : `🔒 Bloqueado: completa los 54 temas (${po.temasCompletados}/${po.temasTotal}) y gana los 6 villanos (${po.villanosGanados}/${po.villanosTotal})`}</strong></p><button class="accion" type="button" data-nav="omega">Ver a Omega Prime</button></article>`; })() : vacioHtml('Algo grande te espera al final', 'Completa temas y zonas: el desafío final aparecerá cuando estés listo.', '<button class="accion" type="button" data-nav="progreso">Ver mi progreso</button>')}
      <div class="acciones"><button type="button" data-editar="${p.id}">Editar avatar</button>
      <button type="button" data-nav="selector">Cambiar de perfil</button>
      <button type="button" data-nav="ajustes" ${estado.vista === 'ajustes' ? 'aria-current="page"' : ''}>Ajustes</button></div>
    </section>`;
  }

  function vistaZona(): string {
    const p = activo();
    if (!p) return vistaSelector();
    const zona = zonaPorId(estado.zonaId);
    if (!zonaAbierta(p, zona.id)) return vistaMapa();
    const progreso = progresoZona(p, zona);
    const siguiente = siguienteTema(p, zona);
    const temas = zona.temas.map((tema, indice) => {
      const estadoT = estadoTema(p, zona, indice);
      const etiqueta = p.progresoTemas[tema.codigo]?.dominado ? '★ Dominado: acertaste casi todo a la primera' : estadoT === 'completado' ? '✓ Completado (sin dominar aún)' : estadoT === 'disponible' ? (siguiente?.codigo === tema.codigo ? '▶ Siguiente tema' : '● Disponible') : '🔒 Bloqueado';
      return `<li class="tema ${estadoT}${siguiente?.codigo === tema.codigo && estadoT === 'disponible' ? ' siguiente' : ''}">
        <div><strong>${tema.codigo}</strong><span>${esc(tema.titulo)}</span><em>${etiqueta}</em></div>
        ${estadoT === 'bloqueado'
          ? `<span><button type="button" disabled aria-label="${tema.codigo} bloqueado">Bloqueado</button> <small>Completa el tema anterior para abrirlo.</small></span>`
          : `<button class="accion" type="button" data-tema="${tema.codigo}">${estadoT === 'completado' ? 'Repasar' : 'Empezar'} ${tema.codigo}</button>`}
      </li>`;
    }).join('');
    return `<section aria-labelledby="titulo-vista">
      ${imagenZona(zona.id, zona.nombre)}
      <p class="eyebrow">${zona.desde} a ${zona.hasta}</p>
      <h2 id="titulo-vista" tabindex="-1">${esc(zona.nombre)}</h2>${avisos()}
      <p class="intro">${progreso.porcentaje} % · ${progreso.completados} de ${progreso.total} temas completados.</p>
      ${barraProgreso(progreso.porcentaje, `Progreso de ${zona.nombre}: ${progreso.porcentaje} por ciento`)}
      ${(() => { const v = villanoDeZona(zona.id); const ev = estadoVillano(p, v.id); return ev === 'bloqueado' ? vacioHtml('Al final de esta zona hay un combate', `Completa los ${progreso.total} temas de ${esc(zona.nombre)} (${progreso.completados}/${progreso.total}) y se revelará quién te espera.`, siguiente ? `<button class="accion" type="button" data-tema="${siguiente.codigo}">▶ Empezar ${siguiente.codigo} ahora</button>` : '<button class="accion" type="button" data-nav="mapa">Volver al mapa</button>') : `<article class="tarjeta"><h3>${v.icono} Villano de la zona: ${esc(v.nombre)}</h3><p>${esc(v.descripcion)}</p><p>Estado: <strong>${ev === 'ganado' ? '✓ Ganado' : '⚔️ Disponible para combatir'}</strong></p><button class="accion" type="button" data-villano="${v.id}">Ver a ${esc(v.nombre)}</button></article>`; })()}
      ${siguiente ? `<article class="tarjeta siguiente-paso"><p class="estado">▶ Siguiente tema</p><h3>${siguiente.codigo} · ${esc(siguiente.titulo)}</h3><button class="accion" type="button" data-tema="${siguiente.codigo}">▶ Empezar ${siguiente.codigo} ahora</button></article>` : '<p class="resultado" role="status">✓ Zona completada: ya no queda siguiente tema en esta zona.</p>'}
      ${leyendaEstados()}
      <p class="nota">Temas en orden: completa uno para abrir el siguiente. Contenido bruto no validado todavía.</p>
      <ol class="temas">${temas}</ol>
      <p><button type="button" data-nav="mapa">Volver al mapa</button></p>
    </section>`;
  }

  function imagenResultado(tipo: 'acierto' | 'fallo' | 'completado'): string {
    const imagen = tipo === 'acierto' ? IMAGEN_ACIERTO : tipo === 'fallo' ? IMAGEN_FALLO : IMAGEN_TEMA_COMPLETADO;
    const icono = tipo === 'acierto' ? '🎉' : tipo === 'fallo' ? '💪' : '⭐';
    const alt = tipo === 'acierto' ? 'Acierto' : tipo === 'fallo' ? 'A intentarlo otra vez' : 'Tema completado con estrella';
    if (imagen.src) return `<img class="resultado-imagen" src="${imagen.src}" alt="${alt}" />`;
    return `<div class="resultado-imagen resultado-pendiente" role="img" aria-label="${alt}. Imagen pendiente de entregar"><span aria-hidden="true">${icono}</span><small>Imagen pendiente</small></div>`;
  }

  function vistaTema(): string {
    const p = activo();
    if (!p) return vistaSelector();
    const zona = zonaPorId(estado.zonaId);
    const tema = zona.temas.find((t) => t.codigo === estado.temaCodigo) ?? zona.temas[0]!;
    const ejercicios = ejerciciosDeTema(tema.codigo);
    const completado = p.progresoTemas[tema.codigo]?.estado === 'completado';
    return `<section aria-labelledby="titulo-vista">
      <p class="eyebrow">${esc(zona.nombre)} · ${tema.codigo}${p.progresoTemas[tema.codigo]?.dominado ? ' · ★ Dominado: acertaste casi todo a la primera' : completado ? ' · ✓ Completado (sin dominar aún)' : ''}</p>
      <h2 id="titulo-vista" tabindex="-1">${esc(tema.titulo)}</h2>${avisos()}
      ${(() => { const ex = explicacionDeTema(tema.codigo); return `<article class="tarjeta"><h3>Explicación</h3>
      <p><strong>Idea clave:</strong> ${esc(ex.idea)}</p>
      <p><strong>Ejemplo:</strong> ${esc(ex.ejemplo)}</p>
      <p><strong>Error frecuente:</strong> ${esc(ex.errorFrecuente)}</p>
      <p><strong>Comprueba:</strong> ${esc(ex.comprobacion)}</p>
      <p>${botonEscuchar(`${tema.titulo}. Idea clave: ${ex.idea} Ejemplo: ${ex.ejemplo} Error frecuente: ${ex.errorFrecuente} Comprueba: ${ex.comprobacion}`, 'Escuchar la explicación')}</p>
      <p class="nota">${NOTA_EXPLICACIONES}</p></article>`; })()}
      <article class="tarjeta"><h3>El reto</h3>
      <p>${ejercicios.length} preguntas · ${MAX_INTENTOS} intentos por pregunta · ayuda progresiva en cada fallo.</p>
      <p>Completa el tema acertando la mayoría: al menos <strong>${mayoria(ejercicios.length)} de ${ejercicios.length}</strong>. Al completarlo ganas <strong>1 estrella</strong>, una sola vez. <strong>Dominado</strong> es otra cosa: completar con al menos el 80 % a primer intento. Cada fallo cuesta <strong>1 corazón</strong>.</p></article>
      ${corazonesHtml(p)}
      ${p.corazones.actuales === 0 ? '<p class="resultado" role="status">Toca repasar para recuperar corazones: lee la explicación y completa el repaso para recuperar 1 corazón. También llega 1 cada 30 minutos.</p>' : ''}
      <div class="acciones"><button class="accion" type="button" data-empezar-reto ${p.corazones.actuales === 0 ? 'disabled' : ''}>${estado.sesion && estado.sesion.codigoMat === tema.codigo && !estado.resultado ? `Continuar el reto (pregunta ${estado.sesion.indice + 1})` : 'Empezar el reto'}</button>
      ${p.corazones.actuales === 0 ? '<button class="accion" type="button" data-nav="repaso">Ir al repaso</button>' : ''}
      <button type="button" data-glosario-tema="${tema.codigo}">Glosario de ${tema.codigo}</button>
      <button type="button" data-zona="${zona.id}">Volver a la zona</button>
      <button type="button" data-nav="mapa">Volver al mapa</button></div>
    </section>`;
  }

  function vistaReto(): string {
    const p = activo();
    if (!p || !estado.sesion) return vistaMapa();
    const zona = zonaPorId(estado.zonaId);
    const tema = zona.temas.find((t) => t.codigo === estado.sesion!.codigoMat) ?? zona.temas[0]!;
    const ejercicios = ejerciciosDeTema(tema.codigo);
    const ejercicio = ejercicios[estado.sesion.indice]!;
    const ayudas = ayudasConHeroe(p, ejercicio).slice(0, (estado.sesion.ayudaCreditos ? 99 : estado.sesion.intentosPregunta) + (heroeActivo(p)?.id === 'nebula' ? 1 : 0));
    const resuelta = estado.sesion.feedbackOk === true || estado.sesion.mostrarSolucion;
    const feedbackFallo = !resuelta && estado.sesion.feedbackOk === false;
    const opciones = opcionesHtml(ejercicio, resuelta);
    const fondoReto = FONDO_RETO_ESCRITORIO.src && FONDO_RETO_MOVIL.src
      ? ` style="--fondo-reto:url(${FONDO_RETO_ESCRITORIO.src});--fondo-reto-movil:url(${FONDO_RETO_MOVIL.src})"` : '';
    return `<section class="reto-vista" aria-labelledby="titulo-vista"${fondoReto}>
      <p class="eyebrow">${tema.codigo} · Pregunta ${estado.sesion.indice + 1} de ${ejercicios.length}</p>
      <h2 id="titulo-vista" tabindex="-1">${esc(tema.titulo)}</h2>
      ${barraProgreso(Math.round((estado.sesion.indice / ejercicios.length) * 100), `Progreso del reto: pregunta ${estado.sesion.indice + 1} de ${ejercicios.length}`)}
      ${heroeActivoHtml(p)}<p>Aciertos: <strong>${estado.sesion.aciertos}</strong> · Intentos en esta pregunta: <strong>${estado.sesion.intentosPregunta} de ${MAX_INTENTOS}</strong></p>${corazonesHtml(p)}
      <article class="tarjeta pregunta"><p class="pregunta-etiqueta">Pregunta</p><h3 class="enunciado">${esc(ejercicio.enunciado)}</h3><p class="escuchar-pregunta">${botonEscuchar(ejercicio.enunciado, 'Escuchar la pregunta')}</p>
      ${bloqueApoyo(ejercicio)}
      <form id="form-reto">${opciones}
      ${resuelta ? '' : `<button class="accion" type="submit">${feedbackFallo ? 'Probar otra vez' : 'Comprobar respuesta'}</button>`}</form>
      ${bloqueApoyoSecundario(ejercicio, resuelta)}
      ${estado.sesion.feedback ? `<div class="${estado.sesion.feedbackOk ? 'resultado' : 'error'}" role="${estado.sesion.feedbackOk ? 'status' : 'alert'}">${estado.sesion.feedbackOk ? imagenResultado('acierto') : imagenResultado('fallo')}<p>${esc(estado.sesion.feedback)}</p></div>` : ''}
      ${feedbackFallo ? '<p><button type="button" data-pedir-pista>Pedir pista</button></p>' : ''}
      ${ayudas.length && (!resuelta || estado.sesion.mostrarSolucion) ? `<div class="ayudas"><h4 tabindex="-1">Ayudas${heroeActivo(p)?.id === 'nebula' ? ' (con pista extra de Nébula)' : ''}</h4><ol>${ayudas.map((a) => `<li>${esc(a)}</li>`).join('')}</ol></div>` : ''}
      ${estado.sesion.mostrarSolucion ? `<div class="resultado"><p>Respuesta correcta: <strong>${esc(ejercicio.respuesta)}</strong></p><p>${esc(explicacionBreveSolucion(ejercicio))}</p><p class="nota">${esc(NOTA_EXPLICACIONES)}</p></div>` : ''}
      ${resuelta ? `<p><button class="accion" type="button" data-siguiente>${p.corazones.actuales === 0 ? 'Ir al repaso' : estado.sesion.indice + 1 >= ejercicios.length ? 'Ver resultado' : 'Siguiente ejercicio'}</button> <button type="button" data-nav="mapa">Volver al mapa</button></p>` : ''}
      </article>
      <p><button type="button" data-nav="zona">Salir del reto</button></p>
    </section>`;
  }

  function vistaResultado(): string {
    const p = activo();
    if (!p || !estado.resultado || !estado.sesion) return vistaMapa();
    const zona = zonaPorId(estado.zonaId);
    const tema = zona.temas.find((t) => t.codigo === estado.sesion!.codigoMat) ?? zona.temas[0]!;
    const r = estado.resultado;
    return `<section aria-labelledby="titulo-vista">
      <p class="eyebrow">${tema.codigo} · Resultado</p>
      <h2 id="titulo-vista" tabindex="-1">${r.completado ? '¡Tema completado!' : 'Casi, a reforzar'}</h2>${avisos()}
      ${r.completado ? imagenResultado('completado') : imagenResultado('fallo')}
      <p class="intro">Has acertado <strong>${r.aciertos} de ${r.total}</strong>. ${r.completado ? `Necesitabas ${mayoria(r.total)}.` : `Necesitas ${mayoria(r.total)} para completar el tema; repítelo cuando quieras.`}</p>
      ${r.estrellaNueva ? '<p class="saldo">⭐ +1 estrella</p>' : r.completado ? '<p>La estrella de este tema ya la tenías; no se duplica.</p>' : ''}
      <p>${r.dominado ? '★ <strong>Tema dominado</strong> (80 % o más a primer intento).' : `Completado no es lo mismo que dominado: a primer intento has acertado ${r.aciertosPrimerIntento} de ${r.total}; domina el tema con el 80 % a primer intento.`}</p>
      <p>⚡ +${r.creditosGanados} de energía${r.bonusQuantor ? ' (Quantor +50 %)' : ''}</p><p>Saldos: <strong>⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</strong></p>
      <div class="acciones"><button class="accion" type="button" data-zona="${zona.id}">Volver a la zona</button>
      <button type="button" data-nav="mapa">Volver al mapa</button>
      <button type="button" data-tema="${tema.codigo}">Repetir tema</button></div>
    </section>`;
  }

  function vistaProgreso(): string {
    const p = activo();
    if (!p) return vistaSelector();
    const r = resumenProgreso(p);
    const creditos = IMAGEN_CREDITOS.src
      ? `<img class="resultado-imagen" src="${IMAGEN_CREDITOS.src}" alt="Energía" />`
      : `<div class="resultado-imagen resultado-pendiente" role="img" aria-label="Energía. Imagen pendiente de entregar"><span aria-hidden="true">⚡</span><small>Imagen pendiente</small></div>`;
    const zonaCompleta = IMAGEN_ZONA_COMPLETADA.src
      ? `<img class="resultado-imagen" src="${IMAGEN_ZONA_COMPLETADA.src}" alt="Zona completada" />`
      : `<div class="resultado-imagen resultado-pendiente" role="img" aria-label="Zona completada. Imagen pendiente de entregar"><span aria-hidden="true">🏆</span><small>Imagen pendiente</small></div>`;
    return `<section class="progreso-vista" aria-labelledby="titulo-vista"${fondoProgreso()}><p class="eyebrow">${esc(p.alias)} · Mi progreso</p>
      <h2 id="titulo-vista" tabindex="-1">Mi progreso</h2>${avisos()}
      <div class="rejilla">
        <article class="tarjeta"><h3>Temas</h3><p class="saldo">${r.porcentaje} %</p>
        <p>${r.temasCompletados} de ${r.temasTotal} temas completados${dominioRevelado(p) ? ` · ★ ${r.temasDominados} dominados (80 % a primer intento)` : ''}</p>
        ${barraProgreso(r.porcentaje, `Progreso total: ${r.porcentaje} por ciento`)}</article>
        <article class="tarjeta"><h3>Estrellas</h3><p class="saldo">⭐ ${r.estrellasSaldo}</p>
        <p>${r.estrellasHistoricas} ganadas en total. Abrir zonas las gasta.</p></article>
        <article class="tarjeta"><h3>Energía</h3>${creditos}<p class="saldo">⚡ ${r.creditosEnergia}</p>
        <p>10 por acierto, también al repetir: practicar no vale menos. Úsalos en la ayuda extra de las preguntas (${COSTE_AYUDA_CREDITOS} de energía).</p></article>
        <article class="tarjeta"><h3>Corazones y repaso</h3>${corazonesHtml(p)}${heroeActivoHtml(p)}
        <p>${p.erroresPendientes.length} errores pendientes. El repaso te ayuda a recuperar corazones: a 0, completarlo recupera 1 corazón; la estrella es una vez al día. Siguiente corazón por tiempo en 30 minutos como máximo.</p>
        <button class="accion" type="button" data-nav="repaso">Ir al repaso</button></article>
        <article class="tarjeta"><h3>Zonas</h3>${zonaCompleta}<p>${r.zonasAbiertas} de 6 abiertas · ${r.zonasCompletadas} completadas</p>
        <ul>${ZONAS.map((z) => { const pz = progresoZona(p, z); return `<li>${esc(z.nombre)}: ${pz.porcentaje} % (${pz.completados}/${pz.total})</li>`; }).join('')}</ul></article>
        ${villanosRevelados(p) ? `<article class="tarjeta"><h3>Villanos</h3><p class="saldo">⚔️ ${r.villanosGanados} de 6 ganados</p>
        <ul>${VILLANOS.map((v) => { const ev = estadoVillano(p, v.id); return `<li>${v.icono} ${esc(v.nombre)}: ${ev === 'ganado' ? '✓ ganado' : ev === 'disponible' ? '⚔️ disponible' : '🔒 bloqueado'}</li>`; }).join('')}</ul>
        <button class="accion" type="button" data-nav="villanos">Ir a villanos</button></article>` : vacioHtml('Villanos', 'Completa una zona entera y aparecerá su villano.', '<button class="accion" type="button" data-nav="mapa">Ir al mapa</button>')}
        ${omegaRevelado(p) ? (() => { const eo = estadoOmega(p); const po = progresoOmega(p); return `<article class="tarjeta omega-tarjeta ${eo}"><h3>${OMEGA.icono} Omega Prime</h3>${imagenInsigniaOmega(p)}<p class="saldo">${eo === 'ganado' ? '✓ Ganado' : eo === 'disponible' ? '⚔️ Disponible' : '🔒 Bloqueado'}</p><p>${po.temasCompletados}/${po.temasTotal} temas · ${po.villanosGanados}/${po.villanosTotal} villanos · ${p.omega.combates} combates · mejor ${p.omega.mejorAciertos} de ${PREGUNTAS_OMEGA}${p.omega.insigniaOmega ? ' · Insignia Omega conseguida' : ''}</p><button class="accion" type="button" data-nav="omega">Ir a Omega Prime</button></article>`; })() : vacioHtml('Desafío final', 'Completa los 54 temas y gana los 6 villanos para revelarlo.', '<button class="accion" type="button" data-nav="mapa">Ir al mapa</button>')}
      </div>
      ${queEsEstoHtml(p)}
      <article class="tarjeta"><h3>Tu aprendizaje</h3><p>${r.temasDominados > 0 ? `Ya dominas ${r.temasDominados} tema(s) al 80 % a primer intento. Dominar vale más que completar deprisa.` : 'Todavía no dominas ningún tema: dominado es completar con el 80 % a primer intento. Repasar errores es el camino.'}</p><p class="nota">Antes de repetir, piensa: ¿qué estrategia te funcionó y qué error quieres evitar? Repetir vale lo mismo que la primera vez.</p></article>
      <article class="tarjeta"><h3>Qué ve el adulto</h3>
      <p>En el panel de adulto se ven tu alias, avatar, temas completados y dominados, estrellas, energía, corazones, héroe activo, villanos, Omega, errores pendientes e historial de movimientos. No se ven tus respuestas escritas una a una ni tu PIN de perfil. Todo queda en este dispositivo, sin cuentas.</p></article>
      <article class="tarjeta"><h3>Movimientos recientes</h3>
      <ul>${[...p.historial].slice(-8).reverse().map((h) => `<li>${esc(h.detalle)}</li>`).join('') || '<li>Completa tu primer tema para ganar estrella y energía.</li>'}</ul></article>
      <div class="acciones"><button class="accion" type="button" data-nav="mapa">Volver al mapa</button></div>
    </section>`;
  }

  function vistaRepaso(): string {
    const p = activo();
    if (!p) return vistaSelector();
    const sesion = seleccionarRepaso(p);
    const deErrores = sesion.filter((e) => p.erroresPendientes.includes(e.id)).length;
    const vencidos = repasosVencidos(p).length;
    return `<section class="repaso-vista" aria-labelledby="titulo-vista"${fondoRepaso()}><p class="eyebrow">${esc(p.alias)} · Repaso</p>
      <h2 id="titulo-vista" tabindex="-1">Repaso de errores y refuerzo</h2>${avisos()}
      ${corazonesHtml(p)}
      <article class="tarjeta"><h3>Cómo funciona</h3>
      <p>Sesión de <strong>${PREGUNTAS_REPASO} preguntas</strong>: primero tus errores pendientes y después ejercicios de refuerzo. En el repaso <strong>no pierdes corazones</strong>.</p>
      <p>Errores pendientes: <strong>${p.erroresPendientes.length}</strong> · Repasos espaciados que tocan hoy (1-3-7 días): <strong>${vencidos}</strong> · En esta sesión: ${deErrores} de tus errores y ${sesion.length - deErrores} de refuerzo.</p><p>Al resolver un error, vuelve a aparecer en 1, 3 y 7 días para comprobar que lo recuerdas.</p>
      <p>Completarlo acertando la mayoría da <strong>1 estrella una vez al día</strong> y, si estás a 0 corazones, <strong>siempre +1 corazón para desbloquear</strong>${heroeActivo(p)?.id === 'fractia' ? ' — con Fractia activa, <strong>+2 corazones</strong>' : ''}.</p>
      <p class="nota">Ejercicios del banco bruto no validado.</p></article>
      <div class="acciones"><button class="accion" type="button" data-empezar-repaso>${estado.repaso && !estado.resultadoRepaso ? `Continuar el repaso (pregunta ${estado.repaso.indice + 1})` : 'Empezar el repaso'}</button>
      <button type="button" data-nav="mapa">Volver al mapa</button></div>
    </section>`;
  }

  function vistaRepasoReto(): string {
    const p = activo();
    if (!p || !estado.repaso) return vistaRepaso();
    const ejercicio = estado.repaso.ejercicios[estado.repaso.indice]!;
    const ayudas = ayudasConHeroe(p, ejercicio).slice(0, (estado.repaso.ayudaCreditos ? 99 : estado.repaso.intentosPregunta) + (heroeActivo(p)?.id === 'nebula' ? 1 : 0));
    const resuelta = estado.repaso.feedbackOk === true || estado.repaso.mostrarSolucion;
    const feedbackFallo = !resuelta && estado.repaso.feedbackOk === false;
    const opciones = opcionesHtml(ejercicio, resuelta);
    return `<section class="repaso-vista" aria-labelledby="titulo-vista"${fondoRepaso()}>
      <p class="eyebrow">Repaso · ${ejercicio.codigoMat} · Pregunta ${estado.repaso.indice + 1} de ${estado.repaso.ejercicios.length}${p.erroresPendientes.includes(ejercicio.id) ? ' · error tuyo pendiente' : ' · refuerzo'}</p>
      <h2 id="titulo-vista" tabindex="-1">Repaso</h2>
      ${barraProgreso(Math.round((estado.repaso.indice / estado.repaso.ejercicios.length) * 100), `Progreso del repaso: pregunta ${estado.repaso.indice + 1} de ${estado.repaso.ejercicios.length}`)}
      <p>Aciertos: <strong>${estado.repaso.aciertos}</strong> · Intentos: <strong>${estado.repaso.intentosPregunta} de ${MAX_INTENTOS}</strong> · Sin pérdida de corazones</p>
      ${corazonesHtml(p)}
      <article class="tarjeta pregunta"><p class="pregunta-etiqueta">Pregunta</p><h3 class="enunciado">${esc(ejercicio.enunciado)}</h3><p class="escuchar-pregunta">${botonEscuchar(ejercicio.enunciado, 'Escuchar la pregunta')}</p>
      ${bloqueApoyo(ejercicio)}
      <form id="form-repaso">${opciones}
      ${resuelta ? '' : `<button class="accion" type="submit">${feedbackFallo ? 'Probar otra vez' : 'Comprobar respuesta'}</button>`}</form>
      ${bloqueApoyoSecundario(ejercicio, resuelta)}
      ${estado.repaso.feedback ? `<div class="${estado.repaso.feedbackOk ? 'resultado' : 'error'}" role="${estado.repaso.feedbackOk ? 'status' : 'alert'}">${estado.repaso.feedbackOk ? imagenResultado('acierto') : imagenResultado('fallo')}<p>${esc(estado.repaso.feedback)}</p></div>` : ''}
      ${feedbackFallo ? '<p><button type="button" data-pedir-pista>Pedir pista</button></p>' : ''}
      ${ayudas.length && (!resuelta || estado.repaso.mostrarSolucion) ? `<div class="ayudas"><h4 tabindex="-1">Ayudas${heroeActivo(p)?.id === 'nebula' ? ' (con pista extra de Nébula)' : ''}</h4><ol>${ayudas.map((a) => `<li>${esc(a)}</li>`).join('')}</ol></div>` : ''}
      ${estado.repaso.mostrarSolucion ? `<div class="resultado"><p>Respuesta correcta: <strong>${esc(ejercicio.respuesta)}</strong></p><p>${esc(explicacionBreveSolucion(ejercicio))}</p><p class="nota">${esc(NOTA_EXPLICACIONES)}</p></div>` : ''}
      ${resuelta ? `<p><button class="accion" type="button" data-siguiente-repaso>${estado.repaso.indice + 1 >= estado.repaso.ejercicios.length ? 'Ver resultado del repaso' : 'Siguiente ejercicio'}</button> <button type="button" data-nav="mapa">Volver al mapa</button></p>` : ''}
      </article>
      <p>${equipoRevelado(p) ? '<button type="button" data-nav="equipo">Equipo</button>' : ''}<button type="button" data-nav="repaso">Salir del repaso</button></p>
    </section>`;
  }

  function vistaRepasoResultado(): string {
    const p = activo();
    if (!p || !estado.resultadoRepaso) return vistaRepaso();
    const r = estado.resultadoRepaso;
    const recuperado = IMAGEN_CORAZON_RECUPERADO.src
      ? `<img class="resultado-imagen" src="${IMAGEN_CORAZON_RECUPERADO.src}" alt="Corazón recuperado" />`
      : `<div class="resultado-imagen resultado-pendiente" role="img" aria-label="Corazón recuperado. Imagen pendiente de entregar"><span aria-hidden="true">❤️</span><small>Imagen pendiente</small></div>`;
    return `<section class="repaso-vista" aria-labelledby="titulo-vista"${fondoRepaso()}><p class="eyebrow">Repaso · Resultado</p>
      <h2 id="titulo-vista" tabindex="-1">${r.completado ? '¡Repaso completado!' : 'Repaso sin completar'}</h2>${avisos()}
      ${r.completado ? recuperado : imagenResultado('fallo')}
      <p class="intro">Has acertado <strong>${r.aciertos} de ${r.total}</strong>. ${r.completado ? 'Mayoría superada.' : `Necesitas ${mayoria(r.total)} para completarlo y ganar la recompensa diaria.`}</p>
      ${r.corazonGanado ? `<p class="saldo">❤️ +${r.corazonesGanados} corazón(es)${heroeActivo(p)?.id === 'fractia' ? ' (Fractia)' : ''}</p>` : ''}
      ${r.estrellaGanada ? '<p class="saldo">⭐ +1 estrella</p>' : ''}
      ${r.recompensaYaDadaHoy ? '<p>La recompensa de hoy ya estaba dada; no se duplica.</p>' : ''}
      ${corazonesHtml(p)}
      <p>Errores pendientes: <strong>${p.erroresPendientes.length}</strong> · Saldos: <strong>⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</strong></p>
      <div class="acciones"><button class="accion" type="button" data-nav="mapa">Volver al mapa</button>
      ${equipoRevelado(p) ? '<button type="button" data-nav="equipo">Equipo</button>' : ''}<button type="button" data-nav="repaso">Otro repaso</button></div>
    </section>`;
  }


  function imagenHeroe(id: IdHeroe, nombre: string): string {
    const imagen = IMAGENES_HEROE[id];
    const heroe = heroePorId(id);
    if (imagen.src) return `<img class="heroe-imagen" src="${imagen.src}" alt="Ilustración de ${esc(nombre)}" />`;
    return `<div class="heroe-imagen heroe-pendiente" role="img" aria-label="Imagen de ${esc(nombre)} pendiente de entregar"><span aria-hidden="true">${heroe.icono}</span><small>Imagen pendiente</small></div>`;
  }

  function vistaEquipo(): string {
    const p = activo();
    if (!p) return vistaSelector();
    if (!equipoRevelado(p)) {
      return `<section aria-labelledby="titulo-vista"><p class="eyebrow">${esc(p.alias)} · Equipo</p>
      <h2 id="titulo-vista" tabindex="-1">Tu equipo de héroes</h2>${avisos()}
      ${vacioHtml('Aún sin héroes', 'Completa la primera zona (Centro de Poder Numérico) para reclutar tu primer héroe.', '<button class="accion" type="button" data-nav="mapa">Ir al mapa</button>')}
      </section>`;
    }
    const tarjetas = HEROES.map((heroe) => {
      const reclutado = p.heroes[heroe.id].reclutado;
      const esActivo = p.heroeActivo === heroe.id;
      const faltan = COSTE_HEROE_ESTRELLAS - p.economia.estrellasSaldo;
      return `<article class="heroe-tarjeta ${esActivo ? 'activo' : ''}">
        ${imagenHeroe(heroe.id, heroe.nombre)}
        <div class="heroe-cuerpo">
          <p class="estado">${esActivo ? '★ Héroe activo' : reclutado ? '✓ En tu equipo' : 'Sin reclutar'}</p>
          <h3>${heroe.icono} ${esc(heroe.nombre)}</h3>
          <p>${esc(heroe.zonaNombre)}</p>
          <p>${esc(heroe.habilidad)}</p>
          ${esActivo
            ? '<button type="button" disabled aria-label="Activo ahora, héroe activo">Activo ahora</button>'
            : reclutado
              ? `<button class="accion" type="button" data-activar-heroe="${heroe.id}">Activar a ${esc(heroe.nombre)}</button>`
              : `<p>Cuesta <strong>${COSTE_HEROE_ESTRELLAS} estrella</strong>.${faltan > 0 ? ` Te faltan ${faltan}.` : ''}</p>
                 <button class="accion" type="button" data-reclutar-heroe="${heroe.id}" ${faltan > 0 ? 'disabled' : ''}>Reclutar por ${COSTE_HEROE_ESTRELLAS} estrella</button>`}
        </div></article>`;
    }).join('');
    const fondo = FONDO_EQUIPO_ESCRITORIO.src
      ? ` style="--fondo-equipo:url(${FONDO_EQUIPO_ESCRITORIO.src});--fondo-equipo-movil:url(${FONDO_EQUIPO_MOVIL.src ?? FONDO_EQUIPO_ESCRITORIO.src})"` : '';
    return `<section class="equipo-vista" aria-labelledby="titulo-vista"${fondo}>
      <p class="eyebrow">${esc(p.alias)} · Equipo</p>
      <h2 id="titulo-vista" tabindex="-1">Tu equipo de héroes</h2>${avisos()}
      <p class="saldo">⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</p>
      ${corazonesHtml(p)}${heroeActivoHtml(p)}
      <p class="intro">Cada héroe cuesta 1 estrella. Solo actúa la habilidad del héroe activo; puedes cambiarlo cuando quieras fuera de un reto en curso.</p>
      ${HEROES.every((h) => !p.heroes[h.id].reclutado) ? vacioHtml('Aún sin héroes en tu equipo', p.economia.estrellasSaldo >= COSTE_HEROE_ESTRELLAS ? 'Ya puedes reclutar tu primer héroe por 1 estrella: elige uno de abajo.' : 'Completa temas para ganar tu primera estrella y reclutar un héroe.', p.economia.estrellasSaldo >= COSTE_HEROE_ESTRELLAS ? '<button class="accion" type="button" data-reclutar-heroe-cta="voltix">Reclutar a Voltix por 1 estrella</button>' : '<button class="accion" type="button" data-nav="mapa">Ir al mapa a ganar estrellas</button>') : ''}
      <div class="heroes">${tarjetas}</div>
      <div class="acciones"><button class="accion" type="button" data-nav="mapa">Volver al mapa</button>
      <button type="button" data-nav="progreso">Mi progreso</button></div>
    </section>`;
  }


  function imagenVillano(id: IdVillano, nombre: string): string {
    const imagen = IMAGENES_VILLANO[id];
    const villano = villanoPorId(id);
    if (imagen.src) return `<img class="villano-imagen" src="${imagen.src}" alt="Ilustración de ${esc(nombre)}" />`;
    return `<div class="villano-imagen villano-pendiente" role="img" aria-label="Imagen de ${esc(nombre)} pendiente de entregar"><span aria-hidden="true">${villano.icono}</span><small>Imagen pendiente</small></div>`;
  }

  function etiquetaVillano(p: PerfilAlumno, id: IdVillano): string {
    const ev = estadoVillano(p, id);
    return ev === 'ganado' ? '✓ Ganado' : ev === 'disponible' ? '⚔️ Disponible' : '🔒 Bloqueado';
  }

  function vistaVillanos(): string {
    const p = activo();
    if (!p) return vistaSelector();
    if (!villanosRevelados(p)) {
      return `<section aria-labelledby="titulo-vista"><p class="eyebrow">${esc(p.alias)} · Villanos</p>
      <h2 id="titulo-vista" tabindex="-1">Villanos de zona</h2>${avisos()}
      ${vacioHtml('Aún sin villanos', 'Completa una zona entera y aparecerá su villano para combatir.', '<button class="accion" type="button" data-nav="mapa">Ir al mapa</button>')}
      </section>`;
    }
    const tarjetas = VILLANOS.map((villano) => {
      const ev = estadoVillano(p, villano.id);
      const zona = zonaPorId(villano.zona);
      const progreso = progresoZona(p, zona);
      return `<article class="villano-tarjeta ${ev}">
        ${imagenVillano(villano.id, villano.nombre)}
        <div class="villano-cuerpo">
          <p class="estado">${etiquetaVillano(p, villano.id)}</p>
          <h3>${villano.icono} ${esc(villano.nombre)}</h3>
          <p>${esc(villano.zonaNombre)} · ${progreso.completados}/${progreso.total} temas</p>
          <p>${esc(villano.descripcion)}</p>
          <button class="accion" type="button" data-villano="${villano.id}">Ver a ${esc(villano.nombre)}</button>
        </div></article>`;
    }).join('');
    const fondo = FONDO_VILLANOS_ESCRITORIO.src
      ? ` style="--fondo-villanos:url(${FONDO_VILLANOS_ESCRITORIO.src});--fondo-villanos-movil:url(${FONDO_VILLANOS_MOVIL.src ?? FONDO_VILLANOS_ESCRITORIO.src})"` : '';
    return `<section class="villanos-vista" aria-labelledby="titulo-vista"${fondo}>
      <p class="eyebrow">${esc(p.alias)} · Villanos</p>
      <h2 id="titulo-vista" tabindex="-1">Villanos de zona</h2>${avisos()}
      <p class="saldo">⚔️ ${villanosGanados(p)} de 6 ganados · ⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</p>
      ${corazonesHtml(p)}${heroeActivoHtml(p)}
      <p class="intro">Cada villano se desbloquea al completar todos los temas de su zona. Combate de ${PREGUNTAS_COMBATE} preguntas: gana acertando la mayoría y consigue 1 estrella una sola vez.</p>
      <div class="villanos">${tarjetas}</div>
      <div class="acciones"><button class="accion" type="button" data-nav="mapa">Volver al mapa</button>
      <button type="button" data-nav="progreso">Mi progreso</button></div>
    </section>`;
  }

  function vistaVillano(): string {
    const p = activo();
    if (!p) return vistaSelector();
    const villano = villanoPorId(estado.villanoId);
    const ev = estadoVillano(p, villano.id);
    const zona = zonaPorId(villano.zona);
    const progreso = progresoZona(p, zona);
    const fondo = FONDO_VILLANOS_ESCRITORIO.src
      ? ` style="--fondo-villanos:url(${FONDO_VILLANOS_ESCRITORIO.src});--fondo-villanos-movil:url(${FONDO_VILLANOS_MOVIL.src ?? FONDO_VILLANOS_ESCRITORIO.src})"` : '';
    return `<section class="villanos-vista" aria-labelledby="titulo-vista"${fondo}>
      <p class="eyebrow">${esc(villano.zonaNombre)} · Villano</p>
      <h2 id="titulo-vista" tabindex="-1">${villano.icono} ${esc(villano.nombre)}</h2>${avisos()}
      ${imagenVillano(villano.id, villano.nombre)}
      <p class="intro">${esc(villano.descripcion)}</p>
      <p>Estado: <strong>${etiquetaVillano(p, villano.id)}</strong> · Temas de la zona: ${progreso.completados}/${progreso.total} · Combates jugados: ${p.villanos[villano.id].combates}</p>
      <article class="tarjeta"><h3>El combate</h3>
      <p>${PREGUNTAS_COMBATE} preguntas de ${esc(villano.zonaNombre)} · ${MAX_INTENTOS} intentos por pregunta · ayuda progresiva · cada fallo cuesta 1 corazón, igual que en el reto.</p>
      <p>Gana acertando la mayoría: al menos <strong>${mayoria(PREGUNTAS_COMBATE)} de ${PREGUNTAS_COMBATE}</strong>. ${ev === 'ganado' ? 'Ya lo ganaste: repetir da la misma energía y ninguna estrella nueva.' : 'Al ganar por primera vez consigues <strong>1 estrella</strong> y energía por acierto.'} Actúa la habilidad de tu héroe activo.</p></article>
      ${corazonesHtml(p)}${heroeActivoHtml(p)}
      ${ev === 'bloqueado' ? `<p class="error" role="alert">Bloqueado: completa los ${progreso.total} temas de ${esc(villano.zonaNombre)} para desbloquear a ${esc(villano.nombre)}.</p>` : ''}
      ${ev !== 'bloqueado' && p.corazones.actuales === 0 ? '<p class="resultado" role="status">Toca repasar para recuperar corazones: completar el repaso recupera 1 corazón. También llega 1 cada 30 minutos.</p>' : ''}
      <div class="acciones">
      ${ev === 'bloqueado'
        ? `<button class="accion" type="button" data-zona="${zona.id}">Ir a la zona</button>`
        : `<button class="accion" type="button" data-empezar-combate ${p.corazones.actuales === 0 ? 'disabled' : ''}>${estado.combate && estado.combate.villanoId === villano.id && !estado.resultadoCombate ? `Continuar combate (pregunta ${estado.combate.indice + 1})` : ev === 'ganado' ? 'Repetir combate' : 'Empezar el combate'}</button>`}
      ${ev !== 'bloqueado' && p.corazones.actuales === 0 ? '<button class="accion" type="button" data-nav="repaso">Ir al repaso</button>' : ''}
      <button type="button" data-nav="villanos">Volver a villanos</button>
      <button type="button" data-nav="mapa">Volver al mapa</button></div>
    </section>`;
  }

  function vistaCombate(): string {
    const p = activo();
    if (!p || !estado.combate) return vistaVillanos();
    const villano = villanoPorId(estado.combate.villanoId);
    const ejercicio = estado.combate.ejercicios[estado.combate.indice]!;
    const ayudas = ayudasConHeroe(p, ejercicio).slice(0, (estado.combate.ayudaCreditos ? 99 : estado.combate.intentosPregunta) + (heroeActivo(p)?.id === 'nebula' ? 1 : 0));
    const resuelta = estado.combate.feedbackOk === true || estado.combate.mostrarSolucion;
    const feedbackFallo = !resuelta && estado.combate.feedbackOk === false;
    const opciones = opcionesHtml(ejercicio, resuelta);
    const fondo = FONDO_VILLANOS_ESCRITORIO.src
      ? ` style="--fondo-villanos:url(${FONDO_VILLANOS_ESCRITORIO.src});--fondo-villanos-movil:url(${FONDO_VILLANOS_MOVIL.src ?? FONDO_VILLANOS_ESCRITORIO.src})"` : '';
    return `<section class="villanos-vista" aria-labelledby="titulo-vista"${fondo}>
      <p class="eyebrow">Combate · ${ejercicio.codigoMat} · Pregunta ${estado.combate.indice + 1} de ${estado.combate.ejercicios.length}</p>
      <h2 id="titulo-vista" tabindex="-1">Contra ${esc(villano.nombre)}</h2>
      ${barraProgreso(Math.round((estado.combate.indice / estado.combate.ejercicios.length) * 100), `Progreso del combate: pregunta ${estado.combate.indice + 1} de ${estado.combate.ejercicios.length}`)}
      ${heroeActivoHtml(p)}<p>Aciertos: <strong>${estado.combate.aciertos}</strong> · Necesitas ${mayoria(estado.combate.ejercicios.length)} para ganar · Intentos en esta pregunta: <strong>${estado.combate.intentosPregunta} de ${MAX_INTENTOS}</strong></p>${corazonesHtml(p)}
      <article class="tarjeta pregunta"><p class="pregunta-etiqueta">Pregunta</p><h3 class="enunciado">${esc(ejercicio.enunciado)}</h3><p class="escuchar-pregunta">${botonEscuchar(ejercicio.enunciado, 'Escuchar la pregunta')}</p>
      ${bloqueApoyo(ejercicio)}
      <form id="form-combate">${opciones}
      ${resuelta ? '' : `<button class="accion" type="submit">${feedbackFallo ? 'Probar otra vez' : 'Comprobar respuesta'}</button>`}</form>
      ${bloqueApoyoSecundario(ejercicio, resuelta)}
      ${estado.combate.feedback ? `<div class="${estado.combate.feedbackOk ? 'resultado' : 'error'}" role="${estado.combate.feedbackOk ? 'status' : 'alert'}">${estado.combate.feedbackOk ? imagenResultado('acierto') : imagenResultado('fallo')}<p>${esc(estado.combate.feedback)}</p></div>` : ''}
      ${feedbackFallo ? '<p><button type="button" data-pedir-pista>Pedir pista</button></p>' : ''}
      ${ayudas.length && (!resuelta || estado.combate.mostrarSolucion) ? `<div class="ayudas"><h4 tabindex="-1">Ayudas${heroeActivo(p)?.id === 'nebula' ? ' (con pista extra de Nébula)' : ''}</h4><ol>${ayudas.map((a) => `<li>${esc(a)}</li>`).join('')}</ol></div>` : ''}
      ${estado.combate.mostrarSolucion ? `<div class="resultado"><p>Respuesta correcta: <strong>${esc(ejercicio.respuesta)}</strong></p><p>${esc(explicacionBreveSolucion(ejercicio))}</p><p class="nota">${esc(NOTA_EXPLICACIONES)}</p></div>` : ''}
      ${resuelta ? `<p><button class="accion" type="button" data-siguiente-combate>${p.corazones.actuales === 0 ? 'Ir al repaso' : estado.combate.indice + 1 >= estado.combate.ejercicios.length ? 'Ver resultado del combate' : 'Siguiente ejercicio'}</button> <button type="button" data-nav="mapa">Volver al mapa</button></p>` : ''}
      </article>
      <p><button type="button" data-nav="villano">Salir del combate</button></p>
    </section>`;
  }

  function vistaCombateResultado(): string {
    const p = activo();
    if (!p || !estado.resultadoCombate || !estado.combate) return vistaVillanos();
    const villano = villanoPorId(estado.combate.villanoId);
    const r = estado.resultadoCombate;
    return `<section aria-labelledby="titulo-vista">
      <p class="eyebrow">Combate · Resultado</p>
      <h2 id="titulo-vista" tabindex="-1">${r.ganado ? `¡${esc(villano.nombre)} derrotado!` : `${esc(villano.nombre)} sigue en pie`}</h2>${avisos()}
      ${r.ganado ? imagenResultado('completado') : imagenResultado('fallo')}
      <p class="intro">Has acertado <strong>${r.aciertos} de ${r.total}</strong>. ${r.ganado ? `Mayoría superada: necesitabas ${mayoria(r.total)}.` : `Necesitas ${mayoria(r.total)} para ganar; refuerza la zona y vuelve a intentarlo.`}</p>
      ${r.estrellaNueva ? '<p class="saldo">⭐ +1 estrella</p>' : r.ganado ? '<p>La estrella de este villano ya la tenías; no se duplica.</p>' : ''}
      <p>⚡ +${r.creditosGanados} de energía${r.yaGanadoAntes ? ' (repetición, misma energía)' : ''}${r.bonusQuantor ? ' (Quantor +50 %)' : ''}</p>
      <p>Villanos ganados: <strong>${villanosGanados(p)} de 6</strong> · Saldos: <strong>⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</strong></p>
      ${corazonesHtml(p)}
      <div class="acciones"><button class="accion" type="button" data-nav="villanos">Volver a villanos</button>
      <button type="button" data-villano="${villano.id}">Repetir combate</button>
      <button type="button" data-nav="mapa">Volver al mapa</button></div>
    </section>`;
  }


  function fondoOmega(): string {
    return FONDO_OMEGA_ESCRITORIO.src && FONDO_OMEGA_MOVIL.src
      ? ` style="--fondo-omega:url(${FONDO_OMEGA_ESCRITORIO.src});--fondo-omega-movil:url(${FONDO_OMEGA_MOVIL.src})"` : '';
  }

  function imagenOmega(): string {
    if (IMAGEN_OMEGA.src) return `<img class="omega-imagen" src="${IMAGEN_OMEGA.src}" alt="Ilustración de Omega Prime" />`;
    return `<div class="omega-imagen omega-pendiente" role="img" aria-label="Imagen de Omega Prime pendiente de entregar"><span aria-hidden="true">${OMEGA.icono}</span><small>Imagen pendiente</small></div>`;
  }

  // A mitad del combate (desde la pregunta 15 de 30) Omega se muestra dañado.
  function imagenOmegaCombate(indice: number): string {
    const mitad = indice + 1 >= Math.ceil(PREGUNTAS_OMEGA / 2);
    const img = mitad ? IMAGEN_OMEGA_DANADO : IMAGEN_OMEGA;
    if (img.src) return `<img class="omega-imagen omega-combate-imagen" src="${img.src}" alt="${mitad ? 'Omega Prime dañado a mitad del combate' : 'Ilustración de Omega Prime'}" />`;
    return imagenOmega();
  }

  function imagenOmegaDerrotado(): string {
    if (IMAGEN_OMEGA_DERROTADO.src) return `<img class="omega-imagen" src="${IMAGEN_OMEGA_DERROTADO.src}" alt="Omega Prime derrotado" />`;
    return '';
  }

  function imagenInsigniaOmega(p: PerfilAlumno): string {
    if (IMAGEN_INSIGNIA_OMEGA.src) return `<img class="resultado-imagen" src="${IMAGEN_INSIGNIA_OMEGA.src}" alt="Insignia Omega${p.omega.insigniaOmega ? ' conseguida' : ''}" />`;
    return `<div class="resultado-imagen resultado-pendiente" role="img" aria-label="Insignia Omega${p.omega.insigniaOmega ? ' conseguida' : ' aún no conseguida'}. Imagen pendiente de entregar"><span aria-hidden="true">🏅</span><small>Imagen pendiente</small></div>`;
  }

  function etiquetaOmega(p: PerfilAlumno): string {
    const eo = estadoOmega(p);
    return eo === 'ganado' ? '✓ Ganado' : eo === 'disponible' ? '⚔️ Disponible' : '🔒 Bloqueado';
  }

  function vistaOmega(): string {
    const p = activo();
    if (!p) return vistaSelector();
    if (!omegaRevelado(p)) {
      const po = progresoOmega(p);
      return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Desafío final de la Academia</p>
      <h2 id="titulo-vista" tabindex="-1">Omega Prime</h2>${avisos()}
      ${vacioHtml('Omega Prime aún no se ha revelado', `Completa los 54 temas (${po.temasCompletados}/${po.temasTotal}) y gana los 6 villanos (${po.villanosGanados}/${po.villanosTotal}) para desbloquear el desafío final.`, '<button class="accion" type="button" data-nav="mapa">Ir al mapa</button>')}
      </section>`;
    }
    const eo = estadoOmega(p);
    const po = progresoOmega(p);
    return `<section class="omega-vista" aria-labelledby="titulo-vista"${fondoOmega()}>
      <p class="eyebrow">Desafío final de la Academia</p>
      <h2 id="titulo-vista" tabindex="-1">${OMEGA.icono} Omega Prime</h2>${avisos()}
      ${imagenOmega()}
      <p class="intro">${esc(OMEGA.descripcion)}</p>
      <p>Estado: <strong>${etiquetaOmega(p)}</strong> · Temas: ${po.temasCompletados}/${po.temasTotal} · Villanos ganados: ${po.villanosGanados}/${po.villanosTotal} · Combates jugados: ${p.omega.combates} · Mejor resultado: ${p.omega.mejorAciertos} de ${PREGUNTAS_OMEGA}</p>
      ${p.omega.insigniaOmega ? `<p class="saldo">🏅 Insignia Omega conseguida</p>${imagenInsigniaOmega(p)}` : ''}
      <article class="tarjeta"><h3>El combate final</h3>
      <p>${PREGUNTAS_OMEGA} preguntas, 5 de cada zona, del banco bruto no validado · ${MAX_INTENTOS} intentos por pregunta · ayuda progresiva · cada fallo cuesta 1 corazón, igual que con los villanos. Actúa la habilidad de tu héroe activo.</p>
      <p>Niveles con energía al cruzarlos: ${NIVELES_OMEGA.map((n) => `${n.nombre} (${n.aciertos}/30)`).join(' · ')}. La victoria e insignia son con <strong>30 de 30</strong>. ${eo === 'ganado' ? `Ya lo ganaste: repetir y volver a hacer 30 de 30 da <strong>${CREDITOS_REPETICION_OMEGA} de energía</strong>.` : `Al ganar por primera vez consigues <strong>${CREDITOS_PRIMERA_VICTORIA_OMEGA} de energía y la insignia Omega</strong>, una sola vez y sin mascota.`}</p></article>
      ${corazonesHtml(p)}${heroeActivoHtml(p)}
      ${eo === 'bloqueado' ? `<p class="error" role="alert">Bloqueado: completa los 54 temas (${po.temasCompletados}/${po.temasTotal}) y gana los 6 villanos (${po.villanosGanados}/${po.villanosTotal}) para desbloquear a Omega Prime.</p>` : ''}
      ${eo !== 'bloqueado' && p.corazones.actuales === 0 ? '<p class="resultado" role="status">Toca repasar para recuperar corazones: completar el repaso recupera 1 corazón. También llega 1 cada 30 minutos.</p>' : ''}
      <div class="acciones">
      ${eo === 'bloqueado'
        ? '<button class="accion" type="button" data-nav="mapa">Ir al mapa</button><button type="button" data-nav="villanos">Ir a villanos</button>'
        : `<button class="accion" type="button" data-empezar-omega ${p.corazones.actuales === 0 ? 'disabled' : ''}>${estado.omegaCombate && !estado.resultadoOmega ? `Continuar el combate final (pregunta ${estado.omegaCombate.indice + 1})` : eo === 'ganado' ? 'Repetir el combate final' : 'Empezar el combate final'}</button>`}
      ${eo !== 'bloqueado' && p.corazones.actuales === 0 ? '<button class="accion" type="button" data-nav="repaso">Ir al repaso</button>' : ''}
      <button type="button" data-nav="mapa">Volver al mapa</button>
      <button type="button" data-nav="progreso">Mi progreso</button></div>
    </section>`;
  }

  function vistaOmegaCombate(): string {
    const p = activo();
    if (!p || !estado.omegaCombate) return vistaOmega();
    const ejercicio = estado.omegaCombate.ejercicios[estado.omegaCombate.indice]!;
    const zona = ZONAS.find((z) => z.temas.some((t) => t.codigo === ejercicio.codigoMat));
    const ayudas = ayudasConHeroe(p, ejercicio).slice(0, (estado.omegaCombate.ayudaCreditos ? 99 : estado.omegaCombate.intentosPregunta) + (heroeActivo(p)?.id === 'nebula' ? 1 : 0));
    const resuelta = estado.omegaCombate.feedbackOk === true || estado.omegaCombate.mostrarSolucion;
    const feedbackFallo = !resuelta && estado.omegaCombate.feedbackOk === false;
    const opciones = opcionesHtml(ejercicio, resuelta);
    return `<section class="omega-vista" aria-labelledby="titulo-vista"${fondoOmega()}>
      <p class="eyebrow">Combate final · ${zona ? esc(zona.nombre) : ''} · ${ejercicio.codigoMat} · Pregunta ${estado.omegaCombate.indice + 1} de ${estado.omegaCombate.ejercicios.length}</p>
      <h2 id="titulo-vista" tabindex="-1">Contra Omega Prime</h2>
      ${imagenOmegaCombate(estado.omegaCombate.indice)}
      ${barraProgreso(Math.round((estado.omegaCombate.indice / estado.omegaCombate.ejercicios.length) * 100), `Progreso del combate final: pregunta ${estado.omegaCombate.indice + 1} de ${estado.omegaCombate.ejercicios.length}`)}
      ${heroeActivoHtml(p)}<p>Aciertos: <strong>${estado.omegaCombate.aciertos}</strong> · Nivel actual: ${nivelOmega(estado.omegaCombate.aciertos)} · Victoria con 30 de 30 · Intentos en esta pregunta: <strong>${estado.omegaCombate.intentosPregunta} de ${MAX_INTENTOS}</strong></p>${corazonesHtml(p)}
      <article class="tarjeta pregunta"><p class="pregunta-etiqueta">Pregunta</p><h3 class="enunciado">${esc(ejercicio.enunciado)}</h3><p class="escuchar-pregunta">${botonEscuchar(ejercicio.enunciado, 'Escuchar la pregunta')}</p>
      ${bloqueApoyo(ejercicio)}
      <form id="form-omega">${opciones}
      ${resuelta ? '' : `<button class="accion" type="submit">${feedbackFallo ? 'Probar otra vez' : 'Comprobar respuesta'}</button>`}</form>
      ${bloqueApoyoSecundario(ejercicio, resuelta)}
      ${estado.omegaCombate.feedback ? `<div class="${estado.omegaCombate.feedbackOk ? 'resultado' : 'error'}" role="${estado.omegaCombate.feedbackOk ? 'status' : 'alert'}">${estado.omegaCombate.feedbackOk ? imagenResultado('acierto') : imagenResultado('fallo')}<p>${esc(estado.omegaCombate.feedback)}</p></div>` : ''}
      ${feedbackFallo ? '<p><button type="button" data-pedir-pista>Pedir pista</button></p>' : ''}
      ${ayudas.length && (!resuelta || estado.omegaCombate.mostrarSolucion) ? `<div class="ayudas"><h4 tabindex="-1">Ayudas${heroeActivo(p)?.id === 'nebula' ? ' (con pista extra de Nébula)' : ''}</h4><ol>${ayudas.map((a) => `<li>${esc(a)}</li>`).join('')}</ol></div>` : ''}
      ${estado.omegaCombate.mostrarSolucion ? `<div class="resultado"><p>Respuesta correcta: <strong>${esc(ejercicio.respuesta)}</strong></p><p>${esc(explicacionBreveSolucion(ejercicio))}</p><p class="nota">${esc(NOTA_EXPLICACIONES)}</p></div>` : ''}
      ${resuelta ? `<p><button class="accion" type="button" data-siguiente-omega>${p.corazones.actuales === 0 ? 'Ir al repaso' : estado.omegaCombate.indice + 1 >= estado.omegaCombate.ejercicios.length ? 'Ver resultado del combate final' : 'Siguiente ejercicio'}</button> <button type="button" data-nav="mapa">Volver al mapa</button></p>` : ''}
      </article>
      <p><button type="button" data-nav="omega">Salir del combate final</button></p>
    </section>`;
  }

  function vistaOmegaResultado(): string {
    const p = activo();
    if (!p || !estado.resultadoOmega || !estado.omegaCombate) return vistaOmega();
    const r = estado.resultadoOmega;
    return `<section class="omega-vista" aria-labelledby="titulo-vista"${fondoOmega()}>
      <p class="eyebrow">Combate final · Resultado</p>
      <h2 id="titulo-vista" tabindex="-1">${r.ganado ? '¡Omega Prime derrotado!' : 'Omega Prime sigue en pie'}</h2>${avisos()}
      ${r.ganado ? `${imagenOmegaDerrotado()}${imagenInsigniaOmega(p)}` : imagenResultado('fallo')}
      <p class="intro">Has acertado <strong>${r.aciertos} de ${r.total}</strong>. ${r.ganado ? '30 de 30: desafío final superado.' : `Nivel ${esc(r.nivel)}: tu esfuerzo cuenta y suma energía al cruzar niveles. La victoria e insignia son con 30 de 30; refuerza tus errores en el repaso y vuelve a intentarlo.`}</p>
      ${r.insigniaNueva ? '<p class="saldo">🏅 Insignia Omega conseguida</p>' : r.ganado ? '<p>La insignia Omega ya la tenías; no se duplica.</p>' : ''}
      <p>⚡ +${r.creditosGanados} de energía${r.yaGanadoAntes && r.ganado ? ' (repetición 30 de 30)' : ''}</p>
      <p>Mejor resultado: <strong>${p.omega.mejorAciertos} de ${PREGUNTAS_OMEGA}</strong> · Combates: ${p.omega.combates} · Saldos: <strong>⭐ ${p.economia.estrellasSaldo} estrellas · ⚡ ${p.economia.creditosEnergia} de energía</strong></p>
      ${corazonesHtml(p)}
      <div class="acciones"><button class="accion" type="button" data-nav="omega">Volver a Omega Prime</button>
      <button type="button" data-nav="progreso">Mi progreso</button>
      <button type="button" data-nav="mapa">Volver al mapa</button></div>
    </section>`;
  }


  function vistaGlosario(): string {
    const resultados = buscarGlosario({ consulta: estado.glosarioConsulta, zonaId: estado.glosarioZona, codigoMat: estado.glosarioTema });
    const temasFiltro = estado.glosarioZona === 'todas' ? ZONAS.flatMap((z) => z.temas) : zonaPorId(estado.glosarioZona).temas;
    const grupos = ZONAS.map((zona) => {
      const deZona = resultados.filter((t) => t.zonaId === zona.id);
      if (deZona.length === 0) return '';
      const temas = zona.temas.map((tema) => {
        const deTema = deZona.filter((t) => t.codigoMat === tema.codigo);
        if (deTema.length === 0) return '';
        return `<article class="glosario-tema"><h4>${tema.codigo} · ${esc(tema.titulo)}</h4><p><button type="button" data-tema="${tema.codigo}">Ir al tema ${tema.codigo}</button> <button type="button" data-glosario-tema="${tema.codigo}">Solo palabras de ${tema.codigo}</button></p>
          <dl>${deTema.map((t) => `<div class="glosario-termino"><dt>${esc(t.termino)}</dt><dd>${esc(t.definicion)}</dd></div>`).join('')}</dl></article>`;
      }).join('');
      return `<section class="glosario-zona" aria-labelledby="glosario-${zona.id}"><h3 id="glosario-${zona.id}">${zona.icono} ${esc(zona.nombre)}</h3>${temas}</section>`;
    }).join('');
    return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Palabras clave de Mate 6.º</p>
      <h2 id="titulo-vista" tabindex="-1">Glosario</h2>${avisos()}
      <p class="intro"><strong>NO_VALIDADO:</strong> ${GLOSARIO.length} términos derivados de los 54 temas, pendientes de revisión docente. Busca por palabra o filtra por zona y tema.</p>
      <form id="form-glosario" class="glosario-controles" role="search">
        <label class="campo">Buscar en el glosario
          <input name="consulta" type="search" aria-label="Buscar en el glosario" value="${esc(estado.glosarioConsulta)}" autocomplete="off" placeholder="Busca una palabra de mates" aria-describedby="glosario-resultados" />
        </label>
        <label class="campo">Zona
          <select name="zona" aria-label="Zona">
            <option value="todas" ${estado.glosarioZona === 'todas' ? 'selected' : ''}>Todas las zonas</option>
            ${ZONAS.map((z) => `<option value="${z.id}" ${estado.glosarioZona === z.id ? 'selected' : ''}>${esc(z.nombre)}</option>`).join('')}
          </select>
        </label>
        <label class="campo">Tema
          <select name="tema" aria-label="Tema">
            <option value="todos" ${estado.glosarioTema === 'todos' ? 'selected' : ''}>Todos los temas</option>
            ${temasFiltro.map((t) => `<option value="${t.codigo}" ${estado.glosarioTema === t.codigo ? 'selected' : ''}>${t.codigo} · ${esc(t.titulo)}</option>`).join('')}
          </select>
        </label>
        <div class="acciones"><button type="button" data-glosario-limpiar>Limpiar filtros</button></div>
      </form>
      <p id="glosario-resultados" role="status">${resultados.length} de ${GLOSARIO.length} términos</p>
      ${resultados.length === 0 ? vacioHtml('Sin resultados', 'Ninguna palabra coincide con esa búsqueda. Prueba con otra palabra de mates o limpia los filtros.', '<button class="accion" type="button" data-glosario-limpiar>Limpiar filtros y ver todo</button>') : grupos}
      <div class="acciones"><button type="button" data-nav="mapa">Volver al mapa</button>
      <button type="button" data-nav="selector">Perfiles</button></div>
    </section>`;
  }

  function vistaRuta(): string {
    const filas: Array<[string, string, string]> = [
      ['S0', 'Gobierno y base técnica', 'Hecho'],
      ['S1', 'Perfiles, avatar y PIN', 'Hecho'],
      ['S2', 'Mapa y zonas', 'Hecho'],
      ['S3', 'Motor matemático', 'Hecho'],
      ['S4', 'Progreso y economía', 'Hecho'],
      ['S5', 'Corazones y repaso', 'Hecho'],
      ['S6', 'Héroes', 'Hecho'],
      ['S7', 'Villanos', 'Hecho'],
      ['S8', 'Omega Prime', 'Hecho'],
      ['S9', 'JSON, seguridad y accesibilidad', 'Hecho'],
      ['S10', 'Contenido y publicación', 'Esta entrega'],
    ];
    return `<section aria-labelledby="titulo-vista"><p class="eyebrow">Sprint 10 · Publicación</p>
      <h2 id="titulo-vista" tabindex="-1">Publicación y estado del contenido</h2>
      <p class="intro">Preparada para GitHub Pages público bajo <strong>/academia-superheroes-mate-6/</strong>. La visibilidad del repositorio y la activación de Pages las hace Juanjo en GitHub; esta pantalla no afirma que ya esté publicada.</p>
      <div class="rejilla">
        <article class="tarjeta"><p class="estado">NO_VALIDADO</p><h3>Banco sin validar</h3><p>Ejercicios y explicaciones sin validación docente. Práctica supervisada, no material oficial cerrado.</p></article>
        <article class="tarjeta"><p class="estado">Privacidad local</p><h3>Sin cuentas</h3><p>Perfiles, PIN y progreso solo en este dispositivo. Alias inventado, sin datos personales.</p></article>
        <article class="tarjeta"><p class="estado">Idioma</p><h3>Castellano activo</h3><p>Catalán desactivado hasta revisión humana; no se ofrece selector catalán en esta publicación.</p></article>
        <article class="tarjeta"><p class="estado">Imágenes</p><h3>Completas</h3><p>S1-S8 integradas, incluidos Omega Prime, insignia y fondos Omega.</p></article>
        <article class="tarjeta"><p class="estado">Responsable</p><h3>Juanjo</h3><p>Publicación firmada por Juanjo como responsable, sin revisión externa.</p></article>
        <article class="tarjeta"><p class="estado">Licencia</p><h3>MIT solo código</h3><p>Contenido, textos e imágenes no están bajo MIT hasta cerrar derechos.</p></article>
      </div>
      <h3>Ruta S0-S10</h3>
      <ol class="ruta">${filas.map(([c, n, e]) => `<li><strong>${c}</strong><span>${n}</span><em>${e}</em></li>`).join('')}</ol>
      ${creditosHtml()}${privacidadHtml()}
      <p>Accesorios y personalizaciones siguen en standby.</p></section>`;
  }

  function dialogoSensible(): string {
    if (!estado.sensible) return '';
    const { tipo, perfil, paso } = estado.sensible;
    const accion = tipo === 'borrar' ? 'Borrar' : 'Reiniciar el progreso de';
    return `<div class="fondo-dialogo"><div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo">
      <h2 id="dialogo-titulo">${accion} ${esc(perfil.alias)}</h2>
      ${paso === 1
        ? `<p>${tipo === 'borrar' ? 'Se borrarán alias, avatar y progreso de este dispositivo. No se puede deshacer.' : 'Se conservarán alias y avatar, pero el progreso volverá a cero. No se puede deshacer.'}</p>
           <div class="acciones"><button type="button" data-sensible-cancelar>Cancelar</button>
           <button class="peligro" type="button" data-sensible-paso2>Entiendo, continuar</button></div>`
        : `<p>Segunda confirmación: introduce el PIN de adulto para ${tipo === 'borrar' ? 'borrar' : 'reiniciar'}.</p>${avisos()}
           <form id="form-sensible"><label class="campo">PIN de adulto<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required /></label>
           <div class="acciones"><button type="button" data-sensible-cancelar>Cancelar</button>
           <button class="peligro" type="submit">${tipo === 'borrar' ? 'Borrar definitivamente' : 'Reiniciar definitivamente'}</button></div></form>`}
    </div></div>`;
  }

  function dialogoAbrirZona(): string {
    const p = activo();
    if (!p || !estado.abrirZonaId) return '';
    const zona = zonaPorId(estado.abrirZonaId);
    const restante = p.economia.estrellasSaldo - zona.costeEstrellas;
    return `<div class="fondo-dialogo"><div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo">
      <h2 id="dialogo-titulo">Abrir ${esc(zona.nombre)}</h2>
      <p>Cuesta <strong>${zona.costeEstrellas} estrellas</strong>. Tienes ${p.economia.estrellasSaldo} y te quedarán ${restante}. Las estrellas se gastan y no se devuelven.</p>
      <div class="acciones"><button type="button" data-abrir-cancelar>Cancelar</button>
      <button class="accion" type="button" data-abrir-confirmar>Abrir zona</button></div>
    </div></div>`;
  }

  function dialogoReclutarHeroe(): string {
    const p = activo();
    if (!p || !estado.reclutarHeroeId) return '';
    const heroe = heroePorId(estado.reclutarHeroeId);
    const restante = p.economia.estrellasSaldo - COSTE_HEROE_ESTRELLAS;
    return `<div class="fondo-dialogo"><div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo">
      <h2 id="dialogo-titulo">Reclutar a ${esc(heroe.nombre)}</h2>
      <p>Cuesta <strong>${COSTE_HEROE_ESTRELLAS} estrella</strong>. Tienes ${p.economia.estrellasSaldo} y te quedarán ${restante}. Las estrellas se gastan y no se devuelven.</p>
      <p>${esc(heroe.habilidad)} Solo actúa si es tu héroe activo.</p>
      <div class="acciones"><button type="button" data-reclutar-cancelar>Cancelar</button>
      <button class="accion" type="button" data-reclutar-confirmar>Reclutar héroe</button></div>
    </div></div>`;
  }


  function dialogoExportar(): string {
    const perfil = estado.perfiles.find((p) => p.id === estado.exportarPerfilId);
    if (!perfil) return '';
    return `<div class="fondo-dialogo"><div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo" aria-describedby="dialogo-descripcion">
      <h2 id="dialogo-titulo">Exportar a ${esc(perfil.alias)}</h2>
      <p id="dialogo-descripcion">Se descargará un JSON con un solo perfil y su progreso. No contiene PIN, hash ni clave de recuperación. Va en claro, sin cifrar: guárdalo como un dato personal.</p>${avisos()}
      <form id="form-exportar">
        <label class="campo">PIN de adulto para exportar
          <input name="pin" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4,8}" maxlength="8" required />
        </label>
        <div class="acciones"><button type="button" data-exportar-cancelar>Cancelar</button>
        <button class="accion" type="submit">Descargar JSON</button></div>
      </form></div></div>`;
  }

  function enSesion(): boolean {
    return ['reto','repaso-reto','combate','omega-combate'].includes(estado.vista);
  }
  function dialogoSalida(): string {
    if (!estado.salidaPendiente) return '';
    return `<div class="fondo-dialogo"><div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="titulo-salida">
      <h2 id="titulo-salida">¿Salir de la sesión?</h2>
      <p>Tu avance se guarda en esta pantalla y podrás <strong>reanudar donde lo dejaste</strong> al volver. Los corazones ya perdidos no vuelven.</p>
      <div class="acciones"><button class="accion" type="button" data-salida-seguir>Seguir aquí</button>
      <button type="button" data-salida-confirmar>Salir y reanudar luego</button></div></div></div>`;
  }
  function dialogoPinAlumno(): string {
    if (!estado.pinAlumnoPerfilId) return '';
    const p = estado.perfiles.find((x) => x.id === estado.pinAlumnoPerfilId);
    return `<div class="fondo-dialogo"><div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="titulo-pin-alumno">
      <h2 id="titulo-pin-alumno">PIN de ${esc(p?.alias ?? 'perfil')}</h2>${avisos()}
      <form id="form-pin-alumno" class="formulario-estrecho">
      <label class="campo">Tu PIN de 4 dígitos<input name="pin" inputmode="numeric" autocomplete="off" pattern="[0-9]{4}" maxlength="4" required type="password" /></label>
      <div class="acciones"><button class="accion" type="submit">Entrar</button>
      <button type="button" data-pin-alumno-cancelar>Cancelar</button></div></form></div></div>`;
  }
  function pintar(moverFoco = true): void {
    aplicarAjustes();
    const contenido =
      estado.vista === 'selector' ? vistaSelector()
      : estado.vista === 'editor' ? vistaEditor()
      : estado.vista === 'pin-inicial' ? formularioPin('Crea el PIN de adulto', 'Lo necesitarás para gestionar perfiles, borrar o reiniciar. No lo compartas con el alumnado.', 'form-pin-inicial', 'Crear PIN', true)
      : estado.vista === 'clave' ? vistaClave()
      : estado.vista === 'pin' ? formularioPin('Introduce el PIN de adulto', 'La sesión de adulto dura 10 minutos. Borrar, reiniciar y cambiar el PIN pedirán el PIN otra vez.', 'form-pin', 'Entrar')
      : estado.vista === 'recuperar' ? vistaRecuperar()
      : estado.vista === 'pin-nuevo' ? formularioPin('Crea un PIN nuevo', 'La clave anterior dejará de valer y se generará una clave de recuperación nueva.', 'form-pin-nuevo', 'Guardar PIN nuevo', true)
      : estado.vista === 'panel' ? vistaPanel()
      : estado.vista === 'mapa' ? vistaMapa()
      : estado.vista === 'zona' ? vistaZona()
      : estado.vista === 'tema' ? vistaTema()
      : estado.vista === 'reto' ? vistaReto()
      : estado.vista === 'resultado' ? vistaResultado()
      : estado.vista === 'progreso' ? vistaProgreso()
      : estado.vista === 'equipo' ? vistaEquipo()
      : estado.vista === 'repaso' ? vistaRepaso()
      : estado.vista === 'repaso-reto' ? vistaRepasoReto()
      : estado.vista === 'repaso-resultado' ? vistaRepasoResultado()
      : estado.vista === 'villanos' ? vistaVillanos()
      : estado.vista === 'villano' ? vistaVillano()
      : estado.vista === 'combate' ? vistaCombate()
      : estado.vista === 'combate-resultado' ? vistaCombateResultado()
      : estado.vista === 'omega' ? vistaOmega()
      : estado.vista === 'omega-combate' ? vistaOmegaCombate()
      : estado.vista === 'omega-resultado' ? vistaOmegaResultado()
      : estado.vista === 'glosario' ? vistaGlosario()
      : estado.vista === 'ajustes' ? vistaAjustes()
      : vistaRuta();
    const vistaAdulta = ['ruta', 'panel', 'pin', 'pin-inicial', 'clave', 'recuperar', 'pin-nuevo'].includes(estado.vista);
    const aviso = vistaAdulta
      ? '<p class="aviso-publicacion" role="note"><strong>NO_VALIDADO.</strong> Banco y explicaciones sin validación docente; práctica supervisada. Castellano activo; catalán desactivado hasta revisión humana.</p>'
      : '<p class="aviso-publicacion aviso-corto" role="note">Contenido en revisión. Úsalo con un adulto. <button type="button" data-nav="ruta">Más info</button></p>';
    if (estado.vista === 'clave') {
      raiz.innerHTML = `<main id="contenido" class="contenido contenido-clave" tabindex="-1">${contenido}</main>`;
      enlazar();
      if (moverFoco) raiz.querySelector<HTMLElement>('#titulo-vista')?.focus();
      return;
    }
    raiz.innerHTML = `${cabecera()}${aviso}<main id="contenido" class="contenido" tabindex="-1">${contenido}</main>
      <footer class="pie">Contenido en revisión · Datos solo en este dispositivo · Código MIT · Imágenes y contenido no licenciados</footer>${dialogoSensible()}${dialogoAbrirZona()}${dialogoReclutarHeroe()}${dialogoExportar()}${dialogoSalida()}${dialogoPinAlumno()}`;
    enlazar();
    if (estado.sensible || estado.abrirZonaId || estado.reclutarHeroeId || estado.exportarPerfilId || estado.salidaPendiente || estado.pinAlumnoPerfilId) {
      raiz.querySelector<HTMLElement>('.dialogo button, .dialogo input')?.focus();
    } else if (estado.importacionPrevia && moverFoco) {
      raiz.querySelector<HTMLElement>('#titulo-importacion')?.focus();
    } else if (moverFoco) {
      raiz.querySelector<HTMLElement>('#titulo-vista')?.focus();
    }
  }

  let navegandoAtras = false;
  // UX-15: al cerrar un diálogo, el foco vuelve al control que lo abrió.
  let aperturaDialogo: string | null = null;
  function cerrarDialogo(): void {
    estado.sensible = null; estado.abrirZonaId = null; estado.reclutarHeroeId = null;
    estado.exportarPerfilId = null; estado.salidaPendiente = null; estado.pinAlumnoPerfilId = null;
    estado.error = '';
    pintar(false);
    const destino = aperturaDialogo ? raiz.querySelector<HTMLElement>(aperturaDialogo) : null;
    aperturaDialogo = null;
    (destino ?? raiz.querySelector<HTMLElement>('#titulo-vista'))?.focus();
  }
  function ir(vista: Vista, mensaje = '', error = ''): void {
    if (!navegandoAtras && vista !== estado.vista) {
      estado.historialVistas.push(estado.vista);
      try { history.pushState({ vista }, '', location.href); } catch { /* sin historial */ }
    }
    estado.vista = vista;
    estado.mensaje = mensaje;
    estado.error = error;
    pintar();
  }
  function pedirPin(destino: Vista): void {
    if (!estado.config) {
      // UX-B: el PIN se crea la primera vez que se entra en adulto.
      estado.destinoTrasPin = destino;
      estado.destinoTrasClave = destino;
      ir('pin-inicial');
      return;
    }
    if (sesionValida() && destino !== 'editor') {
      ir(destino);
      return;
    }
    estado.destinoTrasPin = destino;
    ir('pin');
  }
  function abrirEditor(perfil?: PerfilAlumno): void {
    estado.editandoId = perfil?.id ?? null;
    estado.borradorAlias = perfil?.alias ?? '';
    estado.borradorAvatar = perfil ? structuredClone(perfil.avatar) : { ...avatarDefecto };
    ir('editor');
  }

  async function comprobarPin(pin: string): Promise<boolean> {
    if (!estado.config) return false;
    const bloqueo = estadoBloqueo(estado.config);
    if (bloqueo.bloqueado) {
      estado.error = `Ese PIN no coincide. Espera ${bloqueo.segundos} segundos antes de probar otra vez.`;
      return false;
    }
    const ok = pinVerificableAdulto(pin) && (await comprobarVerificador(pin, estado.config.pin));
    estado.config = ok ? registrarAcierto(estado.config) : registrarFallo(estado.config);
    await guardarConfigAdulto(estado.config);
    if (!ok) {
      const nuevoBloqueo = estadoBloqueo(estado.config);
      estado.error = nuevoBloqueo.bloqueado
        ? `Ese PIN no coincide. Bloqueado ${nuevoBloqueo.segundos} segundos por seguridad.`
        : `Ese PIN no coincide. Te quedan ${Math.max(0, MAX_INTENTOS_PIN - estado.config.intentosFallidos)} intentos.`;
    }
    return ok;
  }

  function entrarPerfil(perfil: PerfilAlumno): void {
    estado.activoId = perfil.id;
    // P1: ajustes por perfil (con respaldo en los del dispositivo).
    estado.ajustes = {
      ...estado.ajustes,
      movimientoReducido: perfil.preferencias.movimientoReducido,
      contrasteAlto: perfil.preferencias.contrasteAlto,
      textoGrande: perfil.preferencias.textoGrande,
      sonido: perfil.preferencias.sonido,
      lecturaVoz: perfil.preferencias.lecturaVoz ?? estado.ajustes.lecturaVoz,
      modoSimple: perfil.preferencias.modoSimple ?? estado.ajustes.modoSimple,
    };
    ir('mapa');
  }
  function enlazar(): void {
    raiz.onkeydown = (e) => {
      const dialogo = raiz.querySelector<HTMLElement>('.dialogo');
      if (!dialogo) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        cerrarDialogo();
        return;
      }
      if (e.key !== 'Tab') return;
      const enfocables = [...dialogo.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
        .filter((el) => !el.hasAttribute('hidden'));
      if (enfocables.length === 0) return;
      const primero = enfocables[0]!;
      const ultimo = enfocables[enfocables.length - 1]!;
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    };
    raiz.querySelector<HTMLButtonElement>('[data-salida-seguir]')?.addEventListener('click', () => cerrarDialogo());
    raiz.querySelector<HTMLButtonElement>('[data-salida-confirmar]')?.addEventListener('click', () => {
      const destino = estado.salidaPendiente ?? 'mapa';
      estado.salidaPendiente = null;
      if (destino === 'panel') pedirPin('panel'); else ir(destino, 'Sesión guardada: vuelve para reanudar donde lo dejaste.');
    });
    raiz.querySelector<HTMLButtonElement>('[data-ayuda-creditos]')?.addEventListener('click', async () => {
      const perfil = activo(); if (!perfil) return;
      const gasto = gastarCreditosAyuda(perfil);
      if (!gasto.ok) { estado.error = gasto.mensaje; pintar(false); return; }
      const guardado = await guardarPerfil(gasto.perfil);
      if (!guardado.ok) { estado.error = guardado.mensaje; pintar(false); return; }
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? gasto.perfil : x));
      if (estado.sesion) estado.sesion.ayudaCreditos = true;
      if (estado.repaso) estado.repaso.ayudaCreditos = true;
      if (estado.combate) estado.combate.ayudaCreditos = true;
      if (estado.omegaCombate) estado.omegaCombate.ayudaCreditos = true;
      estado.mensaje = gasto.mensaje; estado.error = '';
      pintar(false);
    });
    raiz.querySelector<HTMLButtonElement>('[data-pin-alumno-cancelar]')?.addEventListener('click', () => cerrarDialogo());
    const formPinAlumno = raiz.querySelector<HTMLFormElement>('#form-pin-alumno');
    formPinAlumno?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const perfil = estado.perfiles.find((x) => x.id === estado.pinAlumnoPerfilId);
      const pin = String(new FormData(formPinAlumno).get('pin') ?? '');
      if (!perfil?.pinAlumno || !(await comprobarVerificador(pin, perfil.pinAlumno))) {
        estado.error = 'PIN de perfil incorrecto.'; pintar(false); return;
      }
      estado.pinAlumnoPerfilId = null; estado.error = '';
      entrarPerfil(perfil);
    });
    raiz.querySelector<HTMLButtonElement>('[data-pedir-pista]')?.addEventListener('click', () => {
      raiz.querySelector<HTMLElement>('.ayudas h4')?.focus();
      raiz.querySelector<HTMLElement>('.ayudas')?.scrollIntoView({ block: 'nearest' });
    });
    raiz.querySelectorAll<HTMLButtonElement>('[data-nav]').forEach((b) =>
      b.addEventListener('click', () => {
        const destino = b.dataset.nav as Vista;
        if (destino === 'equipo' && enSesion()) {
          estado.error = 'No puedes cambiar el héroe activo durante un reto en curso. Sal del reto primero.';
          pintar(false);
          return;
        }
        if (enSesion() && destino !== estado.vista) {
          estado.salidaPendiente = destino;
          aperturaDialogo = `[data-nav="${destino}"]`;
          pintar(false);
          return;
        }
        if (destino === 'equipo' && (estado.vista === 'reto' || estado.vista === 'repaso-reto' || estado.vista === 'combate' || estado.vista === 'omega-combate')) {
          estado.error = 'No puedes cambiar el héroe activo durante un reto en curso. Sal del reto primero.';
          pintar(false);
          return;
        }
        if (destino === 'panel') pedirPin('panel');
        else ir(destino);
      }),
    );
    raiz.querySelectorAll<HTMLButtonElement>('[data-entrar]').forEach((b) =>
      b.addEventListener('click', () => {
        const perfil = estado.perfiles.find((x) => x.id === b.dataset.entrar);
        if (!perfil) return;
        if (perfil.pinAlumno) { estado.pinAlumnoPerfilId = perfil.id; estado.error=''; aperturaDialogo = `[data-entrar="${perfil.id}"]`; pintar(false); return; }
        entrarPerfil(perfil);
      }),
    );
    raiz.querySelectorAll<HTMLButtonElement>('[data-zona]').forEach((b) =>
      b.addEventListener('click', () => {
        estado.zonaId = (b.dataset.zona as IdZona) ?? 'zona-1';
        ir('zona');
      }),
    );
    raiz.querySelectorAll<HTMLButtonElement>('[data-tema]').forEach((b) =>
      b.addEventListener('click', () => {
        estado.temaCodigo = b.dataset.tema ?? null;
        const zonaTema = ZONAS.find((z) => z.temas.some((t) => t.codigo === estado.temaCodigo));
        if (zonaTema) estado.zonaId = zonaTema.id;
        ir('tema');
      }),
    );

    raiz.querySelectorAll<HTMLButtonElement>('[data-glosario-tema]').forEach((b) =>
      b.addEventListener('click', () => {
        const codigo = b.dataset.glosarioTema ?? 'todos';
        const zona = ZONAS.find((z) => z.temas.some((t) => t.codigo === codigo));
        estado.glosarioConsulta = '';
        estado.glosarioZona = zona?.id ?? 'todas';
        estado.glosarioTema = codigo;
        ir('glosario');
      }),
    );
    const formGlosario = raiz.querySelector<HTMLFormElement>('#form-glosario');
    if (formGlosario) {
      formGlosario.addEventListener('submit', (e) => e.preventDefault());
      const entrada = formGlosario.querySelector<HTMLInputElement>('input[name="consulta"]')!;
      entrada.addEventListener('input', () => {
        estado.glosarioConsulta = entrada.value;
        const cursor = entrada.selectionStart;
        pintar(false);
        const nueva = raiz.querySelector<HTMLInputElement>('#form-glosario input[name="consulta"]');
        nueva?.focus();
        if (nueva && cursor !== null) nueva.setSelectionRange(cursor, cursor);
      });
      const selZona = formGlosario.querySelector<HTMLSelectElement>('select[name="zona"]')!;
      selZona.addEventListener('change', () => {
        estado.glosarioZona = selZona.value as IdZona | 'todas';
        estado.glosarioTema = 'todos';
        pintar(false);
        raiz.querySelector<HTMLSelectElement>('#form-glosario select[name="zona"]')?.focus();
      });
      const selTema = formGlosario.querySelector<HTMLSelectElement>('select[name="tema"]')!;
      selTema.addEventListener('change', () => {
        estado.glosarioTema = selTema.value;
        pintar(false);
        raiz.querySelector<HTMLSelectElement>('#form-glosario select[name="tema"]')?.focus();
      });
      formGlosario.querySelector<HTMLButtonElement>('[data-glosario-limpiar]')?.addEventListener('click', () => {
        estado.glosarioConsulta = '';
        estado.glosarioZona = 'todas';
        estado.glosarioTema = 'todos';
        pintar(false);
        raiz.querySelector<HTMLInputElement>('#form-glosario input[name="consulta"]')?.focus();
      });
    }
    raiz.querySelector<HTMLButtonElement>('[data-empezar-reto]')?.addEventListener('click', async () => {
      if (!estado.temaCodigo) return;
      const perfil = activo();
      if (perfil) {
        const recuperacion = aplicarRecuperacion(perfil);
        if (recuperacion.recuperados > 0) {
          await guardarPerfil(recuperacion.perfil);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? recuperacion.perfil : x));
        }
        if (recuperacion.perfil.corazones.actuales === 0) {
          return ir('tema', '', 'Toca repasar para recuperar corazones antes de empezar retos nuevos.');
        }
      }
      if (!estado.sesion || estado.sesion.codigoMat !== estado.temaCodigo || estado.resultado) {
        estado.sesion = { codigoMat: estado.temaCodigo, indice: 0, intentosPregunta: 0, intentosTotal: 0, aciertos: 0, aciertosPrimerIntento: 0, ayudaCreditos: false, feedback: '', feedbackOk: null, mostrarSolucion: false };
        estado.resultado = null;
      }
      ir('reto', estado.sesion.indice > 0 ? `Reto reanudado en la pregunta ${estado.sesion.indice + 1}.` : '');
    });
    const formReto = raiz.querySelector<HTMLFormElement>('#form-reto');
    formReto?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.sesion) return;
      const ejercicios = ejerciciosDeTema(estado.sesion.codigoMat);
      const ejercicio = ejercicios[estado.sesion.indice]!;
      const respuesta = String(new FormData(formReto).get('respuesta') ?? '');
      if (!respuesta.trim()) {
        estado.sesion.feedback = 'Escribe o elige una respuesta antes de comprobar.';
        estado.sesion.feedbackOk = false;
        pintar(false);
        return;
      }
      estado.sesion.intentosPregunta += 1;
      estado.sesion.intentosTotal += 1;
      const perfil = activo();
      if (esCorrecta(ejercicio, respuesta)) {
        estado.sesion.aciertos += 1;
        if (estado.sesion.intentosPregunta === 1) estado.sesion.aciertosPrimerIntento += 1;
        estado.sesion.feedbackOk = true;
        estado.sesion.feedback = '¡Correcto! Buen trabajo.';
        if (perfil && perfil.erroresPendientes.includes(ejercicio.id)) {
          const actualizado = resolverError(perfil, ejercicio.id);
          await guardarPerfil(actualizado);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? actualizado : x));
        }
      } else {
        // S5: cada fallo cuesta 1 corazón y deja el ejercicio para repaso.
        let quedan = perfil?.corazones.actuales ?? 0;
        let perdidaEvitada = false;
        if (perfil) {
          const resultadoPerdida = perderCorazonConResultado(perfil, ejercicio.id);
          const actualizado = resultadoPerdida.perfil;
          perdidaEvitada = resultadoPerdida.perdidaEvitada;
          quedan = actualizado.corazones.actuales;
          await guardarPerfil(actualizado);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? actualizado : x));
        }
        estado.sesion.feedbackOk = false;
        if (perdidaEvitada) {
          if (estado.sesion.intentosPregunta >= MAX_INTENTOS) estado.sesion.mostrarSolucion = true;
          estado.sesion.feedback = `Casi. Geometrix evitó que perdieras un corazón hoy. Te quedan ${quedan} corazones y ${Math.max(0, MAX_INTENTOS - estado.sesion.intentosPregunta)} intentos.`;
        } else if (quedan === 0) {
          estado.sesion.mostrarSolucion = true;
          estado.sesion.feedback = 'Casi. Toca repasar: completar el repaso te devuelve 1 corazón.';
        } else if (estado.sesion.intentosPregunta >= MAX_INTENTOS) {
          estado.sesion.mostrarSolucion = true;
          estado.sesion.feedback = `Se acabaron los intentos de esta pregunta. −1 corazón; te quedan ${quedan}. Mira la respuesta correcta y sigue.`;
        } else {
          estado.sesion.feedback = `Casi. −1 corazón; te quedan ${quedan}. Te quedan ${MAX_INTENTOS - estado.sesion.intentosPregunta} intentos; mira la pista y prueba otra vez.`;
        }
      }
      pintar(false);
      raiz.querySelector<HTMLElement>('[data-siguiente], #form-reto button')?.focus();
    });
    raiz.querySelector<HTMLButtonElement>('[data-siguiente]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil || !estado.sesion) return;
      if (perfil.corazones.actuales === 0) {
        estado.sesion = null;
        return ir('repaso', 'El repaso te ayuda a recuperar corazones: complétalo para recuperar 1 corazón.');
      }
      const ejercicios = ejerciciosDeTema(estado.sesion.codigoMat);
      if (estado.sesion.indice + 1 < ejercicios.length) {
        estado.sesion.indice += 1;
        estado.sesion.intentosPregunta = 0;
        estado.sesion.feedback = '';
        estado.sesion.feedbackOk = null;
        estado.sesion.mostrarSolucion = false;
        estado.sesion.ayudaCreditos = false;
        ir('reto');
        return;
      }
      const cierre = cerrarSesion(perfil, estado.sesion.codigoMat, ejercicios.length, estado.sesion.aciertos, estado.sesion.intentosTotal, new Date(), estado.sesion.aciertosPrimerIntento);
      const guardado = await guardarPerfil(cierre.perfil);
      if (!guardado.ok) return ir('reto', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? cierre.perfil : x));
      estado.resultado = cierre.resultado;
      ir('resultado');
    });
    raiz.querySelector<HTMLButtonElement>('[data-empezar-repaso]')?.addEventListener('click', () => {
      const perfil = activo();
      if (!perfil) return;
      if (!estado.repaso || estado.resultadoRepaso) {
        estado.repaso = {
          ejercicios: seleccionarRepaso(perfil), indice: 0, intentosPregunta: 0,
          aciertos: 0, ayudaCreditos: false, resueltos: [], feedback: '', feedbackOk: null, mostrarSolucion: false,
        };
        estado.resultadoRepaso = null;
      }
      ir('repaso-reto', estado.repaso.indice > 0 ? `Repaso reanudado en la pregunta ${estado.repaso.indice + 1}.` : '');
    });
    const formRepaso = raiz.querySelector<HTMLFormElement>('#form-repaso');
    formRepaso?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!estado.repaso) return;
      const ejercicio = estado.repaso.ejercicios[estado.repaso.indice]!;
      const respuesta = String(new FormData(formRepaso).get('respuesta') ?? '');
      if (!respuesta.trim()) {
        estado.repaso.feedback = 'Escribe o elige una respuesta antes de comprobar.';
        estado.repaso.feedbackOk = false;
        pintar(false);
        return;
      }
      estado.repaso.intentosPregunta += 1;
      if (esCorrecta(ejercicio, respuesta)) {
        estado.repaso.aciertos += 1;
        if (!estado.repaso.resueltos.includes(ejercicio.id)) estado.repaso.resueltos.push(ejercicio.id);
        estado.repaso.feedbackOk = true;
        estado.repaso.feedback = '¡Correcto! Error superado.';
      } else if (estado.repaso.intentosPregunta >= MAX_INTENTOS) {
        estado.repaso.feedbackOk = false;
        estado.repaso.mostrarSolucion = true;
        estado.repaso.feedback = 'Se acabaron los intentos. Mira la respuesta correcta; seguirá pendiente si era un error tuyo.';
      } else {
        estado.repaso.feedbackOk = false;
        estado.repaso.feedback = `Casi. En repaso no pierdes corazones. Te quedan ${MAX_INTENTOS - estado.repaso.intentosPregunta} intentos; mira la pista y prueba otra vez.`;
      }
      pintar(false);
      raiz.querySelector<HTMLElement>('[data-siguiente-repaso], #form-repaso button')?.focus();
    });
    raiz.querySelector<HTMLButtonElement>('[data-siguiente-repaso]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil || !estado.repaso) return;
      if (estado.repaso.indice + 1 < estado.repaso.ejercicios.length) {
        estado.repaso.indice += 1;
        estado.repaso.intentosPregunta = 0;
        estado.repaso.feedback = '';
        estado.repaso.feedbackOk = null;
        estado.repaso.mostrarSolucion = false;
        estado.repaso.ayudaCreditos = false;
        ir('repaso-reto');
        return;
      }
      const cierre = cerrarRepaso(perfil, estado.repaso.ejercicios.length, estado.repaso.aciertos, estado.repaso.resueltos);
      const guardado = await guardarPerfil(cierre.perfil);
      if (!guardado.ok) return ir('repaso-reto', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? cierre.perfil : x));
      estado.resultadoRepaso = cierre.resultado;
      ir('repaso-resultado');
    });

    raiz.querySelectorAll<HTMLButtonElement>('[data-villano]').forEach((b) =>
      b.addEventListener('click', () => {
        estado.villanoId = (b.dataset.villano as IdVillano) ?? 'caos-numerico';
        estado.zonaId = villanoPorId(estado.villanoId).zona;
        ir('villano');
      }),
    );
    raiz.querySelector<HTMLButtonElement>('[data-empezar-combate]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil) return;
      const recuperacion = aplicarRecuperacion(perfil);
      if (recuperacion.recuperados > 0) {
        await guardarPerfil(recuperacion.perfil);
        estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? recuperacion.perfil : x));
      }
      const actual = activo()!;
      if (estadoVillano(actual, estado.villanoId) === 'bloqueado') {
        return ir('villano', '', 'Ese villano sigue bloqueado: completa todos los temas de su zona.');
      }
      if (actual.corazones.actuales === 0) {
        return ir('villano', '', 'Toca repasar para recuperar corazones antes de combatir.');
      }
      if (!estado.combate || estado.combate.villanoId !== estado.villanoId || estado.resultadoCombate) estado.combate = {
        villanoId: estado.villanoId,
        ejercicios: seleccionarCombate(actual, estado.villanoId),
        indice: 0, intentosPregunta: 0, intentosTotal: 0, aciertos: 0, ayudaCreditos: false,
        feedback: '', feedbackOk: null, mostrarSolucion: false,
      };
      estado.resultadoCombate = null;
      ir('combate');
    });
    const formCombate = raiz.querySelector<HTMLFormElement>('#form-combate');
    formCombate?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.combate) return;
      const ejercicio = estado.combate.ejercicios[estado.combate.indice]!;
      const respuesta = String(new FormData(formCombate).get('respuesta') ?? '');
      if (!respuesta.trim()) {
        estado.combate.feedback = 'Escribe o elige una respuesta antes de comprobar.';
        estado.combate.feedbackOk = false;
        pintar(false);
        return;
      }
      estado.combate.intentosPregunta += 1;
      estado.combate.intentosTotal += 1;
      const perfil = activo();
      if (esCorrecta(ejercicio, respuesta)) {
        estado.combate.aciertos += 1;
        estado.combate.feedbackOk = true;
        estado.combate.feedback = '¡Correcto! Buen golpe al villano.';
        if (perfil && perfil.erroresPendientes.includes(ejercicio.id)) {
          const actualizado = resolverError(perfil, ejercicio.id);
          await guardarPerfil(actualizado);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? actualizado : x));
        }
      } else {
        let quedan = perfil?.corazones.actuales ?? 0;
        let perdidaEvitada = false;
        if (perfil) {
          const resultadoPerdida = perderCorazonConResultado(perfil, ejercicio.id);
          perdidaEvitada = resultadoPerdida.perdidaEvitada;
          quedan = resultadoPerdida.perfil.corazones.actuales;
          await guardarPerfil(resultadoPerdida.perfil);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? resultadoPerdida.perfil : x));
        }
        estado.combate.feedbackOk = false;
        if (perdidaEvitada) {
          if (estado.combate.intentosPregunta >= MAX_INTENTOS) estado.combate.mostrarSolucion = true;
          estado.combate.feedback = `Casi. Geometrix evitó que perdieras un corazón hoy. Te quedan ${quedan} corazones y ${Math.max(0, MAX_INTENTOS - estado.combate.intentosPregunta)} intentos.`;
        } else if (quedan === 0) {
          estado.combate.mostrarSolucion = true;
          estado.combate.feedback = 'Casi. Toca repasar: completar el repaso te devuelve 1 corazón.';
        } else if (estado.combate.intentosPregunta >= MAX_INTENTOS) {
          estado.combate.mostrarSolucion = true;
          estado.combate.feedback = `Se acabaron los intentos de esta pregunta. −1 corazón; te quedan ${quedan}. Mira la respuesta correcta y sigue.`;
        } else {
          estado.combate.feedback = `Casi. −1 corazón; te quedan ${quedan}. Te quedan ${MAX_INTENTOS - estado.combate.intentosPregunta} intentos; mira la pista y prueba otra vez.`;
        }
      }
      pintar(false);
      raiz.querySelector<HTMLElement>('[data-siguiente-combate], #form-combate button')?.focus();
    });
    raiz.querySelector<HTMLButtonElement>('[data-siguiente-combate]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil || !estado.combate) return;
      if (perfil.corazones.actuales === 0) {
        estado.combate = null;
        return ir('repaso', 'El repaso te ayuda a recuperar corazones: complétalo para recuperar 1 corazón.');
      }
      if (estado.combate.indice + 1 < estado.combate.ejercicios.length) {
        estado.combate.indice += 1;
        estado.combate.intentosPregunta = 0;
        estado.combate.feedback = '';
        estado.combate.feedbackOk = null;
        estado.combate.mostrarSolucion = false;
        estado.combate.ayudaCreditos = false;
        ir('combate');
        return;
      }
      const cierre = cerrarCombate(perfil, estado.combate.villanoId, estado.combate.ejercicios.length, estado.combate.aciertos, estado.combate.intentosTotal);
      const guardado = await guardarPerfil(cierre.perfil);
      if (!guardado.ok) return ir('combate', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? cierre.perfil : x));
      estado.resultadoCombate = cierre.resultado;
      ir('combate-resultado');
    });

    raiz.querySelector<HTMLButtonElement>('[data-empezar-omega]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil) return;
      const recuperacion = aplicarRecuperacion(perfil);
      if (recuperacion.recuperados > 0) {
        await guardarPerfil(recuperacion.perfil);
        estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? recuperacion.perfil : x));
      }
      const actual = activo()!;
      if (estadoOmega(actual) === 'bloqueado') {
        return ir('omega', '', 'Omega Prime sigue bloqueado: completa los 54 temas y gana los 6 villanos.');
      }
      if (actual.corazones.actuales === 0) {
        return ir('omega', '', 'Toca repasar para recuperar corazones antes de combatir.');
      }
      if (!estado.omegaCombate || estado.resultadoOmega) estado.omegaCombate = {
        ejercicios: seleccionarOmega(actual),
        indice: 0, intentosPregunta: 0, intentosTotal: 0, aciertos: 0, ayudaCreditos: false,
        feedback: '', feedbackOk: null, mostrarSolucion: false,
      };
      estado.resultadoOmega = null;
      ir('omega-combate');
    });
    const formOmega = raiz.querySelector<HTMLFormElement>('#form-omega');
    formOmega?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.omegaCombate) return;
      const ejercicio = estado.omegaCombate.ejercicios[estado.omegaCombate.indice]!;
      const respuesta = String(new FormData(formOmega).get('respuesta') ?? '');
      if (!respuesta.trim()) {
        estado.omegaCombate.feedback = 'Escribe o elige una respuesta antes de comprobar.';
        estado.omegaCombate.feedbackOk = false;
        pintar(false);
        return;
      }
      estado.omegaCombate.intentosPregunta += 1;
      estado.omegaCombate.intentosTotal += 1;
      const perfil = activo();
      if (esCorrecta(ejercicio, respuesta)) {
        estado.omegaCombate.aciertos += 1;
        estado.omegaCombate.feedbackOk = true;
        estado.omegaCombate.feedback = '¡Correcto! Buen golpe a Omega Prime.';
        if (perfil && perfil.erroresPendientes.includes(ejercicio.id)) {
          const actualizado = resolverError(perfil, ejercicio.id);
          await guardarPerfil(actualizado);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? actualizado : x));
        }
      } else {
        let quedan = perfil?.corazones.actuales ?? 0;
        let perdidaEvitada = false;
        if (perfil) {
          const resultadoPerdida = perderCorazonConResultado(perfil, ejercicio.id);
          perdidaEvitada = resultadoPerdida.perdidaEvitada;
          quedan = resultadoPerdida.perfil.corazones.actuales;
          await guardarPerfil(resultadoPerdida.perfil);
          estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? resultadoPerdida.perfil : x));
        }
        estado.omegaCombate.feedbackOk = false;
        if (perdidaEvitada) {
          if (estado.omegaCombate.intentosPregunta >= MAX_INTENTOS) estado.omegaCombate.mostrarSolucion = true;
          estado.omegaCombate.feedback = `Casi. Geometrix evitó que perdieras un corazón hoy. Te quedan ${quedan} corazones y ${Math.max(0, MAX_INTENTOS - estado.omegaCombate.intentosPregunta)} intentos.`;
        } else if (quedan === 0) {
          estado.omegaCombate.mostrarSolucion = true;
          estado.omegaCombate.feedback = 'Casi. Toca repasar: completar el repaso te devuelve 1 corazón.';
        } else if (estado.omegaCombate.intentosPregunta >= MAX_INTENTOS) {
          estado.omegaCombate.mostrarSolucion = true;
          estado.omegaCombate.feedback = `Se acabaron los intentos de esta pregunta. −1 corazón; te quedan ${quedan}. Mira la respuesta correcta y sigue.`;
        } else {
          estado.omegaCombate.feedback = `Casi. −1 corazón; te quedan ${quedan}. Te quedan ${MAX_INTENTOS - estado.omegaCombate.intentosPregunta} intentos; mira la pista y prueba otra vez.`;
        }
      }
      pintar(false);
      raiz.querySelector<HTMLElement>('[data-siguiente-omega], #form-omega button')?.focus();
    });
    raiz.querySelector<HTMLButtonElement>('[data-siguiente-omega]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil || !estado.omegaCombate) return;
      if (perfil.corazones.actuales === 0) {
        estado.omegaCombate = null;
        return ir('repaso', 'El repaso te ayuda a recuperar corazones: complétalo para recuperar 1 corazón.');
      }
      if (estado.omegaCombate.indice + 1 < estado.omegaCombate.ejercicios.length) {
        estado.omegaCombate.indice += 1;
        estado.omegaCombate.intentosPregunta = 0;
        estado.omegaCombate.feedback = '';
        estado.omegaCombate.feedbackOk = null;
        estado.omegaCombate.mostrarSolucion = false;
        estado.omegaCombate.ayudaCreditos = false;
        ir('omega-combate');
        return;
      }
      const cierre = cerrarOmega(perfil, estado.omegaCombate.ejercicios.length, estado.omegaCombate.aciertos, estado.omegaCombate.intentosTotal);
      const guardado = await guardarPerfil(cierre.perfil);
      if (!guardado.ok) return ir('omega-combate', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? cierre.perfil : x));
      estado.resultadoOmega = cierre.resultado;
      ir('omega-resultado');
    });
    raiz.querySelectorAll<HTMLButtonElement>('[data-abrir-zona]').forEach((b) =>
      b.addEventListener('click', () => {
        estado.abrirZonaId = (b.dataset.abrirZona as IdZona) ?? null;
        estado.error = '';
        aperturaDialogo = `[data-abrir-zona="${b.dataset.abrirZona}"]`;
        pintar();
      }),
    );
    raiz.querySelector<HTMLButtonElement>('[data-abrir-cancelar]')?.addEventListener('click', () => cerrarDialogo());
    raiz.querySelector<HTMLButtonElement>('[data-abrir-confirmar]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil || !estado.abrirZonaId) return;
      const zona = zonaPorId(estado.abrirZonaId);
      const resultado = abrirZona(perfil, zona.id);
      estado.abrirZonaId = null;
      if (!resultado.ok) return ir('mapa', '', resultado.mensaje);
      const guardado = await guardarPerfil(resultado.valor);
      if (!guardado.ok) return ir('mapa', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? resultado.valor : x));
      estado.zonaId = zona.id;
      ir('zona', `${zona.nombre} abierta por ${zona.costeEstrellas} estrellas.`);
    });
    raiz.querySelectorAll<HTMLButtonElement>('[data-reclutar-heroe], [data-reclutar-heroe-cta]').forEach((b) =>
      b.addEventListener('click', () => {
        const idHeroe = b.dataset.reclutarHeroe ?? b.dataset.reclutarHeroeCta;
        estado.reclutarHeroeId = (idHeroe as IdHeroe) ?? null;
        estado.error = '';
        aperturaDialogo = b.dataset.reclutarHeroe ? `[data-reclutar-heroe="${idHeroe}"]` : `[data-reclutar-heroe-cta="${idHeroe}"]`;
        pintar();
      }),
    );
    raiz.querySelector<HTMLButtonElement>('[data-reclutar-cancelar]')?.addEventListener('click', () => cerrarDialogo());
    raiz.querySelector<HTMLButtonElement>('[data-reclutar-confirmar]')?.addEventListener('click', async () => {
      const perfil = activo();
      if (!perfil || !estado.reclutarHeroeId) return;
      const heroe = heroePorId(estado.reclutarHeroeId);
      const resultado = reclutarHeroe(perfil, heroe.id);
      estado.reclutarHeroeId = null;
      if (!resultado.ok) return ir('equipo', '', resultado.mensaje);
      const guardado = await guardarPerfil(resultado.valor);
      if (!guardado.ok) return ir('equipo', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? resultado.valor : x));
      ir('equipo', `${heroe.nombre} reclutado por ${COSTE_HEROE_ESTRELLAS} estrella.${resultado.valor.heroeActivo === heroe.id ? ' Es tu héroe activo.' : ' Actívalo cuando quieras.'}`);
    });
    raiz.querySelectorAll<HTMLButtonElement>('[data-activar-heroe]').forEach((b) =>
      b.addEventListener('click', async () => {
        const perfil = activo();
        const id = b.dataset.activarHeroe as IdHeroe | undefined;
        if (!perfil || !id) return;
        if (estado.vista === 'reto' || estado.vista === 'repaso-reto' || estado.vista === 'combate' || estado.vista === 'omega-combate') return ir('equipo', '', 'No puedes cambiar el héroe activo durante un reto en curso.');
        const resultado = activarHeroe(perfil, id);
        if (!resultado.ok) return ir('equipo', '', resultado.mensaje);
        const guardado = await guardarPerfil(resultado.valor);
        if (!guardado.ok) return ir('equipo', '', guardado.mensaje);
        estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? resultado.valor : x));
        ir('equipo', `${heroePorId(id).nombre} es ahora tu héroe activo.`);
      }),
    );
    raiz.querySelectorAll<HTMLButtonElement>('[data-crear]').forEach((b) =>
      b.addEventListener('click', () => {
        if (estado.perfiles.length >= MAX_PERFILES) return ir('selector', '', 'Ya hay 5 perfiles.');
        if (estado.perfiles.length === 0 || sesionValida()) abrirEditor();
        else pedirPin('editor');
      }),
    );
    raiz.querySelectorAll<HTMLButtonElement>('[data-editar]').forEach((b) =>
      b.addEventListener('click', () => {
        const perfil = estado.perfiles.find((p) => p.id === b.dataset.editar);
        if (!perfil) return;
        if (sesionValida()) abrirEditor(perfil);
        else {
          estado.editandoId = perfil.id;
          pedirPin('editor');
        }
      }),
    );
    raiz.querySelector<HTMLButtonElement>('[data-cancelar]')?.addEventListener('click', () => ir(estado.activoId ? 'mapa' : 'selector'));
    raiz.querySelector<HTMLButtonElement>('[data-recuperar]')?.addEventListener('click', () => ir('recuperar'));
    raiz.querySelector<HTMLButtonElement>('[data-cerrar-sesion]')?.addEventListener('click', () => {
      estado.sesionHasta = 0;
      estado.importacionPrevia = null;
      estado.exportarPerfilId = null;
      ir('selector', 'Sesión de adulto cerrada.');
    });
    raiz.querySelector<HTMLInputElement>('#clave-guardada')?.addEventListener('change', (e) => {
      const boton = raiz.querySelector<HTMLButtonElement>('[data-clave-ok]');
      if (boton) boton.disabled = !(e.target as HTMLInputElement).checked;
    });
    raiz.querySelector<HTMLButtonElement>('[data-copiar-clave]')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(estado.claveMostrada ?? ''); estado.mensaje = 'Clave copiada.'; }
      catch { estado.error = 'No se pudo copiar; descarga el .txt o cópiala a mano.'; }
      pintar(false);
    });
    raiz.querySelector<HTMLButtonElement>('[data-descargar-clave]')?.addEventListener('click', () => {
      const blob = new Blob([`Clave de recuperación Academia de Superhéroes Mate 6.º\n${estado.claveMostrada ?? ''}\nGuárdala fuera del dispositivo.\n`], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'clave-recuperacion-academia.txt'; a.click();
      URL.revokeObjectURL(url);
    });
    raiz.querySelector<HTMLButtonElement>('[data-clave-ok]')?.addEventListener('click', () => {
      estado.claveMostrada = null;
      if (estado.destinoTrasClave === 'editor') {
        abrirEditor(estado.perfiles.find((p) => p.id === estado.editandoId));
      } else {
        ir('panel', 'PIN de adulto y clave de recuperación guardados.');
      }
    });

    const formPerfil = raiz.querySelector<HTMLFormElement>('#form-perfil');
    if (formPerfil) {
      formPerfil.addEventListener('input', () => {
        const datos = new FormData(formPerfil);
        estado.borradorAlias = String(datos.get('alias') ?? '');
        const base = String(datos.get('base') ?? 'heroe') as BaseAvatar;
        if (base !== estado.borradorAvatar.base) {
          estado.borradorAvatar = {
            base,
            peinado: PEINADOS[base][0]?.id ?? 'corto',
            tonoPiel: estado.borradorAvatar.tonoPiel,
            traje: TRAJES[base][0]?.id ?? 'azul',
          };
          pintar(false);
          raiz.querySelector<HTMLInputElement>('input[name="alias"]')?.focus();
          return;
        }
        estado.borradorAvatar = {
          base,
          peinado: String(datos.get('peinado') ?? 'corto'),
          tonoPiel: Number(datos.get('tono') ?? 2) as TonoPiel,
          traje: String(datos.get('traje') ?? 'azul'),
        };
        const previa = raiz.querySelector('.previa');
        if (previa) {
          previa.innerHTML = `<h3>Vista previa</h3>${avatarHtml(estado.borradorAvatar, estado.borradorAlias || 'nuevo perfil', 'grande')}<p>${esc(descripcionAvatar(estado.borradorAvatar))}</p><p class="nota">128 combinaciones: 2 bases × 4 peinados × 4 tonos × 4 trajes. Sin accesorios, en standby.</p>`;
        }
      });
      formPerfil.addEventListener('submit', async (e) => {
        e.preventDefault();
        const validado = validarAlias(estado.borradorAlias, estado.perfiles, estado.editandoId ?? undefined);
        if (!validado.ok) return ir('editor', '', validado.mensaje);
        if (!validarAvatar(estado.borradorAvatar)) return ir('editor', '', 'La combinación de avatar no es válida.');
        if (estado.editandoId) {
          const perfil = estado.perfiles.find((p) => p.id === estado.editandoId);
          if (!perfil) return ir('selector', '', 'Ese perfil ya no existe.');
          perfil.alias = validado.valor;
          perfil.avatar = structuredClone(estado.borradorAvatar);
          perfil.actualizadoEn = new Date().toISOString();
          const guardado = await guardarPerfil(perfil);
          if (!guardado.ok) return ir('editor', '', guardado.mensaje);
          estado.activoId = perfil.id;
          return ir('mapa', 'Perfil actualizado.');
        }
        if (estado.perfiles.length >= MAX_PERFILES) return ir('selector', '', 'Ya hay 5 perfiles.');
        const perfil = crearPerfil(validado.valor, estado.borradorAvatar);
        const guardado = await guardarPerfil(perfil);
        if (!guardado.ok) return ir('editor', '', guardado.mensaje);
        estado.perfiles.push(perfil);
        estado.activoId = perfil.id;
        ir('mapa', estado.config ? 'Perfil creado.' : 'Perfil creado. El PIN de adulto se pondrá al entrar en la zona de adulto.');
      });
    }

    const formPinInicial = raiz.querySelector<HTMLFormElement>('#form-pin-inicial');
    formPinInicial?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const datos = new FormData(formPinInicial);
      const pin = String(datos.get('pin') ?? '');
      if (!pinAdultoValido(pin) || pin !== String(datos.get('pin2') ?? '')) {
        return ir('pin-inicial', '', 'El PIN de adulto debe tener de 6 a 8 dígitos y coincidir en los dos campos.');
      }
      const clave = generarClaveRecuperacion();
      const ahora = new Date().toISOString();
      estado.config = {
        pin: await crearVerificador(pin),
        recuperacion: await crearVerificador(normalizarClave(clave)),
        intentosFallidos: 0,
        bloqueadoHasta: null,
        creadoEn: ahora,
        actualizadoEn: ahora,
      };
      const guardado = await guardarConfigAdulto(estado.config);
      if (!guardado.ok) return ir('pin-inicial', '', guardado.mensaje);
      estado.claveMostrada = clave;
      estado.sesionHasta = Date.now() + SESION_ADULTO_MS;
      ir('clave');
    });

    const formPin = raiz.querySelector<HTMLFormElement>('#form-pin');
    formPin?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = String(new FormData(formPin).get('pin') ?? '');
      if (!(await comprobarPin(pin))) return pintar();
      estado.sesionHasta = Date.now() + SESION_ADULTO_MS;
      if (estado.destinoTrasPin === 'editor') {
        const perfil = estado.perfiles.find((p) => p.id === estado.editandoId);
        abrirEditor(perfil);
      } else ir(estado.destinoTrasPin);
    });

    raiz.querySelectorAll<HTMLButtonElement>('[data-escuchar]').forEach((b) =>
      b.addEventListener('click', () => {
        const texto = b.dataset.escuchar ?? '';
        if (!texto || !('speechSynthesis' in window)) {
          estado.error = 'Este navegador no ofrece lectura en voz alta.';
          pintar(false);
          return;
        }
        window.speechSynthesis.cancel();
        const voz = new SpeechSynthesisUtterance(texto);
        voz.lang = 'es-ES';
        voz.rate = 0.95;
        window.speechSynthesis.speak(voz);
      }),
    );

    const formRecuperar = raiz.querySelector<HTMLFormElement>('#form-recuperar');
    formRecuperar?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.config) return;
      const clave = normalizarClave(String(new FormData(formRecuperar).get('clave') ?? ''));
      const ok = await comprobarVerificador(clave, estado.config.recuperacion);
      if (!ok) return ir('recuperar', '', 'La clave de recuperación no es correcta.');
      ir('pin-nuevo', 'Clave correcta. Crea un PIN nuevo.');
    });

    const formPinNuevo = raiz.querySelector<HTMLFormElement>('#form-pin-nuevo');
    formPinNuevo?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.config) return;
      const datos = new FormData(formPinNuevo);
      const pin = String(datos.get('pin') ?? '');
      if (!pinAdultoValido(pin) || pin !== String(datos.get('pin2') ?? '')) {
        return ir('pin-nuevo', '', 'El PIN de adulto debe tener de 6 a 8 dígitos y coincidir en los dos campos.');
      }
      const clave = generarClaveRecuperacion();
      estado.config = {
        ...estado.config,
        pin: await crearVerificador(pin),
        recuperacion: await crearVerificador(normalizarClave(clave)),
        intentosFallidos: 0,
        bloqueadoHasta: null,
        actualizadoEn: new Date().toISOString(),
      };
      const guardado = await guardarConfigAdulto(estado.config);
      if (!guardado.ok) return ir('pin-nuevo', '', guardado.mensaje);
      estado.claveMostrada = clave;
      estado.destinoTrasClave = 'panel';
      estado.sesionHasta = Date.now() + SESION_ADULTO_MS;
      ir('clave');
    });

    const formPinPropio = raiz.querySelector<HTMLFormElement>('#form-pin-propio');
    formPinPropio?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const perfil = activo(); if (!perfil) return;
      const pin = String(new FormData(formPinPropio).get('pin') ?? '');
      if (!pinAlumnoValido(pin)) return ir('ajustes', '', 'Tu PIN debe tener 4 dígitos.');
      const actualizado = structuredClone(perfil);
      actualizado.pinAlumno = await crearVerificador(pin);
      actualizado.actualizadoEn = new Date().toISOString();
      const guardado = await guardarPerfil(actualizado);
      if (!guardado.ok) return ir('ajustes', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? actualizado : x));
      ir('ajustes', 'PIN de perfil guardado. Se pedirá al entrar en tu perfil y nunca se exporta en JSON.');
    });
    raiz.querySelector<HTMLButtonElement>('[data-quitar-pin-propio]')?.addEventListener('click', async () => {
      const perfil = activo(); if (!perfil) return;
      const actualizado = structuredClone(perfil);
      actualizado.pinAlumno = null;
      actualizado.actualizadoEn = new Date().toISOString();
      const guardado = await guardarPerfil(actualizado);
      if (!guardado.ok) return ir('ajustes', '', guardado.mensaje);
      estado.perfiles = estado.perfiles.map((x) => (x.id === perfil.id ? actualizado : x));
      ir('ajustes', 'PIN de perfil quitado.');
    });
    raiz.querySelectorAll<HTMLInputElement>('[data-ajuste]').forEach((input) =>
      input.addEventListener('change', async () => {
        const clave = input.dataset.ajuste as keyof AjustesGlobales;
        estado.ajustes[clave] = input.checked;
        await guardarAjustes(estado.ajustes);
        const perfilActivo = activo();
        if (perfilActivo) {
          const actualizado = structuredClone(perfilActivo);
          actualizado.preferencias = { ...actualizado.preferencias,
            movimientoReducido: estado.ajustes.movimientoReducido, contrasteAlto: estado.ajustes.contrasteAlto,
            textoGrande: estado.ajustes.textoGrande, sonido: estado.ajustes.sonido,
            lecturaVoz: estado.ajustes.lecturaVoz, modoSimple: estado.ajustes.modoSimple };
          actualizado.actualizadoEn = new Date().toISOString();
          const guardado = await guardarPerfil(actualizado);
          if (guardado.ok) estado.perfiles = estado.perfiles.map((x) => (x.id === perfilActivo.id ? actualizado : x));
        }
        estado.mensaje = 'Ajuste guardado en este dispositivo.';
        pintar(false);
      }),
    );

    const formCambiar = raiz.querySelector<HTMLFormElement>('#form-cambiar-pin');
    formCambiar?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.config) return;
      const datos = new FormData(formCambiar);
      if (!(await comprobarPin(String(datos.get('actual') ?? '')))) return pintar();
      const nuevo = String(datos.get('nuevo') ?? '');
      if (!pinAdultoValido(nuevo) || nuevo !== String(datos.get('nuevo2') ?? '')) {
        return ir('panel', '', 'El PIN nuevo debe tener de 6 a 8 dígitos y coincidir.');
      }
      estado.config = { ...estado.config, pin: await crearVerificador(nuevo), actualizadoEn: new Date().toISOString() };
      await guardarConfigAdulto(estado.config);
      ir('panel', 'PIN cambiado. La clave de recuperación sigue siendo la misma.');
    });


    raiz.querySelectorAll<HTMLButtonElement>('[data-exportar]').forEach((b) =>
      b.addEventListener('click', () => {
        estado.exportarPerfilId = b.dataset.exportar ?? null;
        estado.error = '';
        aperturaDialogo = `[data-exportar="${b.dataset.exportar}"]`;
        pintar();
      }),
    );
    raiz.querySelector<HTMLButtonElement>('[data-exportar-cancelar]')?.addEventListener('click', () => cerrarDialogo());
    const formExportar = raiz.querySelector<HTMLFormElement>('#form-exportar');
    formExportar?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const perfil = estado.perfiles.find((x) => x.id === estado.exportarPerfilId);
      if (!perfil) return;
      if (!sesionValida()) { estado.exportarPerfilId = null; return pedirPin('panel'); }
      const pin = String(new FormData(formExportar).get('pin') ?? '');
      if (!(await comprobarPin(pin))) return pintar();
      const exportacion = crearExportacionPerfil(perfil);
      if (!exportacion.ok) { estado.exportarPerfilId = null; return ir('panel', '', exportacion.mensaje); }
      const blob = new Blob([`${JSON.stringify(exportacion.valor, null, 2)}\n`], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const enlace = document.createElement('a');
      enlace.href = url;
      enlace.download = nombreArchivoExportacion(perfil);
      document.body.append(enlace);
      enlace.click();
      enlace.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      estado.exportarPerfilId = null;
      ir('panel', `JSON de ${perfil.alias} descargado. No contiene PIN, hash ni clave de recuperación.`);
    });

    const formImportar = raiz.querySelector<HTMLFormElement>('#form-importar');
    formImportar?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sesionValida()) return pedirPin('panel');
      const datos = new FormData(formImportar);
      const pin = String(datos.get('pin') ?? '');
      if (!(await comprobarPin(pin))) return pintar();
      const archivo = datos.get('archivo');
      if (!(archivo instanceof File) || archivo.size === 0) return ir('panel', '', 'Elige un archivo JSON del perfil.');
      if (archivo.size > LIMITE_IMPORTACION_BYTES) return ir('panel', '', 'El archivo supera el límite de 5 MB. No se ha importado nada.');
      let textoArchivo = '';
      try { textoArchivo = await archivo.text(); } catch { return ir('panel', '', 'No se pudo leer el archivo. No se ha importado nada.'); }
      const analizado = analizarImportacion(textoArchivo);
      if (!analizado.ok) {
        estado.importacionPrevia = null;
        return ir('panel', '', `${analizado.mensaje} No se ha importado nada.`);
      }
      estado.importacionPrevia = analizado.valor;
      ir('panel', 'Archivo válido. Revisa la vista previa antes de importar; todavía no se ha guardado nada.');
    });
    raiz.querySelector<HTMLButtonElement>('[data-importar-cancelar]')?.addEventListener('click', () => {
      estado.importacionPrevia = null;
      ir('panel', 'Importación cancelada. No se ha guardado nada.');
    });
    const formConfirmarImportacion = raiz.querySelector<HTMLFormElement>('#form-confirmar-importacion');
    formConfirmarImportacion?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const previa = estado.importacionPrevia;
      if (!previa) return;
      if (!sesionValida()) return pedirPin('panel');
      const datos = new FormData(formConfirmarImportacion);
      const pin = String(datos.get('pin') ?? '');
      if (!(await comprobarPin(pin))) return pintar();
      const modo = String(datos.get('modo') ?? 'anadir') as ModoImportacion;
      const aliasFinal = String(datos.get('alias') ?? '');
      const plan = prepararImportacion(previa, estado.perfiles, modo, aliasFinal);
      if (!plan.ok) return ir('panel', '', `${plan.mensaje} No se ha importado nada.`);
      const guardado = await importarPerfilTransaccional(
        plan.valor.perfilFinal, plan.valor.sustituirId, MAX_PERFILES, normalizarAlias,
      );
      if (!guardado.ok) return ir('panel', '', guardado.mensaje);
      const perfiles = await listarPerfiles();
      if (perfiles.ok) estado.perfiles = perfiles.valor;
      if (plan.valor.sustituirId && estado.activoId === plan.valor.sustituirId) estado.activoId = guardado.valor.id;
      estado.importacionPrevia = null;
      ir('panel', modo === 'sustituir'
        ? `Perfil ${guardado.valor.alias} importado sustituyendo el existente.`
        : `Perfil ${guardado.valor.alias} importado como perfil nuevo.`);
    });

    const abrirSensible = (tipo: 'borrar' | 'reiniciar', id: string | undefined) => {
      const perfil = estado.perfiles.find((p) => p.id === id);
      if (perfil) {
        estado.sensible = { tipo, perfil, paso: 1 };
        estado.error = '';
        aperturaDialogo = `[data-${tipo === 'borrar' ? 'borrar' : 'reiniciar'}="${perfil.id}"]`;
        pintar();
      }
    };
    raiz.querySelectorAll<HTMLButtonElement>('[data-borrar]').forEach((b) =>
      b.addEventListener('click', () => abrirSensible('borrar', b.dataset.borrar)),
    );
    raiz.querySelectorAll<HTMLButtonElement>('[data-reiniciar]').forEach((b) =>
      b.addEventListener('click', () => abrirSensible('reiniciar', b.dataset.reiniciar)),
    );
    raiz.querySelector<HTMLButtonElement>('[data-sensible-cancelar]')?.addEventListener('click', () => cerrarDialogo());
    raiz.querySelector<HTMLButtonElement>('[data-sensible-paso2]')?.addEventListener('click', () => {
      if (estado.sensible) estado.sensible.paso = 2;
      pintar();
    });
    const formSensible = raiz.querySelector<HTMLFormElement>('#form-sensible');
    formSensible?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!estado.sensible) return;
      const pin = String(new FormData(formSensible).get('pin') ?? '');
      if (!(await comprobarPin(pin))) return pintar();
      const { tipo, perfil } = estado.sensible;
      if (tipo === 'borrar') {
        const resultado = await borrarPerfil(perfil.id);
        if (!resultado.ok) return pintar();
        estado.perfiles = estado.perfiles.filter((p) => p.id !== perfil.id);
        if (estado.activoId === perfil.id) estado.activoId = null;
        estado.sensible = null;
        ir('panel', `Perfil ${perfil.alias} borrado.`);
      } else {
        const reiniciado = reiniciarProgreso(perfil);
        const resultado = await guardarPerfil(reiniciado);
        if (!resultado.ok) return pintar();
        estado.perfiles = estado.perfiles.map((p) => (p.id === perfil.id ? reiniciado : p));
        estado.sensible = null;
        ir('panel', `Progreso de ${perfil.alias} reiniciado. Alias y avatar se conservan.`);
      }
    });
  }

  window.addEventListener('popstate', () => {
    if (estado.vista === 'clave' && estado.claveMostrada) {
      try { history.pushState({ vista: 'clave' }, '', location.href); } catch { /* sin historial */ }
      pintar(false);
      return;
    }
    const anterior = estado.historialVistas.pop();
    if (!anterior) return;
    navegandoAtras = true;
    ir(anterior);
    navegandoAtras = false;
  });
  window.addEventListener('beforeunload', (e) => {
    if (enSesion() || (estado.vista === 'clave' && estado.claveMostrada)) { e.preventDefault(); }
  });
  pintar(false);
}
