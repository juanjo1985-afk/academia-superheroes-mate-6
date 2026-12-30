import { EJERCICIOS_REFUERZO, ejercicioPorId, type Ejercicio } from './ejercicios';
import type { PerfilAlumno } from './modelo';
import { mayoria } from './motor';

export const MAX_CORAZONES = 5;
export const MS_POR_CORAZON = 60 * 60 * 1000;
export const PREGUNTAS_REPASO = 5;

export function fechaLocal(ahora = new Date()): string {
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

/** Recupera 1 corazón por cada 60 min transcurridos, también con la web cerrada. */
export function aplicarRecuperacion(
  perfil: PerfilAlumno,
  ahora = new Date(),
): { perfil: PerfilAlumno; recuperados: number } {
  const copia = structuredClone(perfil);
  copia.corazones.maximos = MAX_CORAZONES;
  copia.corazones.actuales = Math.max(0, Math.min(MAX_CORAZONES, copia.corazones.actuales));
  if (copia.corazones.actuales >= MAX_CORAZONES) {
    copia.corazones.ultimaRecuperacionEn = ahora.toISOString();
    return { perfil: copia, recuperados: 0 };
  }
  const desde = Date.parse(copia.corazones.ultimaRecuperacionEn);
  if (!Number.isFinite(desde) || ahora.getTime() <= desde) return { perfil: copia, recuperados: 0 };
  const posibles = Math.floor((ahora.getTime() - desde) / MS_POR_CORAZON);
  const recuperados = Math.min(posibles, MAX_CORAZONES - copia.corazones.actuales);
  if (recuperados <= 0) return { perfil: copia, recuperados: 0 };
  copia.corazones.actuales += recuperados;
  copia.corazones.ultimaRecuperacionEn =
    copia.corazones.actuales >= MAX_CORAZONES
      ? ahora.toISOString()
      : new Date(desde + recuperados * MS_POR_CORAZON).toISOString();
  copia.historial.push({
    id: crypto.randomUUID(),
    tipo: 'corazones-recuperados',
    fecha: ahora.toISOString(),
    detalle: `+${recuperados} corazón(es) por tiempo de espera`,
  });
  copia.actualizadoEn = ahora.toISOString();
  return { perfil: copia, recuperados };
}

export function minutosParaSiguienteCorazon(perfil: PerfilAlumno, ahora = new Date()): number | null {
  if (perfil.corazones.actuales >= MAX_CORAZONES) return null;
  const desde = Date.parse(perfil.corazones.ultimaRecuperacionEn);
  if (!Number.isFinite(desde)) return 60;
  const restante = desde + MS_POR_CORAZON - ahora.getTime();
  return Math.max(1, Math.ceil(restante / 60000));
}

/** Pierde 1 corazón por fallo y registra el ejercicio como error pendiente. */
export function perderCorazon(
  perfil: PerfilAlumno,
  ejercicioId: string,
  ahora = new Date(),
): PerfilAlumno {
  const copia = aplicarRecuperacion(perfil, ahora).perfil;
  if (copia.corazones.actuales > 0) {
    if (copia.corazones.actuales === MAX_CORAZONES) {
      copia.corazones.ultimaRecuperacionEn = ahora.toISOString();
    }
    copia.corazones.actuales -= 1;
    copia.historial.push({
      id: crypto.randomUUID(),
      tipo: 'corazon-perdido',
      fecha: ahora.toISOString(),
      detalle: `−1 corazón por fallo en ${ejercicioId}; quedan ${copia.corazones.actuales}`,
    });
  }
  if (!copia.erroresPendientes.includes(ejercicioId)) copia.erroresPendientes.push(ejercicioId);
  copia.actualizadoEn = ahora.toISOString();
  return copia;
}

export function resolverError(perfil: PerfilAlumno, ejercicioId: string): PerfilAlumno {
  if (!perfil.erroresPendientes.includes(ejercicioId)) return perfil;
  const copia = structuredClone(perfil);
  copia.erroresPendientes = copia.erroresPendientes.filter((id) => id !== ejercicioId);
  copia.actualizadoEn = new Date().toISOString();
  return copia;
}

/**
 * Sesión de repaso: primero errores propios, después refuerzo de temas con
 * progreso o errores y por último refuerzo en orden del banco. Determinista.
 */
export function seleccionarRepaso(perfil: PerfilAlumno, cantidad = PREGUNTAS_REPASO): Ejercicio[] {
  const elegidos: Ejercicio[] = [];
  const vistos = new Set<string>();
  const anadir = (e: Ejercicio | undefined) => {
    if (e && !vistos.has(e.id) && elegidos.length < cantidad) {
      vistos.add(e.id);
      elegidos.push(e);
    }
  };
  for (const id of perfil.erroresPendientes) anadir(ejercicioPorId(id));
  const temasConActividad = new Set<string>([
    ...Object.keys(perfil.progresoTemas),
    ...perfil.erroresPendientes.map((id) => ejercicioPorId(id)?.codigoMat ?? ''),
  ]);
  for (const e of EJERCICIOS_REFUERZO) if (temasConActividad.has(e.codigoMat)) anadir(e);
  // Rotación por repasos ya hechos para no repetir siempre el mismo arranque.
  const inicio = (perfil.marcasDiarias.repasosCompletados * cantidad) % EJERCICIOS_REFUERZO.length;
  for (let i = 0; i < EJERCICIOS_REFUERZO.length && elegidos.length < cantidad; i += 1) {
    anadir(EJERCICIOS_REFUERZO[(inicio + i) % EJERCICIOS_REFUERZO.length]);
  }
  return elegidos;
}

export interface ResultadoRepaso {
  total: number;
  aciertos: number;
  completado: boolean;
  corazonGanado: boolean;
  estrellaGanada: boolean;
  recompensaYaDadaHoy: boolean;
}

/**
 * Completa el repaso acertando la mayoría. La primera vez al día da
 * +1 corazón (hasta el máximo) y 1 estrella; idempotente por fecha local.
 */
export function cerrarRepaso(
  perfil: PerfilAlumno,
  total: number,
  aciertos: number,
  resueltos: string[],
  ahora = new Date(),
): { perfil: PerfilAlumno; resultado: ResultadoRepaso } {
  const copia = aplicarRecuperacion(perfil, ahora).perfil;
  const hoy = fechaLocal(ahora);
  if (copia.marcasDiarias.fechaLocal !== hoy) {
    copia.marcasDiarias = {
      fechaLocal: hoy,
      primerRepasoCompletado: false,
      repasosCompletados: 0,
      recompensaQuantorAplicada: false,
      perdidaEvitadaPorGeometrix: false,
    };
  }
  copia.erroresPendientes = copia.erroresPendientes.filter((id) => !resueltos.includes(id));
  const completado = total > 0 && aciertos >= mayoria(total);
  const operacion = `repaso-${hoy}`;
  const yaDada =
    copia.marcasDiarias.primerRepasoCompletado ||
    copia.economia.operacionesAplicadas.includes(operacion);
  let corazonGanado = false;
  let estrellaGanada = false;
  if (completado) {
    copia.marcasDiarias.repasosCompletados += 1;
    if (!yaDada) {
      copia.marcasDiarias.primerRepasoCompletado = true;
      copia.economia.operacionesAplicadas.push(operacion);
      estrellaGanada = true;
      copia.economia.estrellasSaldo += 1;
      copia.economia.estrellasHistoricas += 1;
      if (copia.corazones.actuales < MAX_CORAZONES) {
        copia.corazones.actuales += 1;
        corazonGanado = true;
        if (copia.corazones.actuales >= MAX_CORAZONES) {
          copia.corazones.ultimaRecuperacionEn = ahora.toISOString();
        }
      }
      copia.historial.push({
        id: crypto.randomUUID(),
        tipo: 'repaso-completado',
        fecha: ahora.toISOString(),
        detalle: `Repaso completo: ${corazonGanado ? '+1 corazón y ' : ''}+1 estrella`,
      });
    } else {
      copia.historial.push({
        id: crypto.randomUUID(),
        tipo: 'repaso-completado',
        fecha: ahora.toISOString(),
        detalle: 'Repaso completo; recompensa diaria ya dada hoy',
      });
    }
  }
  copia.actualizadoEn = ahora.toISOString();
  return {
    perfil: copia,
    resultado: {
      total,
      aciertos,
      completado,
      corazonGanado,
      estrellaGanada,
      recompensaYaDadaHoy: completado && yaDada,
    },
  };
}
