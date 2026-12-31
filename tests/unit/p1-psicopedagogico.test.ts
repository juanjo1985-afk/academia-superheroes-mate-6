import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico } from '../../src/dominio/modelo';
import { cerrarSesion, formatoRespuesta, opcionesPresentadas, tipoApoyoVisual } from '../../src/dominio/motor';
import { EJERCICIOS } from '../../src/dominio/ejercicios';
import { cerrarRepaso, repasosVencidos, resolverError, seleccionarRepaso } from '../../src/dominio/corazones';
import { COSTE_AYUDA_CREDITOS, gastarCreditosAyuda, resumenProgreso } from '../../src/dominio/progreso';
import { nivelOmega } from '../../src/dominio/omega';
import { crearExportacionPerfil } from '../../src/dominio/intercambio';
import { AJUSTES_DEFECTO } from '../../src/datos/indexeddb';

describe('P1 psicopedagógico', () => {
  it('PP-08 completado no es dominado; dominio 80 % primer intento', () => {
    const flojo = cerrarSesion(crearPerfilSintetico(), 'MAT-01', 10, 6, 18, new Date(), 2);
    expect(flojo.resultado).toMatchObject({ completado: true, dominado: false });
    const fuerte = cerrarSesion(flojo.perfil, 'MAT-01', 10, 9, 11, new Date(), 8);
    expect(fuerte.resultado).toMatchObject({ dominado: true, dominadoNuevo: true });
    expect(resumenProgreso(fuerte.perfil).temasDominados).toBe(1);
  });
  it('PP-09 error resuelto reaparece 1-3-7 días', () => {
    const p = crearPerfilSintetico(); p.erroresPendientes = ['EJ-MAT01-T01'];
    const r = resolverError(p, 'EJ-MAT01-T01', new Date('2026-12-31T10:00:00'));
    expect(r.erroresPendientes).toEqual([]);
    expect(r.repasosProgramados).toEqual([{ id: 'EJ-MAT01-T01', fecha: '2027-01-01', etapa: 0 }]);
    expect(repasosVencidos(r, new Date('2027-01-01T09:00:00'))).toEqual(['EJ-MAT01-T01']);
    expect(seleccionarRepaso(r)[0]?.id).toBeDefined();
    const cierre = cerrarRepaso(r, 5, 5, ['EJ-MAT01-T01'], new Date('2027-01-01T10:00:00'));
    expect(cierre.perfil.repasosProgramados?.[0]).toMatchObject({ etapa: 1, fecha: '2027-01-04' });
  });
  it('PP-10 créditos con uso y repetición no devaluada', () => {
    const p = crearPerfilSintetico(); p.economia.creditosEnergia = 50;
    const gasto = gastarCreditosAyuda(p);
    expect(gasto.ok).toBe(true);
    expect(gasto.perfil.economia.creditosEnergia).toBe(50 - COSTE_AYUDA_CREDITOS);
    expect(gastarCreditosAyuda(crearPerfilSintetico()).ok).toBe(false);
  });
  it('PP-07 niveles Omega', () => {
    expect([14, 15, 20, 25, 29, 30].map(nivelOmega)).toEqual(['En camino', 'Bronce', 'Plata', 'Oro', 'Casi perfecto', 'Perfecto']);
  });
  it('PP-13 opciones mezcladas: correcta no siempre B/C', () => {
    const mc = EJERCICIOS.filter((e) => e.opciones);
    expect(mc.length).toBeGreaterThan(0);
    const posiciones = mc.map((e) => opcionesPresentadas(e, 'perfil-x').findIndex((o) => o === e.respuesta || e.respuesta.includes(o)));
    expect(new Set(posiciones).size).toBeGreaterThan(1);
    for (const e of mc) expect([...opcionesPresentadas(e)].sort()).toEqual([...e.opciones!].sort());
  });
  it('PP-14/15 formato y apoyo visual', () => {
    for (const e of EJERCICIOS) expect(formatoRespuesta(e).length).toBeGreaterThan(10);
    expect(tipoApoyoVisual({ id: 'x', codigoMat: 'MAT-12', enunciado: 'Colorea 3/4 de la barra.', opciones: null, respuesta: '3/4', pista: null })).toBe('fraccion');
    expect(tipoApoyoVisual({ id: 'x', codigoMat: 'MAT-31', enunciado: 'Área de un triángulo.', opciones: null, respuesta: '1', pista: null })).toBe('geometria');
  });
  it('PP-12 modo simple por defecto apagado', () => {
    expect(AJUSTES_DEFECTO.modoSimple).toBe(false);
  });
  it('PP-16 PIN alumno nunca se exporta; repasos programados sí', () => {
    const p = crearPerfilSintetico(); p.alias = 'Nova';
    p.pinAlumno = { algoritmo: 'PBKDF2-SHA256', iteraciones: 210000, sal: 'c2Fs', hash: 'aGFzaA==' };
    p.repasosProgramados = [{ id: 'EJ-MAT01-T01', fecha: '2027-01-01', etapa: 0 }];
    p.preferencias.modoSimple = true;
    const exp = crearExportacionPerfil(p);
    expect(exp.ok).toBe(true);
    if (exp.ok) {
      expect(JSON.stringify(exp.valor)).not.toContain('pinAlumno');
      expect(JSON.stringify(exp.valor)).not.toContain('aGFzaA');
      expect(exp.valor.perfil.repasosProgramados).toHaveLength(1);
    }
  });
});
