import type { Ejercicio } from './ejercicios';
import type { PerfilAlumno } from './modelo';
import { CREDITOS_POR_ACIERTO, CREDITOS_POR_ACIERTO_REPETIDO } from './progreso';
import { heroeActivo } from './heroes';

export const MAX_INTENTOS = 3;

export function normalizarRespuesta(texto: string): string {
  return texto
    .trim()
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^[a-d]\)\s*/, '')
    .replace(/\s+/g, ' ')
    .replace(/[.;:]$/, '');
}

function numero(texto: string): number | null {
  const limpio = normalizarRespuesta(texto)
    .replace(/\s*(%|€|euros?|cm|mm|km|kg|ml|min|°|m|g|l|h|s)$/, '')
    .replace(/\.(?=\d{3}(\D|$))/g, '')
    .replace(',', '.')
    .trim();
  if (!/^-?\d+(\.\d+)?$/.test(limpio)) return null;
  const valor = Number(limpio);
  return Number.isFinite(valor) ? valor : null;
}

function fraccion(texto: string): number | null {
  const m = normalizarRespuesta(texto).match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (!m || Number(m[2]) === 0) return null;
  return Number(m[1]) / Number(m[2]);
}

/**
 * Corrección tolerante: texto normalizado sin acentos ni mayúsculas,
 * equivalencia numérica con coma o punto decimal y fracciones equivalentes.
 * Tolerancia por ejercicio pendiente de validación docente.
 */
export function esCorrecta(ejercicio: Ejercicio, respuestaAlumno: string): boolean {
  if (!respuestaAlumno.trim()) return false;
  if (normalizarRespuesta(respuestaAlumno) === normalizarRespuesta(ejercicio.respuesta)) return true;
  const a = numero(respuestaAlumno) ?? fraccion(respuestaAlumno);
  const b = numero(ejercicio.respuesta) ?? fraccion(ejercicio.respuesta);
  if (a !== null && b !== null) return Math.abs(a - b) < 1e-9;
  return false;
}

/** Nébula activa añade una pista extra al principio. */
export function ayudasConHeroe(perfil: PerfilAlumno, ejercicio: Ejercicio): string[] {
  const base = ayudasProgresivas(ejercicio);
  if (heroeActivo(perfil)?.id !== 'nebula') return base;
  return ['Pista extra de Nébula: di en voz alta qué dato conoces, qué te piden y qué operación conecta ambos.', ...base];
}

export function ayudasProgresivas(ejercicio: Ejercicio): string[] {
  const pista = ejercicio.pista?.trim();
  return [
    pista ? `Pista suave: ${pista}` : 'Pista suave: lee el enunciado despacio y subraya los datos.',
    'Pista fuerte: escribe qué te piden y qué operación o idea del tema encaja con esos datos.',
    'Ejemplo guiado: resuelve primero un caso parecido con números más pequeños y luego aplica los mismos pasos.',
  ];
}

export interface ResultadoSesion {
  total: number;
  aciertos: number;
  completado: boolean;
  estrellaNueva: boolean;
  creditosGanados: number;
  bonusQuantor: boolean;
}

export function mayoria(total: number): number {
  return Math.floor(total / 2) + 1;
}

/** Cierra la sesión: completa si acierta la mayoría y da 1 estrella una sola vez. */
export function cerrarSesion(
  perfil: PerfilAlumno,
  codigoMat: string,
  total: number,
  aciertos: number,
  intentos: number,
  ahora = new Date(),
): { perfil: PerfilAlumno; resultado: ResultadoSesion } {
  const completado = aciertos >= mayoria(total);
  const copia = structuredClone(perfil);
  const anterior = copia.progresoTemas[codigoMat];
  const yaCompletado = anterior?.estado === 'completado';
  const estrellaNueva = completado && !anterior?.estrellaGanada;
  copia.progresoTemas[codigoMat] = {
    codigoMat,
    estado: completado || yaCompletado ? 'completado' : 'en-curso',
    intentos: (anterior?.intentos ?? 0) + intentos,
    aciertos: (anterior?.aciertos ?? 0) + aciertos,
    estrellaGanada: Boolean(anterior?.estrellaGanada || estrellaNueva),
    actualizadoEn: ahora.toISOString(),
  };
  if (estrellaNueva) {
    copia.economia.estrellasSaldo += 1;
    copia.economia.estrellasHistoricas += 1;
    copia.historial.push({
      id: crypto.randomUUID(),
      tipo: 'estrella-tema',
      fecha: ahora.toISOString(),
      detalle: `1 estrella por completar ${codigoMat}`,
    });
  }
  const bonusQuantor = heroeActivo(copia)?.id === 'quantor';
  const baseCreditos = aciertos * (yaCompletado ? CREDITOS_POR_ACIERTO_REPETIDO : CREDITOS_POR_ACIERTO);
  const creditosGanados = bonusQuantor ? Math.round(baseCreditos * 1.5) : baseCreditos;
  copia.economia.creditosEnergia += creditosGanados;
  if (creditosGanados > 0) {
    copia.historial.push({
      id: crypto.randomUUID(),
      tipo: 'creditos-tema',
      fecha: ahora.toISOString(),
      detalle: `${creditosGanados} créditos por ${codigoMat}${yaCompletado ? ' (repetición)' : ''}${bonusQuantor ? ' (Quantor +50 %)' : ''}`,
    });
  }
  copia.actualizadoEn = ahora.toISOString();
  return { perfil: copia, resultado: { total, aciertos, completado, estrellaNueva, creditosGanados, bonusQuantor } };
}
