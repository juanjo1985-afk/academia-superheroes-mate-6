import type { IdHeroe, IdZona, PerfilAlumno, Resultado } from './modelo';

export const COSTE_HEROE_ESTRELLAS = 2;

export interface Heroe {
  id: IdHeroe;
  nombre: string;
  zona: IdZona;
  zonaNombre: string;
  icono: string;
  habilidad: string;
}

export const HEROES: Heroe[] = [
  { id: 'voltix', nombre: 'Voltix', zona: 'zona-1', zonaNombre: 'Centro de Poder Numérico', icono: '⚡', habilidad: 'Máximo 6 corazones mientras sea tu héroe activo.' },
  { id: 'fractia', nombre: 'Fractia', zona: 'zona-2', zonaNombre: 'Laboratorio de Fracciones', icono: '🧩', habilidad: '+2 corazones al completar el primer repaso del día.' },
  { id: 'quantor', nombre: 'Quantor', zona: 'zona-3', zonaNombre: 'Centro de Recursos', icono: '⚖️', habilidad: '+50 % de Créditos de Energía en los retos.' },
  { id: 'metron', nombre: 'Metrón', zona: 'zona-4', zonaNombre: 'Estación de Medidas', icono: '⏱️', habilidad: 'Recuperas 1 corazón cada 45 minutos.' },
  { id: 'geometrix', nombre: 'Geometrix', zona: 'zona-5', zonaNombre: 'Laboratorio Geométrico', icono: '🛡️', habilidad: 'Evita la primera pérdida de corazón de cada día.' },
  { id: 'nebula', nombre: 'Nébula', zona: 'zona-6', zonaNombre: 'Cámara del Desafío Supremo', icono: '🌌', habilidad: 'Pista extra desde el principio de cada pregunta.' },
];

export function heroePorId(id: IdHeroe): Heroe {
  return HEROES.find((h) => h.id === id) ?? HEROES[0]!;
}

export function heroeActivo(perfil: PerfilAlumno): Heroe | null {
  if (!perfil.heroeActivo || !perfil.heroes[perfil.heroeActivo]?.reclutado) return null;
  return heroePorId(perfil.heroeActivo);
}

export function maxCorazones(perfil: PerfilAlumno): number {
  return heroeActivo(perfil)?.id === 'voltix' ? 6 : 5;
}

export function msPorCorazon(perfil: PerfilAlumno): number {
  return (heroeActivo(perfil)?.id === 'metron' ? 45 : 60) * 60 * 1000;
}

/** Recluta por 2 estrellas, una sola vez; idempotente por operación. */
export function reclutarHeroe(
  perfil: PerfilAlumno,
  id: IdHeroe,
  ahora = new Date(),
): Resultado<PerfilAlumno> {
  const heroe = heroePorId(id);
  if (perfil.heroes[id]?.reclutado || perfil.economia.operacionesAplicadas.includes(`heroe-${id}`)) {
    return { ok: false, codigo: 'OPERACION_YA_APLICADA', mensaje: `${heroe.nombre} ya está en tu equipo; no se cobra otra vez.` };
  }
  if (perfil.economia.estrellasSaldo < COSTE_HEROE_ESTRELLAS) {
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: `Necesitas ${COSTE_HEROE_ESTRELLAS} estrellas y tienes ${perfil.economia.estrellasSaldo}.` };
  }
  const copia = structuredClone(perfil);
  copia.economia.estrellasSaldo -= COSTE_HEROE_ESTRELLAS;
  copia.economia.operacionesAplicadas.push(`heroe-${id}`);
  copia.heroes[id] = { id, reclutado: true, reclutadoEn: ahora.toISOString() };
  if (!copia.heroeActivo) copia.heroeActivo = id;
  copia.historial.push({
    id: crypto.randomUUID(), tipo: 'heroe-reclutado', fecha: ahora.toISOString(),
    detalle: `${heroe.nombre} reclutado por ${COSTE_HEROE_ESTRELLAS} estrellas${copia.heroeActivo === id ? ' y activado' : ''}`,
  });
  copia.actualizadoEn = ahora.toISOString();
  return { ok: true, valor: copia };
}

/** Cambia el activo fuera de reto; al dejar Voltix el máximo vuelve a 5. */
export function activarHeroe(
  perfil: PerfilAlumno,
  id: IdHeroe,
  ahora = new Date(),
): Resultado<PerfilAlumno> {
  const heroe = heroePorId(id);
  if (!perfil.heroes[id]?.reclutado) {
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: `Primero recluta a ${heroe.nombre} por ${COSTE_HEROE_ESTRELLAS} estrellas.` };
  }
  if (perfil.heroeActivo === id) return { ok: true, valor: perfil };
  const copia = structuredClone(perfil);
  copia.heroeActivo = id;
  copia.corazones.maximos = maxCorazones(copia);
  copia.corazones.actuales = Math.min(copia.corazones.actuales, copia.corazones.maximos);
  if (copia.corazones.actuales >= copia.corazones.maximos) {
    copia.corazones.ultimaRecuperacionEn = ahora.toISOString();
  }
  copia.historial.push({
    id: crypto.randomUUID(), tipo: 'heroe-activo', fecha: ahora.toISOString(),
    detalle: `${heroe.nombre} es ahora tu héroe activo`,
  });
  copia.actualizadoEn = ahora.toISOString();
  return { ok: true, valor: copia };
}
