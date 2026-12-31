import {
  VERSION_ESQUEMA,
  migrarPerfil,
  type IdHeroe,
  type IdVillano,
  type IdZona,
  type PerfilAlumno,
  type Resultado,
} from './modelo';
import { MAX_PERFILES, normalizarAlias, validarAlias, validarAvatar } from './perfiles';
import { ZONAS } from './zonas';

/** S9: formato de intercambio de un único perfil. */
export const VERSION_EXPORTACION_PERFIL = 8 as const;
export const LIMITE_IMPORTACION_BYTES = 5 * 1024 * 1024;

export interface ExportacionPerfil {
  formato: 'academia-superheroes-mate-6';
  versionExportacion: typeof VERSION_EXPORTACION_PERFIL;
  exportadoEn: string;
  perfil: PerfilAlumno;
}

export interface VistaPreviaImportacion {
  perfil: PerfilAlumno;
  versionOrigen: number;
  exportadoEn: string;
  temasCompletados: number;
  temasTotal: number;
  estrellasSaldo: number;
  creditosEnergia: number;
  heroesReclutados: number;
  villanosGanados: number;
  omegaGanado: boolean;
}

const HEROES: IdHeroe[] = ['voltix', 'fractia', 'quantor', 'metron', 'geometrix', 'nebula'];
const VILLANOS: Array<[IdVillano, IdZona]> = [
  ['caos-numerico', 'zona-1'],
  ['fraccionador', 'zona-2'],
  ['doctor-descuento', 'zona-3'],
  ['distorsion', 'zona-4'],
  ['poligono-x', 'zona-5'],
  ['senor-entropia', 'zona-6'],
];
const ZONAS_IDS = ZONAS.map((z) => z.id);
const CODIGOS_MAT = new Set(ZONAS.flatMap((z) => z.temas.map((t) => t.codigo)));
const CLAVES_SECRETAS = new Set([
  'pin', 'hash', 'clave', 'claverecuperacion', 'verificador', 'password',
  'contrasena', 'token', 'secreto', 'salt', 'configadulto',
]);

function error<T>(mensaje: string, codigo: 'DATOS_INVALIDOS' | 'VERSION_NO_SOPORTADA' | 'PERFIL_DUPLICADO' = 'DATOS_INVALIDOS'): Resultado<T> {
  return { ok: false, codigo, mensaje };
}
function esObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}
function clavesExactas(v: Record<string, unknown>, claves: string[]): boolean {
  const actuales = Object.keys(v).sort();
  const esperadas = [...claves].sort();
  return actuales.length === esperadas.length && actuales.every((c, i) => c === esperadas[i]);
}
function texto(v: unknown, max = 200, min = 1): v is string {
  return typeof v === 'string' && v.length >= min && v.length <= max;
}
function entero(v: unknown, min: number, max: number): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
}
function fechaValida(v: unknown): v is string {
  if (!texto(v, 40)) return false;
  const fecha = new Date(v);
  return !Number.isNaN(fecha.getTime()) && fecha.getUTCFullYear() >= 2020 && fecha.getUTCFullYear() <= 2100;
}
function fechaONula(v: unknown): v is string | null {
  return v === null || fechaValida(v);
}
function contieneSecreto(valor: unknown, profundidad = 0): boolean {
  if (profundidad > 12) return true;
  if (Array.isArray(valor)) return valor.some((x) => contieneSecreto(x, profundidad + 1));
  if (!esObjeto(valor)) return false;
  for (const [clave, hijo] of Object.entries(valor)) {
    const normalizada = clave.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
    if (CLAVES_SECRETAS.has(normalizada) || ['__proto__', 'constructor', 'prototype'].includes(clave)) return true;
    if (contieneSecreto(hijo, profundidad + 1)) return true;
  }
  return false;
}
function listaTextos(v: unknown, maxItems: number, maxTexto: number): v is string[] {
  return Array.isArray(v) && v.length <= maxItems && v.every((x) => texto(x, maxTexto)) && new Set(v).size === v.length;
}

/** Validación runtime estricta del perfil ya migrado a la versión actual. */
export function validarPerfilEstricto(valor: unknown): Resultado<PerfilAlumno> {
  if (!esObjeto(valor) || contieneSecreto(valor)) return error('El perfil contiene campos no permitidos.');
  const clavesPerfil = Object.keys(valor);
  const obligatorias = ['id','alias','avatar','creadoEn','actualizadoEn','versionEsquema','preferencias','corazones','progresoTemas','zonasAbiertas','economia','heroes','heroeActivo','villanos','omega','marcasDiarias','erroresPendientes','historial'];
  if (!obligatorias.every((c) => clavesPerfil.includes(c)) || !clavesPerfil.every((c) => [...obligatorias, 'repasosProgramados'].includes(c))) return error('El perfil tiene campos ausentes o desconocidos.');
  if (!texto(valor.id, 100) || valor.versionEsquema !== VERSION_ESQUEMA) return error('Identificador o versión de perfil no válidos.');
  const alias = typeof valor.alias === 'string' ? validarAlias(valor.alias, []) : null;
  if (!alias?.ok || alias.valor !== valor.alias) return error('El alias del perfil no es válido.');
  if (!fechaValida(valor.creadoEn) || !fechaValida(valor.actualizadoEn)) return error('Las fechas del perfil no son válidas.');

  if (!esObjeto(valor.avatar) || !clavesExactas(valor.avatar, ['base', 'peinado', 'tonoPiel', 'traje'])
    || (valor.avatar.base !== 'heroe' && valor.avatar.base !== 'heroina')
    || !texto(valor.avatar.peinado, 40) || !texto(valor.avatar.traje, 40)
    || ![1, 2, 3, 4].includes(valor.avatar.tonoPiel as number)
    || !validarAvatar(valor.avatar as unknown as PerfilAlumno['avatar'])) return error('El avatar del perfil no es válido.');

  const p = valor.preferencias;
  if (!esObjeto(p) || !Object.keys(p).every((c) => ['idioma','movimientoReducido','contrasteAlto','textoGrande','sonido','lecturaVoz','modoSimple'].includes(c))
    || (p.idioma !== 'es' && p.idioma !== 'ca')
    || [p.movimientoReducido, p.contrasteAlto, p.textoGrande, p.sonido].some((x) => typeof x !== 'boolean')
    || [p.lecturaVoz, p.modoSimple].some((x) => x !== undefined && typeof x !== 'boolean')) {
    return error('Las preferencias del perfil no son válidas.');
  }

  const c = valor.corazones;
  if (!esObjeto(c) || !clavesExactas(c, ['actuales', 'maximos', 'ultimaRecuperacionEn', 'perdidaEvitadaFecha'])
    || !entero(c.maximos, 5, 6) || !entero(c.actuales, 0, c.maximos as number)
    || !fechaValida(c.ultimaRecuperacionEn)
    || !(c.perdidaEvitadaFecha === null || (texto(c.perdidaEvitadaFecha, 10) && /^\d{4}-\d{2}-\d{2}$/.test(c.perdidaEvitadaFecha)))) {
    return error('Los corazones del perfil no son válidos.');
  }

  if (!esObjeto(valor.progresoTemas) || Object.keys(valor.progresoTemas).length > CODIGOS_MAT.size) {
    return error('El progreso por temas no es válido.');
  }
  for (const [codigo, progreso] of Object.entries(valor.progresoTemas)) {
    if (!CODIGOS_MAT.has(codigo) || !esObjeto(progreso)
      || !Object.keys(progreso).every((c) => ['codigoMat','estado','intentos','aciertos','estrellaGanada','actualizadoEn','aciertosPrimerIntento','preguntasPrimerIntento','dominado','dominadoEn'].includes(c))
      || (progreso.aciertosPrimerIntento !== undefined && !entero(progreso.aciertosPrimerIntento, 0, 100000))
      || (progreso.preguntasPrimerIntento !== undefined && !entero(progreso.preguntasPrimerIntento, 0, 100000))
      || (progreso.dominado !== undefined && typeof progreso.dominado !== 'boolean')
      || (progreso.dominadoEn !== undefined && !fechaONula(progreso.dominadoEn))
      || progreso.codigoMat !== codigo
      || !['sin-empezar', 'en-curso', 'completado'].includes(progreso.estado as string)
      || !entero(progreso.intentos, 0, 100000) || !entero(progreso.aciertos, 0, 100000)
      || (progreso.aciertos as number) > (progreso.intentos as number)
      || typeof progreso.estrellaGanada !== 'boolean' || !fechaValida(progreso.actualizadoEn)) {
      return error(`El progreso de ${codigo} no es válido.`);
    }
  }

  if (!Array.isArray(valor.zonasAbiertas) || valor.zonasAbiertas.length < 1 || valor.zonasAbiertas.length > 6
    || !valor.zonasAbiertas.every((z) => ZONAS_IDS.includes(z as IdZona))
    || new Set(valor.zonasAbiertas).size !== valor.zonasAbiertas.length
    || !valor.zonasAbiertas.includes('zona-1')) return error('Las zonas abiertas no son válidas.');

  const e = valor.economia;
  if (!esObjeto(e) || !clavesExactas(e, ['estrellasSaldo', 'estrellasHistoricas', 'creditosEnergia', 'operacionesAplicadas'])
    || !entero(e.estrellasSaldo, 0, 100000) || !entero(e.estrellasHistoricas, 0, 100000)
    || (e.estrellasSaldo as number) > (e.estrellasHistoricas as number)
    || !entero(e.creditosEnergia, 0, 10000000)
    || !listaTextos(e.operacionesAplicadas, 10000, 100)) return error('La economía del perfil no es válida.');

  if (!esObjeto(valor.heroes) || !clavesExactas(valor.heroes, HEROES)) return error('Los héroes del perfil no son válidos.');
  for (const id of HEROES) {
    const h = valor.heroes[id];
    if (!esObjeto(h) || !clavesExactas(h, ['id', 'reclutado', 'reclutadoEn']) || h.id !== id
      || typeof h.reclutado !== 'boolean' || !fechaONula(h.reclutadoEn)
      || (h.reclutado && h.reclutadoEn === null)) return error(`El héroe ${id} no es válido.`);
  }
  if (!(valor.heroeActivo === null || HEROES.includes(valor.heroeActivo as IdHeroe))) return error('El héroe activo no es válido.');
  if (valor.heroeActivo !== null) {
    const activo = (valor.heroes as Record<string, { reclutado: boolean }>)[valor.heroeActivo as string];
    if (!activo?.reclutado) return error('El héroe activo no consta reclutado.');
  }
  if ((c.maximos as number) === 6 && valor.heroeActivo !== 'voltix') return error('El máximo de 6 corazones solo corresponde a Voltix activo.');

  if (!esObjeto(valor.villanos) || !clavesExactas(valor.villanos, VILLANOS.map(([id]) => id))) {
    return error('Los villanos del perfil no son válidos.');
  }
  for (const [id, zona] of VILLANOS) {
    const v = valor.villanos[id];
    if (!esObjeto(v) || !clavesExactas(v, ['id', 'zona', 'derrotado', 'derrotadoEn', 'recompensaAplicada', 'combates'])
      || v.id !== id || v.zona !== zona || typeof v.derrotado !== 'boolean'
      || !fechaONula(v.derrotadoEn) || typeof v.recompensaAplicada !== 'boolean'
      || !entero(v.combates, 0, 100000)
      || (v.derrotado && ((v.combates as number) < 1 || v.derrotadoEn === null))) {
      return error(`El villano ${id} no es válido.`);
    }
  }

  const o = valor.omega;
  if (!esObjeto(o) || !clavesExactas(o, ['desbloqueado', 'completado', 'victoria', 'recompensaAplicada', 'insigniaOmega', 'combates', 'mejorAciertos', 'derrotadoEn'])
    || [o.desbloqueado, o.completado, o.victoria, o.recompensaAplicada, o.insigniaOmega].some((x) => typeof x !== 'boolean')
    || !entero(o.combates, 0, 100000) || !entero(o.mejorAciertos, 0, 30) || !fechaONula(o.derrotadoEn)
    || (o.victoria === true && !(o.desbloqueado && o.completado && o.recompensaAplicada && o.insigniaOmega
      && o.mejorAciertos === 30 && (o.combates as number) >= 1 && o.derrotadoEn !== null))
    || (o.insigniaOmega === true && o.victoria !== true)) return error('El estado de Omega Prime no es válido.');

  const m = valor.marcasDiarias;
  if (!esObjeto(m) || !clavesExactas(m, ['fechaLocal', 'primerRepasoCompletado', 'repasosCompletados', 'recompensaQuantorAplicada', 'perdidaEvitadaPorGeometrix'])
    || !texto(m.fechaLocal, 10) || !/^\d{4}-\d{2}-\d{2}$/.test(m.fechaLocal)
    || typeof m.primerRepasoCompletado !== 'boolean' || !entero(m.repasosCompletados, 0, 1000)
    || typeof m.recompensaQuantorAplicada !== 'boolean' || typeof m.perdidaEvitadaPorGeometrix !== 'boolean') {
    return error('Las marcas diarias no son válidas.');
  }

  if (valor.repasosProgramados !== undefined && (!Array.isArray(valor.repasosProgramados) || valor.repasosProgramados.length > 1000
    || !valor.repasosProgramados.every((x) => esObjeto(x) && clavesExactas(x, ['id','fecha','etapa'])
      && typeof x.id === 'string' && /^EJ-MAT\d{2}-[A-Z]\d{2}$/.test(x.id)
      && texto(x.fecha, 10) && /^\d{4}-\d{2}-\d{2}$/.test(x.fecha as string) && entero(x.etapa, 0, 2)))) {
    return error('Los repasos programados no son válidos.');
  }
  if (!listaTextos(valor.erroresPendientes, 1000, 80)
    || !(valor.erroresPendientes as string[]).every((id) => /^EJ-MAT\d{2}-[A-Z]\d{2}$/.test(id))) {
    return error('Los errores pendientes no son válidos.');
  }
  if (!Array.isArray(valor.historial) || valor.historial.length > 10000) return error('El historial no es válido.');
  for (const entrada of valor.historial) {
    if (!esObjeto(entrada) || !clavesExactas(entrada, ['id', 'tipo', 'fecha', 'detalle'])
      || !texto(entrada.id, 100) || !texto(entrada.tipo, 80) || !fechaValida(entrada.fecha)
      || !texto(entrada.detalle, 500, 0)) return error('Una entrada del historial no es válida.');
  }
  return { ok: true, valor: structuredClone(valor) as unknown as PerfilAlumno };
}

function perfilLimpio(perfil: PerfilAlumno): PerfilAlumno {
  // Reconstrucción explícita: nunca se vuelcan config, PIN, hash ni clave.
  return structuredClone({
    id: perfil.id, alias: perfil.alias, avatar: perfil.avatar, creadoEn: perfil.creadoEn,
    actualizadoEn: perfil.actualizadoEn, versionEsquema: perfil.versionEsquema,
    preferencias: perfil.preferencias, corazones: perfil.corazones,
    progresoTemas: perfil.progresoTemas, zonasAbiertas: perfil.zonasAbiertas,
    economia: perfil.economia, heroes: perfil.heroes, heroeActivo: perfil.heroeActivo,
    villanos: perfil.villanos, omega: perfil.omega, marcasDiarias: perfil.marcasDiarias,
    erroresPendientes: perfil.erroresPendientes, repasosProgramados: perfil.repasosProgramados ?? [], historial: perfil.historial,
  });
}

export function crearExportacionPerfil(perfil: PerfilAlumno, ahora = new Date()): Resultado<ExportacionPerfil> {
  const limpio = perfilLimpio(perfil);
  const validado = validarPerfilEstricto(limpio);
  if (!validado.ok) return validado;
  return {
    ok: true,
    valor: {
      formato: 'academia-superheroes-mate-6',
      versionExportacion: VERSION_EXPORTACION_PERFIL,
      exportadoEn: ahora.toISOString(),
      perfil: validado.valor,
    },
  };
}

export function nombreArchivoExportacion(perfil: PerfilAlumno, ahora = new Date()): string {
  const alias = normalizarAlias(perfil.alias).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'perfil';
  return `academia-perfil-${alias}-${ahora.toISOString().slice(0, 10)}.json`;
}

function vistaPrevia(perfil: PerfilAlumno, versionOrigen: number, exportadoEn: string): VistaPreviaImportacion {
  return {
    perfil,
    versionOrigen,
    exportadoEn,
    temasCompletados: Object.values(perfil.progresoTemas).filter((t) => t.estado === 'completado').length,
    temasTotal: CODIGOS_MAT.size,
    estrellasSaldo: perfil.economia.estrellasSaldo,
    creditosEnergia: perfil.economia.creditosEnergia,
    heroesReclutados: Object.values(perfil.heroes).filter((h) => h.reclutado).length,
    villanosGanados: Object.values(perfil.villanos).filter((v) => v.derrotado).length,
    omegaGanado: perfil.omega.victoria,
  };
}

/**
 * Analiza texto JSON con límite de 5 MiB. Acepta el formato S9 v8 de un
 * perfil y sobres heredados v1-v7 con exactamente un perfil; el perfil se
 * migra v1-v7 y después pasa validación estricta completa.
 */
export function analizarImportacion(textoJson: string): Resultado<VistaPreviaImportacion> {
  if (new TextEncoder().encode(textoJson).byteLength > LIMITE_IMPORTACION_BYTES) {
    return error('El archivo supera el límite de 5 MB.');
  }
  let valor: unknown;
  try {
    valor = JSON.parse(textoJson) as unknown;
  } catch {
    return error('El archivo no contiene JSON válido.');
  }
  if (!esObjeto(valor) || contieneSecreto(valor)) return error('El archivo contiene campos no permitidos.');
  if (valor.formato !== 'academia-superheroes-mate-6') return error('El formato no es de la Academia.');
  if (!entero(valor.versionExportacion, 1, 1000) || !fechaValida(valor.exportadoEn)) {
    return error('La versión o la fecha de exportación no son válidas.');
  }
  const version = valor.versionExportacion;
  let perfilCrudo: unknown;
  if (version === VERSION_EXPORTACION_PERFIL) {
    if (!clavesExactas(valor, ['formato', 'versionExportacion', 'exportadoEn', 'perfil'])) {
      return error('La exportación tiene campos ausentes o desconocidos.');
    }
    perfilCrudo = valor.perfil;
  } else if (version >= 1 && version < VERSION_EXPORTACION_PERFIL) {
    if (!clavesExactas(valor, ['formato', 'versionExportacion', 'exportadoEn', 'perfiles'])
      || !Array.isArray(valor.perfiles)) return error('La exportación heredada no es válida.');
    if (valor.perfiles.length !== 1) return error('Solo se puede importar un perfil cada vez.');
    perfilCrudo = valor.perfiles[0];
  } else {
    return error('La versión de exportación no está soportada.', 'VERSION_NO_SOPORTADA');
  }
  if (!esObjeto(perfilCrudo) || !entero(perfilCrudo.versionEsquema, 1, VERSION_ESQUEMA)) {
    return error('La versión del perfil no está soportada.', 'VERSION_NO_SOPORTADA');
  }
  const migrado = migrarPerfil(perfilCrudo);
  if (!migrado) return error('El perfil está incompleto o no se puede migrar.');
  const validado = validarPerfilEstricto(migrado);
  if (!validado.ok) return validado;
  return { ok: true, valor: vistaPrevia(validado.valor, version, valor.exportadoEn) };
}

export type ModoImportacion = 'anadir' | 'sustituir';

export interface PlanImportacion {
  perfilFinal: PerfilAlumno;
  sustituirId: string | null;
  aliasEnConflicto: PerfilAlumno | null;
}

export function aliasSugerido(alias: string, perfiles: PerfilAlumno[]): string {
  for (let n = 2; n < 100; n += 1) {
    const sufijo = ` ${n}`;
    const candidato = `${alias.slice(0, 16 - sufijo.length).trim()}${sufijo}`;
    if (validarAlias(candidato, perfiles).ok) return candidato;
  }
  return alias.slice(0, 14).trim();
}

/** Prepara añadir/sustituir sin escribir nada; la escritura es transaccional. */
export function prepararImportacion(
  previa: VistaPreviaImportacion,
  perfiles: PerfilAlumno[],
  modo: ModoImportacion,
  aliasFinal?: string,
  nuevoId: () => string = () => crypto.randomUUID(),
): Resultado<PlanImportacion> {
  const conflicto = perfiles.find(
    (p) => normalizarAlias(p.alias) === normalizarAlias(previa.perfil.alias),
  ) ?? null;
  if (modo === 'sustituir' && !conflicto) return error('No hay ningún perfil con ese alias para sustituir.');
  if (modo === 'anadir' && perfiles.length >= MAX_PERFILES) {
    return error(`Ya hay ${MAX_PERFILES} perfiles, el máximo. Sustituye uno o borra otro antes de añadir.`, 'PERFIL_DUPLICADO');
  }
  const perfilFinal = structuredClone(previa.perfil);
  const aliasDeseado = (aliasFinal ?? (modo === 'anadir' && conflicto
    ? aliasSugerido(previa.perfil.alias, perfiles)
    : previa.perfil.alias)).trim();
  const excluirId = modo === 'sustituir' ? conflicto?.id : undefined;
  const aliasValidado = validarAlias(aliasDeseado, perfiles, excluirId);
  if (!aliasValidado.ok) return aliasValidado;
  perfilFinal.alias = aliasValidado.valor;
  const idOcupado = perfiles.some((p) => p.id === perfilFinal.id && p.id !== conflicto?.id);
  if (modo === 'anadir' && perfiles.some((p) => p.id === perfilFinal.id)) perfilFinal.id = nuevoId();
  if (modo === 'sustituir' && idOcupado) perfilFinal.id = nuevoId();
  perfilFinal.actualizadoEn = new Date().toISOString();
  perfilFinal.historial = [
    ...perfilFinal.historial.slice(-9999),
    {
      id: nuevoId(), tipo: 'perfil-importado', fecha: perfilFinal.actualizadoEn,
      detalle: modo === 'sustituir' ? 'Perfil importado sustituyendo el alias existente' : 'Perfil importado como perfil nuevo',
    },
  ];
  const validado = validarPerfilEstricto(perfilFinal);
  if (!validado.ok) return validado;
  return {
    ok: true,
    valor: {
      perfilFinal: validado.valor,
      sustituirId: modo === 'sustituir' ? conflicto!.id : null,
      aliasEnConflicto: conflicto,
    },
  };
}
