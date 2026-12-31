import { EJERCICIOS_REFUERZO, ejercicioPorId, type Ejercicio } from './ejercicios';
import type { PerfilAlumno } from './modelo';
import { heroeActivo, maxCorazones, msPorCorazon } from './heroes';
import { mayoria } from './motor';

export const MAX_CORAZONES = 5;
export const MS_POR_CORAZON = 30 * 60 * 1000;
export { maxCorazones, msPorCorazon };
export const PREGUNTAS_REPASO = 5;

export function fechaLocal(ahora = new Date()): string {
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

/** Recupera 1 corazón por cada 30 min transcurridos, también con la web cerrada. */
export function aplicarRecuperacion(
  perfil: PerfilAlumno,
  ahora = new Date(),
): { perfil: PerfilAlumno; recuperados: number } {
  const copia = structuredClone(perfil);
  const maximo = maxCorazones(copia);
  const intervalo = msPorCorazon(copia);
  copia.corazones.maximos = maximo;
  copia.corazones.actuales = Math.max(0, Math.min(maximo, copia.corazones.actuales));
  if (copia.corazones.actuales >= maximo) {
    copia.corazones.ultimaRecuperacionEn = ahora.toISOString();
    return { perfil: copia, recuperados: 0 };
  }
  const desde = Date.parse(copia.corazones.ultimaRecuperacionEn);
  if (!Number.isFinite(desde) || ahora.getTime() <= desde) return { perfil: copia, recuperados: 0 };
  const posibles = Math.floor((ahora.getTime() - desde) / intervalo);
  const recuperados = Math.min(posibles, maximo - copia.corazones.actuales);
  if (recuperados <= 0) return { perfil: copia, recuperados: 0 };
  copia.corazones.actuales += recuperados;
  copia.corazones.ultimaRecuperacionEn =
    copia.corazones.actuales >= maximo
      ? ahora.toISOString()
      : new Date(desde + recuperados * intervalo).toISOString();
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
  if (perfil.corazones.actuales >= maxCorazones(perfil)) return null;
  const desde = Date.parse(perfil.corazones.ultimaRecuperacionEn);
  if (!Number.isFinite(desde)) return Math.round(msPorCorazon(perfil) / 60000);
  const restante = desde + msPorCorazon(perfil) - ahora.getTime();
  return Math.max(1, Math.ceil(restante / 60000));
}

export interface ResultadoPerdida { perfil: PerfilAlumno; perdidaEvitada: boolean; }

/** Pierde 1 corazón por fallo; Geometrix activo evita la primera del día. */
export function perderCorazonConResultado(
  perfil: PerfilAlumno,
  ejercicioId: string,
  ahora = new Date(),
): ResultadoPerdida {
  const copia = aplicarRecuperacion(perfil, ahora).perfil;
  const hoy = fechaLocal(ahora);
  if (copia.marcasDiarias.fechaLocal !== hoy) {
    copia.marcasDiarias = { ...copia.marcasDiarias, fechaLocal: hoy, primerRepasoCompletado: false, repasosCompletados: 0, recompensaQuantorAplicada: false, perdidaEvitadaPorGeometrix: false };
  }
  let perdidaEvitada = false;
  if (heroeActivo(copia)?.id === 'geometrix' && !copia.marcasDiarias.perdidaEvitadaPorGeometrix && copia.corazones.perdidaEvitadaFecha !== hoy) {
    perdidaEvitada = true;
    copia.marcasDiarias.perdidaEvitadaPorGeometrix = true;
    copia.corazones.perdidaEvitadaFecha = hoy;
    copia.historial.push({ id: crypto.randomUUID(), tipo: 'perdida-evitada-geometrix', fecha: ahora.toISOString(), detalle: `Geometrix evitó perder 1 corazón por fallo en ${ejercicioId}` });
  } else if (copia.corazones.actuales > 0) {
    if (copia.corazones.actuales === maxCorazones(copia)) {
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
  return { perfil: copia, perdidaEvitada };
}

export function perderCorazon(perfil: PerfilAlumno, ejercicioId: string, ahora = new Date()): PerfilAlumno {
  return perderCorazonConResultado(perfil, ejercicioId, ahora).perfil;
}

export const DIAS_REPASO_ESPACIADO = [1, 3, 7] as const;
function fechaMasDias(ahora: Date, dias: number): string {
  const f = new Date(ahora); f.setDate(f.getDate() + dias); return fechaLocal(f);
}
/** P1 PP-09: al resolver, el error reaparece espaciado 1-3-7 días. */
export function resolverError(perfil: PerfilAlumno, ejercicioId: string, ahora = new Date()): PerfilAlumno {
  if (!perfil.erroresPendientes.includes(ejercicioId)) return perfil;
  const copia = structuredClone(perfil);
  copia.erroresPendientes = copia.erroresPendientes.filter((id) => id !== ejercicioId);
  copia.repasosProgramados = [...(copia.repasosProgramados ?? []).filter((x) => x.id !== ejercicioId),
    { id: ejercicioId, fecha: fechaMasDias(ahora, DIAS_REPASO_ESPACIADO[0]), etapa: 0 }];
  copia.actualizadoEn = ahora.toISOString();
  return copia;
}
export function repasosVencidos(perfil: PerfilAlumno, ahora = new Date()): string[] {
  const hoy = fechaLocal(ahora);
  return (perfil.repasosProgramados ?? []).filter((x) => x.fecha <= hoy).map((x) => x.id);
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
  for (const id of repasosVencidos(perfil)) anadir(ejercicioPorId(id));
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
  corazonesGanados: number;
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
  // Avanza la etapa espaciada de los resueltos que venían programados.
  copia.repasosProgramados = (copia.repasosProgramados ?? []).flatMap((x) => {
    if (!resueltos.includes(x.id)) return [x];
    const siguiente = x.etapa + 1;
    return siguiente >= DIAS_REPASO_ESPACIADO.length ? [] :
      [{ ...x, etapa: siguiente, fecha: fechaMasDias(ahora, DIAS_REPASO_ESPACIADO[siguiente]!) }];
  });
  for (const id of resueltos) {
    if (!(copia.repasosProgramados ?? []).some((x) => x.id === id) && perfil.erroresPendientes.includes(id)) {
      copia.repasosProgramados = [...(copia.repasosProgramados ?? []), { id, fecha: fechaMasDias(ahora, 1), etapa: 0 }];
    }
  }
  const completado = total > 0 && aciertos >= mayoria(total);
  const operacion = `repaso-${hoy}`;
  const yaDada =
    copia.marcasDiarias.primerRepasoCompletado ||
    copia.economia.operacionesAplicadas.includes(operacion);
  let corazonGanado = false;
  let corazonesGanados = 0;
  let estrellaGanada = false;
  if (completado) {
    copia.marcasDiarias.repasosCompletados += 1;
    // P0: a 0 corazones, completar el repaso siempre desbloquea (+1),
    // aunque la recompensa diaria de estrella ya se hubiera dado.
    if (yaDada && copia.corazones.actuales === 0) {
      copia.corazones.actuales = 1;
      corazonGanado = true;
      corazonesGanados = 1;
      copia.historial.push({
        id: crypto.randomUUID(),
        tipo: 'repaso-desbloqueo',
        fecha: ahora.toISOString(),
        detalle: 'Repaso completo a 0 corazones: +1 corazón para poder seguir',
      });
    }
    if (!yaDada) {
      copia.marcasDiarias.primerRepasoCompletado = true;
      copia.economia.operacionesAplicadas.push(operacion);
      estrellaGanada = true;
      copia.economia.estrellasSaldo += 1;
      copia.economia.estrellasHistoricas += 1;
      const premio = heroeActivo(copia)?.id === 'fractia' ? 2 : 1;
      corazonesGanados = Math.min(premio, Math.max(0, maxCorazones(copia) - copia.corazones.actuales));
      if (corazonesGanados > 0) {
        copia.corazones.actuales += corazonesGanados;
        corazonGanado = true;
        if (copia.corazones.actuales >= maxCorazones(copia)) {
          copia.corazones.ultimaRecuperacionEn = ahora.toISOString();
        }
      }
      copia.historial.push({
        id: crypto.randomUUID(),
        tipo: 'repaso-completado',
        fecha: ahora.toISOString(),
        detalle: `Repaso completo: ${corazonGanado ? `+${corazonesGanados} corazón(es) y ` : ''}+1 estrella`,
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
      corazonesGanados,
      estrellaGanada,
      recompensaYaDadaHoy: completado && yaDada,
    },
  };
}
