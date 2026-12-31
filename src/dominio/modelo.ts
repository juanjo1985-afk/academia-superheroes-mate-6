export const VERSION_ESQUEMA = 7 as const;
export const VERSION_EXPORTACION = 7 as const;

export type IdZona = 'zona-1' | 'zona-2' | 'zona-3' | 'zona-4' | 'zona-5' | 'zona-6';
export type IdHeroe = 'voltix' | 'fractia' | 'quantor' | 'metron' | 'geometrix' | 'nebula';
export type IdVillano =
  | 'caos-numerico'
  | 'fraccionador'
  | 'doctor-descuento'
  | 'distorsion'
  | 'poligono-x'
  | 'senor-entropia';

export interface Preferencias {
  idioma: 'es' | 'ca';
  movimientoReducido: boolean;
  contrasteAlto: boolean;
  textoGrande: boolean;
  sonido: boolean;
  lecturaVoz?: boolean;
  modoSimple?: boolean;
}

export interface Corazones {
  actuales: number;
  maximos: number;
  ultimaRecuperacionEn: string;
  perdidaEvitadaFecha: string | null;
}

export interface ProgresoTema {
  codigoMat: string;
  estado: 'sin-empezar' | 'en-curso' | 'completado';
  intentos: number;
  aciertos: number;
  estrellaGanada: boolean;
  actualizadoEn: string;
  /** P1: dominio separado de completado (primer intento). */
  aciertosPrimerIntento?: number;
  preguntasPrimerIntento?: number;
  dominado?: boolean;
  dominadoEn?: string | null;
}

export interface Economia {
  estrellasSaldo: number;
  estrellasHistoricas: number;
  creditosEnergia: number;
  operacionesAplicadas: string[];
}

export interface HeroeEstado {
  id: IdHeroe;
  reclutado: boolean;
  reclutadoEn: string | null;
}

export interface VillanoEstado {
  id: IdVillano;
  zona: IdZona;
  derrotado: boolean;
  derrotadoEn: string | null;
  recompensaAplicada: boolean;
  /** S7: combates jugados contra este villano. */
  combates: number;
}

export interface OmegaEstado {
  desbloqueado: boolean;
  completado: boolean;
  victoria: boolean;
  recompensaAplicada: boolean;
  insigniaOmega: boolean;
  /** S8: combates jugados contra Omega Prime. */
  combates: number;
  /** S8: mejor resultado en aciertos de 30. */
  mejorAciertos: number;
  derrotadoEn: string | null;
}

export interface MarcasDiarias {
  fechaLocal: string;
  primerRepasoCompletado: boolean;
  repasosCompletados: number;
  recompensaQuantorAplicada: boolean;
  perdidaEvitadaPorGeometrix: boolean;
}

export interface EntradaHistorial {
  id: string;
  tipo: string;
  fecha: string;
  detalle: string;
}

export type BaseAvatar = 'heroe' | 'heroina';
export type TonoPiel = 1 | 2 | 3 | 4;
export interface AvatarPerfil {
  base: BaseAvatar;
  peinado: string;
  tonoPiel: TonoPiel;
  traje: string;
}

export interface PerfilAlumno {
  id: string;
  alias: string;
  avatar: AvatarPerfil;
  creadoEn: string;
  actualizadoEn: string;
  versionEsquema: typeof VERSION_ESQUEMA;
  preferencias: Preferencias;
  corazones: Corazones;
  progresoTemas: Record<string, ProgresoTema>;
  zonasAbiertas: IdZona[];
  economia: Economia;
  heroes: Record<IdHeroe, HeroeEstado>;
  /** S6: único héroe activo; null si aún no hay ninguno reclutado. */
  heroeActivo: IdHeroe | null;
  villanos: Record<IdVillano, VillanoEstado>;
  omega: OmegaEstado;
  marcasDiarias: MarcasDiarias;
  /** Ids de ejercicios fallados pendientes de repaso (S5). */
  erroresPendientes: string[];
  /** P1: reaparición espaciada 1-3-7 días de errores ya resueltos. */
  repasosProgramados?: Array<{ id: string; fecha: string; etapa: number }>;
  /** P1: PIN opcional del alumno (verificador, nunca se exporta). */
  pinAlumno?: { algoritmo: 'PBKDF2-SHA256'; iteraciones: number; sal: string; hash: string } | null;
  historial: EntradaHistorial[];
}

export interface ExportacionAcademia {
  formato: 'academia-superheroes-mate-6';
  versionExportacion: typeof VERSION_EXPORTACION;
  exportadoEn: string;
  perfiles: PerfilAlumno[];
}

export type CodigoError =
  | 'DATOS_INVALIDOS'
  | 'PERFIL_DUPLICADO'
  | 'VERSION_NO_SOPORTADA'
  | 'ALMACEN_NO_DISPONIBLE'
  | 'OPERACION_YA_APLICADA';

export type Resultado<T> =
  | { ok: true; valor: T }
  | { ok: false; codigo: CodigoError; mensaje: string };

const heroes: IdHeroe[] = ['voltix', 'fractia', 'quantor', 'metron', 'geometrix', 'nebula'];
const villanos: Array<[IdVillano, IdZona]> = [
  ['caos-numerico', 'zona-1'],
  ['fraccionador', 'zona-2'],
  ['doctor-descuento', 'zona-3'],
  ['distorsion', 'zona-4'],
  ['poligono-x', 'zona-5'],
  ['senor-entropia', 'zona-6'],
];

export function crearPerfilSintetico(ahora = new Date()): PerfilAlumno {
  const fecha = ahora.toISOString();
  return {
    id: 'perfil-sintetico-s0',
    alias: 'Recluta de prueba',
    avatar: { base: 'heroe', peinado: 'corto', tonoPiel: 2, traje: 'azul' },
    creadoEn: fecha,
    actualizadoEn: fecha,
    versionEsquema: VERSION_ESQUEMA,
    preferencias: {
      idioma: 'es',
      movimientoReducido: false,
      contrasteAlto: false,
      textoGrande: false,
      sonido: false,
    },
    corazones: {
      actuales: 5,
      maximos: 5,
      ultimaRecuperacionEn: fecha,
      perdidaEvitadaFecha: null,
    },
    progresoTemas: {},
    zonasAbiertas: ['zona-1'],
    economia: {
      estrellasSaldo: 0,
      estrellasHistoricas: 0,
      creditosEnergia: 0,
      operacionesAplicadas: [],
    },
    heroeActivo: null,
    heroes: Object.fromEntries(
      heroes.map((id) => [id, { id, reclutado: false, reclutadoEn: null }]),
    ) as Record<IdHeroe, HeroeEstado>,
    villanos: Object.fromEntries(
      villanos.map(([id, zona]) => [
        id,
        { id, zona, derrotado: false, derrotadoEn: null, recompensaAplicada: false, combates: 0 },
      ]),
    ) as Record<IdVillano, VillanoEstado>,
    omega: {
      desbloqueado: false,
      completado: false,
      victoria: false,
      recompensaAplicada: false,
      insigniaOmega: false,
      combates: 0,
      mejorAciertos: 0,
      derrotadoEn: null,
    },
    marcasDiarias: {
      fechaLocal: fecha.slice(0, 10),
      primerRepasoCompletado: false,
      repasosCompletados: 0,
      recompensaQuantorAplicada: false,
      perdidaEvitadaPorGeometrix: false,
    },
    erroresPendientes: [],
    historial: [],
  };
}

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function esPerfil(valor: unknown): valor is PerfilAlumno {
  if (!esObjeto(valor)) return false;
  return (
    typeof valor.id === 'string' &&
    valor.id.length > 0 &&
    typeof valor.alias === 'string' &&
    esObjeto(valor.avatar) &&
    (valor.avatar.base === 'heroe' || valor.avatar.base === 'heroina') &&
    typeof valor.avatar.peinado === 'string' &&
    [1, 2, 3, 4].includes(valor.avatar.tonoPiel as number) &&
    typeof valor.avatar.traje === 'string' &&
    valor.versionEsquema === VERSION_ESQUEMA &&
    esObjeto(valor.preferencias) &&
    esObjeto(valor.corazones) &&
    esObjeto(valor.progresoTemas) &&
    Array.isArray(valor.zonasAbiertas) &&
    esObjeto(valor.economia) &&
    esObjeto(valor.heroes) &&
    (valor.heroeActivo === null || heroes.includes(valor.heroeActivo as IdHeroe)) &&
    esObjeto(valor.villanos) &&
    esObjeto(valor.omega) &&
    typeof valor.omega.victoria === 'boolean' &&
    typeof valor.omega.insigniaOmega === 'boolean' &&
    typeof valor.omega.combates === 'number' &&
    typeof valor.omega.mejorAciertos === 'number' &&
    esObjeto(valor.marcasDiarias) &&
    Array.isArray(valor.erroresPendientes) &&
    valor.erroresPendientes.every((x) => typeof x === 'string') &&
    Array.isArray(valor.historial)
  );
}

export function migrarPerfil(valor: unknown): PerfilAlumno | null {
  if (!esObjeto(valor)) return null;
  const copia = structuredClone(valor) as Record<string, unknown>;
  if (copia.versionEsquema === 1) {
    copia.avatar = { base: 'heroe', peinado: 'corto', tonoPiel: 2, traje: 'azul' };
  }
  const versionOriginal = copia.versionEsquema as number;
  if ([1, 2, 3, 4, 5, 6].includes(versionOriginal)) {
    copia.versionEsquema = VERSION_ESQUEMA;
    if (!Array.isArray(copia.zonasAbiertas)) copia.zonasAbiertas = ['zona-1'];
    if (!Array.isArray(copia.erroresPendientes)) copia.erroresPendientes = [];
    // S5: máximo pasa de 3 a 5 conservando los corazones perdidos.
    if (versionOriginal <= 3 && esObjeto(copia.corazones)) {
      const actuales = typeof copia.corazones.actuales === 'number' ? copia.corazones.actuales : 3;
      const maximos = typeof copia.corazones.maximos === 'number' ? copia.corazones.maximos : 3;
      copia.corazones.maximos = 5;
      copia.corazones.actuales = Math.max(0, Math.min(5, actuales + (5 - maximos)));
    }
    // S6: héroe activo; si no consta reclutado, ninguno.
    const activo = copia.heroeActivo as IdHeroe | null;
    const heroesObj = esObjeto(copia.heroes) ? copia.heroes : {};
    const estadoActivo = activo ? heroesObj[activo] : null;
    copia.heroeActivo =
      activo && heroes.includes(activo) && esObjeto(estadoActivo) && estadoActivo.reclutado === true
        ? activo
        : null;
    // S7: combates por villano; se completa cualquier villano ausente.
    const villanosObj = esObjeto(copia.villanos) ? copia.villanos : {};
    for (const [idVillano, zonaVillano] of villanos) {
      const estado = villanosObj[idVillano];
      if (!esObjeto(estado)) {
        villanosObj[idVillano] = { id: idVillano, zona: zonaVillano, derrotado: false, derrotadoEn: null, recompensaAplicada: false, combates: 0 };
      } else if (typeof estado.combates !== 'number') {
        estado.combates = estado.derrotado === true ? 1 : 0;
      }
    }
    copia.villanos = villanosObj;
    // S8: Omega sin mascota; se conserva victoria/insignia/recompensa previas.
    const omega = esObjeto(copia.omega) ? copia.omega : {};
    const victoria = omega.victoria === true;
    copia.omega = {
      desbloqueado: omega.desbloqueado === true || victoria,
      completado: omega.completado === true || victoria,
      victoria,
      recompensaAplicada: omega.recompensaAplicada === true,
      insigniaOmega: omega.insigniaOmega === true,
      combates: typeof omega.combates === 'number' ? omega.combates : victoria ? 1 : 0,
      mejorAciertos: typeof omega.mejorAciertos === 'number' ? omega.mejorAciertos : victoria ? 30 : 0,
      derrotadoEn: typeof omega.derrotadoEn === 'string' ? omega.derrotadoEn : null,
    };
  }
  return esPerfil(copia) ? (copia as unknown as PerfilAlumno) : null;
}

export function validarExportacion(valor: unknown): Resultado<ExportacionAcademia> {
  if (!esObjeto(valor) || valor.formato !== 'academia-superheroes-mate-6') {
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: 'El formato no es de la Academia.' };
  }
  if (valor.versionExportacion !== VERSION_EXPORTACION) {
    return {
      ok: false,
      codigo: 'VERSION_NO_SOPORTADA',
      mensaje: 'La versión de exportación no está soportada.',
    };
  }
  if (!Array.isArray(valor.perfiles) || !valor.perfiles.every(esPerfil)) {
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: 'Hay perfiles incompletos o inválidos.' };
  }
  const ids = new Set<string>();
  for (const perfil of valor.perfiles) {
    if (ids.has(perfil.id)) {
      return { ok: false, codigo: 'PERFIL_DUPLICADO', mensaje: `Perfil duplicado: ${perfil.id}.` };
    }
    ids.add(perfil.id);
  }
  return { ok: true, valor: valor as unknown as ExportacionAcademia };
}

export function aplicarCreditosIdempotente(
  perfil: PerfilAlumno,
  operacionId: string,
  creditos: number,
): Resultado<PerfilAlumno> {
  if (!operacionId || !Number.isInteger(creditos)) {
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: 'Operación o créditos inválidos.' };
  }
  if (perfil.economia.operacionesAplicadas.includes(operacionId)) {
    return {
      ok: false,
      codigo: 'OPERACION_YA_APLICADA',
      mensaje: 'La recompensa ya estaba aplicada; no se duplica.',
    };
  }
  const copia = structuredClone(perfil);
  copia.economia.creditosEnergia += creditos;
  copia.economia.operacionesAplicadas.push(operacionId);
  copia.actualizadoEn = new Date().toISOString();
  return { ok: true, valor: copia };
}
