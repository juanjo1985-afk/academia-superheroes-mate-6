import { ejerciciosDeTema, type Ejercicio } from './ejercicios';
import type { PerfilAlumno } from './modelo';
import { villanosGanados } from './villanos';
import { ZONAS, progresoZona } from './zonas';

export const PREGUNTAS_OMEGA = 30;
export const PREGUNTAS_POR_ZONA_OMEGA = 5;
export const CREDITOS_PRIMERA_VICTORIA_OMEGA = 150;
export const CREDITOS_REPETICION_OMEGA = 50;
export const OPERACION_OMEGA = 'omega-prime';

export const OMEGA = {
  nombre: 'Omega Prime',
  icono: 'Ω',
  descripcion:
    'El desafío final de la Academia: reúne todo lo aprendido en las 6 zonas. Hay niveles Bronce, Plata, Oro y Casi perfecto con energía; la victoria e insignia son con 30 de 30.',
} as const;

export type EstadoOmega = 'bloqueado' | 'disponible' | 'ganado';

export interface ProgresoOmega {
  temasCompletados: number;
  temasTotal: number;
  villanosGanados: number;
  villanosTotal: number;
}

export function progresoOmega(perfil: PerfilAlumno): ProgresoOmega {
  return {
    temasCompletados: ZONAS.reduce((n, z) => n + progresoZona(perfil, z).completados, 0),
    temasTotal: ZONAS.reduce((n, z) => n + z.temas.length, 0),
    villanosGanados: villanosGanados(perfil),
    villanosTotal: ZONAS.length,
  };
}

/** Se desbloquea al completar los 54 temas y ganar los 6 villanos. */
export function estadoOmega(perfil: PerfilAlumno): EstadoOmega {
  if (perfil.omega.victoria) return 'ganado';
  const progreso = progresoOmega(perfil);
  return progreso.temasCompletados === progreso.temasTotal &&
    progreso.villanosGanados === progreso.villanosTotal
    ? 'disponible'
    : 'bloqueado';
}

/**
 * 30 preguntas del banco bruto NO_VALIDADO: 5 por zona, repartidas entre
 * sus temas en orden. Al repetir rota el arranque de cada zona según los
 * combates ya jugados, manteniendo siempre 5 por zona.
 */
export function seleccionarOmega(perfil: PerfilAlumno): Ejercicio[] {
  const seleccion: Ejercicio[] = [];
  for (const zona of ZONAS) {
    const porTema = zona.temas.map((t) => ejerciciosDeTema(t.codigo));
    const ordenados: Ejercicio[] = [];
    const maxPorTema = Math.max(0, ...porTema.map((lista) => lista.length));
    for (let ronda = 0; ronda < maxPorTema; ronda += 1) {
      for (const lista of porTema) {
        const ejercicio = lista[ronda];
        if (ejercicio) ordenados.push(ejercicio);
      }
    }
    if (ordenados.length <= PREGUNTAS_POR_ZONA_OMEGA) {
      seleccion.push(...ordenados);
      continue;
    }
    const inicio = (perfil.omega.combates * PREGUNTAS_POR_ZONA_OMEGA) % ordenados.length;
    for (let i = 0; i < PREGUNTAS_POR_ZONA_OMEGA; i += 1) {
      seleccion.push(ordenados[(inicio + i) % ordenados.length]!);
    }
  }
  return seleccion;
}

export const NIVELES_OMEGA = [
  { aciertos: 15, nombre: 'Bronce', creditos: 25 },
  { aciertos: 20, nombre: 'Plata', creditos: 25 },
  { aciertos: 25, nombre: 'Oro', creditos: 50 },
  { aciertos: 29, nombre: 'Casi perfecto', creditos: 25 },
] as const;
export function nivelOmega(aciertos: number): string {
  if (aciertos >= 30) return 'Perfecto';
  return [...NIVELES_OMEGA].reverse().find((n) => aciertos >= n.aciertos)?.nombre ?? 'En camino';
}
export interface ResultadoOmega {
  total: number;
  aciertos: number;
  nivel: string;
  ganado: boolean;
  insigniaNueva: boolean;
  creditosGanados: number;
  yaGanadoAntes: boolean;
}

/**
 * Cierra el combate final: ganar es 30 de 30, sin mayoría. Primera
 * victoria: 150 de energía e insignia única, idempotente por operación
 * `omega-prime`, sin mascota. Repetir y volver a hacer 30 de 30 da
 * 50 de energía; cualquier otro resultado no da créditos. La recompensa
 * es fija: Quantor no la altera. Si sigue bloqueado no se aplica nada.
 */
export function cerrarOmega(
  perfil: PerfilAlumno,
  total: number,
  aciertos: number,
  intentos: number,
  ahora = new Date(),
): { perfil: PerfilAlumno; resultado: ResultadoOmega } {
  const yaGanadoAntes = perfil.omega.victoria;
  const vacio: ResultadoOmega = {
    total, aciertos, nivel: nivelOmega(aciertos), ganado: false, insigniaNueva: false, creditosGanados: 0, yaGanadoAntes,
  };
  if (estadoOmega(perfil) === 'bloqueado' || total !== PREGUNTAS_OMEGA) {
    return { perfil, resultado: vacio };
  }
  const ganado = aciertos === PREGUNTAS_OMEGA;
  const copia = structuredClone(perfil);
  copia.omega.desbloqueado = true;
  copia.omega.completado = true;
  copia.omega.combates += 1;
  copia.omega.mejorAciertos = Math.max(copia.omega.mejorAciertos, aciertos);
  let insigniaNueva = false;
  let creditosGanados = 0;
  if (ganado && !yaGanadoAntes) {
    copia.omega.victoria = true;
    copia.omega.derrotadoEn = ahora.toISOString();
    if (!copia.omega.recompensaAplicada && !copia.economia.operacionesAplicadas.includes(OPERACION_OMEGA)) {
      insigniaNueva = !copia.omega.insigniaOmega;
      copia.omega.insigniaOmega = true;
      copia.omega.recompensaAplicada = true;
      copia.economia.operacionesAplicadas.push(OPERACION_OMEGA);
      creditosGanados = CREDITOS_PRIMERA_VICTORIA_OMEGA;
    } else {
      copia.omega.insigniaOmega = true;
      copia.omega.recompensaAplicada = true;
    }
  } else if (ganado && yaGanadoAntes) {
    creditosGanados = CREDITOS_REPETICION_OMEGA;
  } else if (!yaGanadoAntes) {
    // P1 PP-07: niveles con créditos al cruzarlos por primera vez;
    // la victoria e insignia siguen siendo solo 30/30 (decisión de Juanjo).
    for (const nivel of NIVELES_OMEGA) {
      const op = `omega-nivel-${nivel.aciertos}`;
      if (aciertos >= nivel.aciertos && !copia.economia.operacionesAplicadas.includes(op)) {
        copia.economia.operacionesAplicadas.push(op);
        creditosGanados += nivel.creditos;
      }
    }
    // Si luego llega el 30/30, el total de niveles+victoria no supera el premio pleno acumulado de forma abusiva:
    // se mantiene como reconocimiento del camino (máx. 125 por niveles + 150 de victoria, una sola vez).
  }
  copia.economia.creditosEnergia += creditosGanados;
  copia.historial.push({
    id: crypto.randomUUID(),
    tipo: ganado ? 'omega-ganado' : 'omega-combate',
    fecha: ahora.toISOString(),
    detalle: ganado
      ? yaGanadoAntes
        ? `Omega Prime derrotado otra vez: ${aciertos} de ${total}, +${creditosGanados} de energía en ${intentos} intentos`
        : `Omega Prime derrotado: ${aciertos} de ${total}, insignia Omega y +${creditosGanados} de energía en ${intentos} intentos`
      : `Combate contra Omega Prime nivel ${nivelOmega(aciertos)}: ${aciertos} de ${total}, +${creditosGanados} de energía (la victoria e insignia son con 30 de 30) en ${intentos} intentos`,
  });
  copia.actualizadoEn = ahora.toISOString();
  return {
    perfil: copia,
    resultado: { total, aciertos, nivel: nivelOmega(aciertos), ganado, insigniaNueva, creditosGanados, yaGanadoAntes },
  };
}
