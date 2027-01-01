import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico, type PerfilAlumno } from '../../src/dominio/modelo';
import { dominioRevelado, equipoRevelado, omegaRevelado, villanosRevelados, zonasCompletadas } from '../../src/dominio/revelacion';
import { ZONAS } from '../../src/dominio/zonas';

function completarZona(perfil: PerfilAlumno, indice: number): void {
  for (const tema of ZONAS[indice]!.temas) {
    perfil.progresoTemas[tema.codigo] = {
      codigoMat: tema.codigo, estado: 'completado', intentos: 10, aciertos: 10,
      estrellaGanada: true, actualizadoEn: new Date().toISOString(),
    };
  }
}

describe('UX-D revelación progresiva', () => {
  it('día 1: sin equipo, villanos, Omega ni dominio fino', () => {
    const p = crearPerfilSintetico();
    expect(equipoRevelado(p)).toBe(false);
    expect(villanosRevelados(p)).toBe(false);
    expect(omegaRevelado(p)).toBe(false);
    expect(dominioRevelado(p)).toBe(false);
    expect(zonasCompletadas(p)).toBe(0);
  });

  it('un tema completado revela dominio, pero no el metajuego', () => {
    const p = crearPerfilSintetico();
    p.progresoTemas['MAT-01'] = {
      codigoMat: 'MAT-01', estado: 'completado', intentos: 6, aciertos: 6,
      estrellaGanada: true, actualizadoEn: new Date().toISOString(),
    };
    expect(dominioRevelado(p)).toBe(true);
    expect(equipoRevelado(p)).toBe(false);
    expect(villanosRevelados(p)).toBe(false);
  });

  it('completar la primera zona revela Equipo y Villanos, no Omega', () => {
    const p = crearPerfilSintetico();
    completarZona(p, 0);
    expect(zonasCompletadas(p)).toBe(1);
    expect(equipoRevelado(p)).toBe(true);
    expect(villanosRevelados(p)).toBe(true);
    expect(omegaRevelado(p)).toBe(false);
  });

  it('completar otra zona sin la primera revela Villanos, no Equipo', () => {
    const p = crearPerfilSintetico();
    completarZona(p, 1);
    expect(villanosRevelados(p)).toBe(true);
    expect(equipoRevelado(p)).toBe(false);
  });

  it('perfil previo con héroe, combate u Omega nunca pierde acceso', () => {
    const conHeroe = crearPerfilSintetico();
    conHeroe.heroes.voltix.reclutado = true;
    expect(equipoRevelado(conHeroe)).toBe(true);

    const conCombate = crearPerfilSintetico();
    conCombate.villanos['caos-numerico'].combates = 1;
    expect(villanosRevelados(conCombate)).toBe(true);

    const conOmega = crearPerfilSintetico();
    conOmega.omega.combates = 1;
    expect(omegaRevelado(conOmega)).toBe(true);
  });

  it('Omega se revela solo con 54 temas y 6 villanos', () => {
    const p = crearPerfilSintetico();
    for (let i = 0; i < ZONAS.length; i += 1) completarZona(p, i);
    expect(omegaRevelado(p)).toBe(false);
    for (const villano of Object.values(p.villanos)) villano.derrotado = true;
    expect(omegaRevelado(p)).toBe(true);
  });
});
