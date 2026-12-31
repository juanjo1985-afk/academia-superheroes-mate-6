import { describe, expect, it } from 'vitest';
import { EJERCICIOS_REFUERZO } from '../../src/dominio/ejercicios';
import { crearPerfilSintetico, migrarPerfil } from '../../src/dominio/modelo';
import {
  aplicarRecuperacion,
  cerrarRepaso,
  perderCorazon,
  seleccionarRepaso,
} from '../../src/dominio/corazones';
import { FONDO_REPASO_ESCRITORIO, FONDO_REPASO_MOVIL, IMAGEN_CORAZON_LLENO, IMAGEN_CORAZON_RECUPERADO, IMAGEN_CORAZON_VACIO } from '../../src/activos/imagenes-s5';

describe('S5 corazones y repaso', () => {
  it('banco de refuerzo completo: 108 ejercicios NO_VALIDADO', () => {
    expect(EJERCICIOS_REFUERZO).toHaveLength(108);
    expect(new Set(EJERCICIOS_REFUERZO.map((e) => e.id)).size).toBe(108);
  });

  it('pierde 1 corazón en cada fallo y registra el error una vez', () => {
    let perfil = crearPerfilSintetico(new Date('2026-12-30T10:00:00'));
    expect(perfil.corazones).toMatchObject({ actuales: 5, maximos: 5 });
    perfil = perderCorazon(perfil, 'EJ-MAT01-T01', new Date('2026-12-30T10:01:00'));
    perfil = perderCorazon(perfil, 'EJ-MAT01-T01', new Date('2026-12-30T10:02:00'));
    expect(perfil.corazones.actuales).toBe(3);
    expect(perfil.erroresPendientes).toEqual(['EJ-MAT01-T01']);
  });

  it('recupera 1 cada 30 minutos también offline y no supera el máximo', () => {
    const perfil = crearPerfilSintetico(new Date('2026-12-30T10:00:00'));
    perfil.corazones.actuales = 1;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-30T10:00:00').toISOString();
    const dos = aplicarRecuperacion(perfil, new Date('2026-12-30T12:30:00'));
    expect(dos.recuperados).toBe(4);
    expect(dos.perfil.corazones.actuales).toBe(5);
    const lleno = aplicarRecuperacion(dos.perfil, new Date('2026-12-31T12:30:00'));
    expect(lleno.perfil.corazones.actuales).toBe(5);
  });

  it('migra v3 a v4 conservando corazones perdidos', () => {
    const antiguo = crearPerfilSintetico() as unknown as Record<string, unknown>;
    antiguo.versionEsquema = 3;
    antiguo.corazones = {
      actuales: 1, maximos: 3,
      ultimaRecuperacionEn: new Date().toISOString(), perdidaEvitadaFecha: null,
    };
    delete antiguo.erroresPendientes;
    const migrado = migrarPerfil(antiguo);
    expect(migrado?.versionEsquema).toBe(7);
    expect(migrado?.corazones).toMatchObject({ actuales: 3, maximos: 5 });
    expect(migrado?.erroresPendientes).toEqual([]);
  });

  it('repaso: errores propios primero y refuerzo después', () => {
    const perfil = crearPerfilSintetico();
    perfil.erroresPendientes = ['EJ-MAT02-T01'];
    const sesion = seleccionarRepaso(perfil);
    expect(sesion).toHaveLength(5);
    expect(sesion[0]?.id).toBe('EJ-MAT02-T01');
    expect(sesion.slice(1).every((e) => e.id.includes('-R'))).toBe(true);
  });

  it('repaso completo da +1 corazón y 1 estrella una vez al día', () => {
    const perfil = crearPerfilSintetico(new Date('2026-12-30T10:00:00'));
    perfil.corazones.actuales = 0;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-30T11:00:00').toISOString();
    perfil.erroresPendientes = ['EJ-MAT01-T01'];
    const primera = cerrarRepaso(perfil, 5, 5, ['EJ-MAT01-T01'], new Date('2026-12-30T11:00:00'));
    expect(primera.resultado).toMatchObject({
      completado: true, corazonGanado: true, estrellaGanada: true,
    });
    expect(primera.perfil.corazones.actuales).toBe(1);
    expect(primera.perfil.economia.estrellasSaldo).toBe(1);
    expect(primera.perfil.erroresPendientes).toEqual([]);
    const segunda = cerrarRepaso(primera.perfil, 5, 5, [], new Date('2026-12-30T12:00:00'));
    expect(segunda.resultado.recompensaYaDadaHoy).toBe(true);
    expect(segunda.perfil.corazones.actuales).toBe(3); // +2 por tiempo (30 min), no por repaso
    expect(segunda.perfil.economia.estrellasSaldo).toBe(1);
    const otroDia = cerrarRepaso(segunda.perfil, 5, 3, [], new Date('2026-12-31T09:00:00'));
    expect(otroDia.resultado.estrellaGanada).toBe(true);
    expect(otroDia.perfil.economia.estrellasSaldo).toBe(2);
  });

  it('repaso sin mayoría no da recompensa', () => {
    const perfil = crearPerfilSintetico(new Date('2026-12-30T10:00:00'));
    perfil.corazones.actuales = 0;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-30T11:00:00').toISOString();
    const cierre = cerrarRepaso(perfil, 5, 2, [], new Date('2026-12-30T11:00:00'));
    expect(cierre.resultado.completado).toBe(false);
    expect(cierre.perfil.corazones.actuales).toBe(0);
    expect(cierre.perfil.economia.estrellasSaldo).toBe(0);
  });

  it('imágenes S5 completas integradas en WebP', () => {
    for (const img of [IMAGEN_CORAZON_LLENO, IMAGEN_CORAZON_VACIO, IMAGEN_CORAZON_RECUPERADO, FONDO_REPASO_ESCRITORIO, FONDO_REPASO_MOVIL]) {
      expect(img.src).toMatch(/^data:image\/webp;base64,/);
    }
    expect([FONDO_REPASO_ESCRITORIO.ancho, FONDO_REPASO_ESCRITORIO.alto]).toEqual([1920, 1080]);
    expect([FONDO_REPASO_MOVIL.ancho, FONDO_REPASO_MOVIL.alto]).toEqual([1080, 1920]);
  });
});
