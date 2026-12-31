import { ejerciciosDeTema, type Ejercicio } from './ejercicios';
import { heroeActivo } from './heroes';
import type { IdVillano, IdZona, PerfilAlumno } from './modelo';
import { mayoria } from './motor';
import { CREDITOS_POR_ACIERTO, CREDITOS_POR_ACIERTO_REPETIDO } from './progreso';
import { progresoZona, zonaPorId } from './zonas';

export const PREGUNTAS_COMBATE = 10;

export interface Villano {
  id: IdVillano;
  nombre: string;
  zona: IdZona;
  zonaNombre: string;
  icono: string;
  descripcion: string;
}

export const VILLANOS: Villano[] = [
  { id: 'caos-numerico', nombre: 'Caos Numérico', zona: 'zona-1', zonaNombre: 'Centro de Poder Numérico', icono: '🌀', descripcion: 'Desordena los números y la energía del Centro de Poder Numérico.' },
  { id: 'fraccionador', nombre: 'Fraccionador', zona: 'zona-2', zonaNombre: 'Laboratorio de Fracciones', icono: '🧩', descripcion: 'Rompe las fracciones en piezas que no encajan.' },
  { id: 'doctor-descuento', nombre: 'Doctor Descuento', zona: 'zona-3', zonaNombre: 'Centro de Recursos', icono: '🎩', descripcion: 'Esconde porcentajes y recursos tras ofertas tramposas.' },
  { id: 'distorsion', nombre: 'Distorsión', zona: 'zona-4', zonaNombre: 'Estación de Medidas', icono: '📐', descripcion: 'Deforma reglas, relojes y medidas de la Estación.' },
  { id: 'poligono-x', nombre: 'Polígono X', zona: 'zona-5', zonaNombre: 'Laboratorio Geométrico', icono: '⬟', descripcion: 'Tuerce polígonos y ángulos del Laboratorio Geométrico.' },
  { id: 'senor-entropia', nombre: 'Señor Entropía', zona: 'zona-6', zonaNombre: 'Cámara del Desafío Supremo', icono: '🌠', descripcion: 'El villano cósmico de la Cámara del Desafío Supremo.' },
];

export function villanoPorId(id: IdVillano): Villano {
  return VILLANOS.find((v) => v.id === id) ?? VILLANOS[0]!;
}

export function villanoDeZona(zona: IdZona): Villano {
  return VILLANOS.find((v) => v.zona === zona) ?? VILLANOS[0]!;
}

export type EstadoVillano = 'bloqueado' | 'disponible' | 'ganado';

/** Se desbloquea al completar todos los temas de su zona. */
export function estadoVillano(perfil: PerfilAlumno, id: IdVillano): EstadoVillano {
  if (perfil.villanos[id]?.derrotado) return 'ganado';
  const zona = zonaPorId(villanoPorId(id).zona);
  const progreso = progresoZona(perfil, zona);
  return progreso.completados === progreso.total && progreso.total > 0 ? 'disponible' : 'bloqueado';
}

export function villanosGanados(perfil: PerfilAlumno): number {
  return VILLANOS.filter((v) => perfil.villanos[v.id]?.derrotado).length;
}

/**
 * 10 preguntas de la zona, repartidas entre sus temas en orden.
 * Al repetir, rota el arranque según los combates ya jugados.
 */
export function seleccionarCombate(
  perfil: PerfilAlumno,
  id: IdVillano,
  cantidad = PREGUNTAS_COMBATE,
): Ejercicio[] {
  const zona = zonaPorId(villanoPorId(id).zona);
  const porTema = zona.temas.map((t) => ejerciciosDeTema(t.codigo));
  const ordenados: Ejercicio[] = [];
  const maxPorTema = Math.max(0, ...porTema.map((lista) => lista.length));
  for (let ronda = 0; ronda < maxPorTema; ronda += 1) {
    for (const lista of porTema) {
      const ejercicio = lista[ronda];
      if (ejercicio) ordenados.push(ejercicio);
    }
  }
  if (ordenados.length <= cantidad) return ordenados;
  const combates = perfil.villanos[id]?.combates ?? 0;
  const inicio = (combates * cantidad) % ordenados.length;
  return Array.from({ length: cantidad }, (_, i) => ordenados[(inicio + i) % ordenados.length]!);
}

export interface ResultadoCombate {
  total: number;
  aciertos: number;
  ganado: boolean;
  estrellaNueva: boolean;
  creditosGanados: number;
  bonusQuantor: boolean;
  yaGanadoAntes: boolean;
}

/**
 * Cierra el combate: ganar es acertar la mayoría. La primera victoria da
 * 1 estrella una sola vez (idempotente por operación) y de energía por
 * acierto; repetir da créditos reducidos y ninguna estrella nueva.
 * Si el villano sigue bloqueado no se aplica nada.
 */
export function cerrarCombate(
  perfil: PerfilAlumno,
  id: IdVillano,
  total: number,
  aciertos: number,
  intentos: number,
  ahora = new Date(),
): { perfil: PerfilAlumno; resultado: ResultadoCombate } {
  const villano = villanoPorId(id);
  const yaGanadoAntes = Boolean(perfil.villanos[id]?.derrotado);
  const vacio: ResultadoCombate = {
    total, aciertos, ganado: false, estrellaNueva: false,
    creditosGanados: 0, bonusQuantor: false, yaGanadoAntes,
  };
  if (estadoVillano(perfil, id) === 'bloqueado' || total <= 0) {
    return { perfil, resultado: vacio };
  }
  const ganado = aciertos >= mayoria(total);
  const copia = structuredClone(perfil);
  const estado = copia.villanos[id];
  estado.combates = (estado.combates ?? 0) + 1;
  const operacion = `villano-${id}`;
  const estrellaNueva =
    ganado && !yaGanadoAntes && !estado.recompensaAplicada &&
    !copia.economia.operacionesAplicadas.includes(operacion);
  if (ganado && !yaGanadoAntes) {
    estado.derrotado = true;
    estado.derrotadoEn = ahora.toISOString();
  }
  if (estrellaNueva) {
    estado.recompensaAplicada = true;
    copia.economia.operacionesAplicadas.push(operacion);
    copia.economia.estrellasSaldo += 1;
    copia.economia.estrellasHistoricas += 1;
  }
  const bonusQuantor = heroeActivo(copia)?.id === 'quantor';
  const base = aciertos * (yaGanadoAntes ? CREDITOS_POR_ACIERTO_REPETIDO : CREDITOS_POR_ACIERTO);
  const creditosGanados = bonusQuantor ? Math.round(base * 1.5) : base;
  copia.economia.creditosEnergia += creditosGanados;
  copia.historial.push({
    id: crypto.randomUUID(),
    tipo: ganado ? 'villano-ganado' : 'villano-combate',
    fecha: ahora.toISOString(),
    detalle: ganado
      ? `${villano.nombre} derrotado: ${aciertos} de ${total}${estrellaNueva ? ', +1 estrella' : yaGanadoAntes ? ' (repetición, sin estrella nueva)' : ''}, +${creditosGanados} de energía${bonusQuantor ? ' (Quantor +50 %)' : ''} en ${intentos} intentos`
      : `Combate contra ${villano.nombre} sin ganar: ${aciertos} de ${total}, +${creditosGanados} de energía${bonusQuantor ? ' (Quantor +50 %)' : ''} en ${intentos} intentos`,
  });
  copia.actualizadoEn = ahora.toISOString();
  return {
    perfil: copia,
    resultado: { total, aciertos, ganado, estrellaNueva, creditosGanados, bonusQuantor, yaGanadoAntes },
  };
}
