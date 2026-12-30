import type { PerfilAlumno } from './modelo';
import { ZONAS, progresoZona } from './zonas';

export const CREDITOS_POR_ACIERTO = 10;
export const CREDITOS_POR_ACIERTO_REPETIDO = 2;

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
  };
}
