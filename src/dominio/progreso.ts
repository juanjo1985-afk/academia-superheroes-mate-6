import type { PerfilAlumno } from './modelo';
import { ZONAS, progresoZona } from './zonas';

export const CREDITOS_POR_ACIERTO = 10;
export const CREDITOS_POR_ACIERTO_REPETIDO = 10; // P1: repetir no se devalúa
export const COSTE_AYUDA_CREDITOS = 20;

export interface ResumenProgreso {
  temasCompletados: number;
  temasTotal: number;
  porcentaje: number;
  zonasAbiertas: number;
  zonasCompletadas: number;
  estrellasSaldo: number;
  estrellasHistoricas: number;
  creditosEnergia: number;
  villanosGanados: number;
  temasDominados: number;
}

export function resumenProgreso(perfil: PerfilAlumno): ResumenProgreso {
  const temasTotal = ZONAS.reduce((n, z) => n + z.temas.length, 0);
  const temasCompletados = ZONAS.reduce(
    (n, z) => n + z.temas.filter((t) => perfil.progresoTemas[t.codigo]?.estado === 'completado').length,
    0,
  );
  return {
    temasCompletados,
    temasTotal,
    porcentaje: temasTotal ? Math.round((temasCompletados / temasTotal) * 100) : 0,
    zonasAbiertas: perfil.zonasAbiertas.length,
    zonasCompletadas: ZONAS.filter((z) => progresoZona(perfil, z).porcentaje === 100).length,
    estrellasSaldo: perfil.economia.estrellasSaldo,
    estrellasHistoricas: perfil.economia.estrellasHistoricas,
    creditosEnergia: perfil.economia.creditosEnergia,
    villanosGanados: Object.values(perfil.villanos).filter((v) => v.derrotado).length,
    temasDominados: Object.values(perfil.progresoTemas).filter((t) => t.dominado).length,
  };
}

/** P1: los créditos tienen uso de aprendizaje (ayuda extra), no solo se acumulan. */
export function gastarCreditosAyuda(perfil: PerfilAlumno, ahora = new Date()): { perfil: PerfilAlumno; ok: boolean; mensaje: string } {
  if (perfil.economia.creditosEnergia < COSTE_AYUDA_CREDITOS) {
    return { perfil, ok: false, mensaje: `Necesitas ${COSTE_AYUDA_CREDITOS} de energía para la ayuda extra y tienes ${perfil.economia.creditosEnergia}.` };
  }
  const copia = structuredClone(perfil);
  copia.economia.creditosEnergia -= COSTE_AYUDA_CREDITOS;
  copia.historial.push({ id: crypto.randomUUID(), tipo: 'creditos-ayuda', fecha: ahora.toISOString(), detalle: `-${COSTE_AYUDA_CREDITOS} de energía por ayuda extra de aprendizaje` });
  copia.actualizadoEn = ahora.toISOString();
  return { perfil: copia, ok: true, mensaje: 'Ayuda extra desbloqueada con energía.' };
}
