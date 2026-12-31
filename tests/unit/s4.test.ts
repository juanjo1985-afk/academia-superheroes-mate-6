import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico } from '../../src/dominio/modelo';
import { cerrarSesion } from '../../src/dominio/motor';
import { resumenProgreso } from '../../src/dominio/progreso';
import { FONDO_PROGRESO_ESCRITORIO, FONDO_PROGRESO_MOVIL, IMAGEN_CREDITOS, IMAGEN_ZONA_COMPLETADA } from '../../src/activos/imagenes-s4';

describe('S4 progreso y economía', () => {
  it('da 10 créditos por acierto la primera vez', () => {
    const cierre = cerrarSesion(crearPerfilSintetico(), 'MAT-01', 10, 10, 10);
    expect(cierre.resultado.creditosGanados).toBe(100);
    expect(cierre.perfil.economia.creditosEnergia).toBe(100);
  });

  it('repetir da los mismos créditos (P1) y no duplica estrella', () => {
    const primera = cerrarSesion(crearPerfilSintetico(), 'MAT-01', 10, 10, 10);
    const segunda = cerrarSesion(primera.perfil, 'MAT-01', 10, 10, 10);
    expect(segunda.resultado.creditosGanados).toBe(100);
    expect(segunda.resultado.estrellaNueva).toBe(false);
    expect(segunda.perfil.economia.creditosEnergia).toBe(200);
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

  it('imágenes S4 completas integradas en WebP', () => {
    for (const img of [FONDO_PROGRESO_ESCRITORIO, FONDO_PROGRESO_MOVIL, IMAGEN_CREDITOS, IMAGEN_ZONA_COMPLETADA]) {
      expect(img.src).toMatch(/^data:image\/webp;base64,/);
    }
    expect([FONDO_PROGRESO_ESCRITORIO.ancho, FONDO_PROGRESO_ESCRITORIO.alto]).toEqual([1920, 1080]);
    expect([FONDO_PROGRESO_MOVIL.ancho, FONDO_PROGRESO_MOVIL.alto]).toEqual([1080, 1920]);
  });
});
