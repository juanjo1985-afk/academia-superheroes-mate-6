import type { PerfilAlumno } from './modelo';
import { estadoOmega } from './omega';
import { ZONAS, progresoZona } from './zonas';

/**
 * UX-11 revelación progresiva del metajuego (decisión de Juanjo, 31 dic 2026).
 * Día 1: mapa, ejercicios, corazones y progreso simple. Equipo al completar
 * la primera zona, Villanos al cerrar alguna zona y Omega al desbloquearlo.
 * Un perfil que ya reclutó héroes, combatió o jugó contra Omega (p. ej.
 * importado o de sprints anteriores) nunca pierde el acceso a lo ya usado.
 */

export function zonasCompletadas(perfil: PerfilAlumno): number {
  return ZONAS.filter((zona) => {
    const progreso = progresoZona(perfil, zona);
    return progreso.total > 0 && progreso.completados === progreso.total;
  }).length;
}

export function primeraZonaCompletada(perfil: PerfilAlumno): boolean {
  const primera = ZONAS[0];
  if (!primera) return false;
  const progreso = progresoZona(perfil, primera);
  return progreso.total > 0 && progreso.completados === progreso.total;
}

export function equipoRevelado(perfil: PerfilAlumno): boolean {
  return (
    primeraZonaCompletada(perfil) ||
    perfil.heroeActivo !== null ||
    Object.values(perfil.heroes).some((heroe) => heroe.reclutado)
  );
}

export function villanosRevelados(perfil: PerfilAlumno): boolean {
  return (
    zonasCompletadas(perfil) > 0 ||
    Object.values(perfil.villanos).some((villano) => villano.derrotado || villano.combates > 0)
  );
}

export function omegaRevelado(perfil: PerfilAlumno): boolean {
  return estadoOmega(perfil) !== 'bloqueado' || perfil.omega.combates > 0 || perfil.omega.insigniaOmega;
}

/** El dominio fino se presenta cuando ya hay algún tema completado. */
export function dominioRevelado(perfil: PerfilAlumno): boolean {
  return Object.values(perfil.progresoTemas).some((tema) => tema.estado === 'completado');
}
