import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico } from '../../src/dominio/modelo';
import { cerrarSesion } from '../../src/dominio/motor';
import { resumenProgreso } from '../../src/dominio/progreso';

describe('S4 progreso y economía', () => {
  it('da 10 créditos por acierto la primera vez', () => {
    const cierre = cerrarSesion(crearPerfilSintetico(), 'MAT-01', 10, 10, 10);
    expect(cierre.resultado.creditosGanados).toBe(100);
    expect(cierre.perfil.economia.creditosEnergia).toBe(100);
  });

  it('repetir da créditos reducidos y no duplica estrella', () => {
    const primera = cerrarSesion(crearPerfilSintetico(), 'MAT-01', 10, 10, 10);
    const segunda = cerrarSesion(primera.perfil, 'MAT-01', 10, 10, 10);
    expect(segunda.resultado.creditosGanados).toBe(20);
    expect(segunda.resultado.estrellaNueva).toBe(false);
    expect(segunda.perfil.economia.creditosEnergia).toBe(120);
    expect(segunda.perfil.economia.estrellasSaldo).toBe(1);
  });

  it('resumen de progreso coherente', () => {
    const cierre = cerrarSesion(crearPerfilSintetico(), 'MAT-01', 10, 6, 12);
    const r = resumenProgreso(cierre.perfil);
    expect(r).toMatchObject({
      temasCompletados: 1, temasTotal: 54, porcentaje: 2,
      zonasAbiertas: 1, zonasCompletadas: 0,
      estrellasSaldo: 1, estrellasHistoricas: 1, creditosEnergia: 60,
    });
  });
});
