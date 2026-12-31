import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico, migrarPerfil, type IdHeroe, type PerfilAlumno } from '../../src/dominio/modelo';
import { HEROES, activarHeroe, heroeActivo, reclutarHeroe } from '../../src/dominio/heroes';
import { aplicarRecuperacion, cerrarRepaso, perderCorazonConResultado } from '../../src/dominio/corazones';
import { ayudasConHeroe, cerrarSesion } from '../../src/dominio/motor';
import { ejercicioPorId } from '../../src/dominio/ejercicios';
import { FONDO_EQUIPO_ESCRITORIO, FONDO_EQUIPO_MOVIL, IMAGENES_HEROE } from '../../src/activos/imagenes-s6';

function conHeroe(id: IdHeroe, ahora = new Date('2026-12-30T10:00:00')): PerfilAlumno {
  const perfil = crearPerfilSintetico(ahora);
  perfil.economia.estrellasSaldo = 10;
  const r = reclutarHeroe(perfil, id, ahora);
  if (!r.ok) throw new Error(r.mensaje);
  return r.valor;
}

describe('S6 héroes y habilidades', () => {
  it('catálogo 6 héroes ligados a zonas e imágenes pendientes', () => {
    expect(HEROES.map((h) => h.nombre)).toEqual(['Voltix', 'Fractia', 'Quantor', 'Metrón', 'Geometrix', 'Nébula']);
    expect(HEROES.map((h) => h.zona)).toEqual(['zona-1', 'zona-2', 'zona-3', 'zona-4', 'zona-5', 'zona-6']);
    for (const h of HEROES) expect(IMAGENES_HEROE[h.id]).toMatchObject({ ancho: 1024, alto: 1536 });
    expect(IMAGENES_HEROE.voltix.src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGENES_HEROE.fractia.src).toMatch(/^data:image\/webp;base64,/);
    expect(FONDO_EQUIPO_ESCRITORIO).toMatchObject({ ancho: 1920, alto: 1080 });
    expect(FONDO_EQUIPO_ESCRITORIO.src).toMatch(/^data:image\/webp;base64,/);
    expect(FONDO_EQUIPO_MOVIL).toMatchObject({ ancho: 1080, alto: 1920, src: null });
  });

  it('recluta por 2 estrellas, idempotente, y activa el primero', () => {
    const perfil = crearPerfilSintetico();
    perfil.economia.estrellasSaldo = 1;
    expect(reclutarHeroe(perfil, 'voltix').ok).toBe(false);
    perfil.economia.estrellasSaldo = 5;
    const r = reclutarHeroe(perfil, 'voltix');
    expect(r.ok && r.valor.economia.estrellasSaldo).toBe(3);
    expect(r.ok && heroeActivo(r.valor)?.id).toBe('voltix');
    expect(r.ok && reclutarHeroe(r.valor, 'voltix').ok).toBe(false);
    expect(r.ok && r.valor.historial.at(-1)?.detalle).toContain('reclutado por 2 estrellas');
  });

  it('migra v4 a v7 sin héroe activo y conserva reclutado válido', () => {
    const antiguo = crearPerfilSintetico() as unknown as Record<string, unknown>;
    antiguo.versionEsquema = 4;
    delete antiguo.heroeActivo;
    expect(migrarPerfil(antiguo)).toMatchObject({ versionEsquema: 7, heroeActivo: null });
    const conActivo = conHeroe('nebula') as unknown as Record<string, unknown>;
    conActivo.versionEsquema = 4;
    expect(migrarPerfil(conActivo)?.heroeActivo).toBe('nebula');
  });

  it('Voltix máximo 6 y al cambiar se recorta a 5', () => {
    let perfil = conHeroe('voltix');
    perfil.corazones.actuales = 5;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-30T10:00:00').toISOString();
    perfil = aplicarRecuperacion(perfil, new Date('2026-12-30T11:00:00')).perfil;
    expect(perfil.corazones).toMatchObject({ actuales: 6, maximos: 6 });
    perfil.economia.estrellasSaldo = 5;
    const reclutado = reclutarHeroe(perfil, 'quantor');
    if (!reclutado.ok) throw new Error(reclutado.mensaje);
    const cambiado = activarHeroe(reclutado.valor, 'quantor');
    expect(cambiado.ok && cambiado.valor.corazones).toMatchObject({ actuales: 5, maximos: 5 });
  });

  it('Fractia da +2 en primer repaso diario y no duplica', () => {
    const perfil = conHeroe('fractia');
    perfil.corazones.actuales = 1;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-30T10:00:00').toISOString();
    const primera = cerrarRepaso(perfil, 5, 5, [], new Date('2026-12-30T10:00:00'));
    expect(primera.resultado.corazonesGanados).toBe(2);
    expect(primera.perfil.corazones.actuales).toBe(3);
    const segunda = cerrarRepaso(primera.perfil, 5, 5, [], new Date('2026-12-30T10:30:00'));
    expect(segunda.resultado.corazonesGanados).toBe(0);
    expect(segunda.perfil.corazones.actuales).toBe(3);
  });

  it('Quantor +50 % créditos también en repetición', () => {
    const perfil = conHeroe('quantor');
    const cierre = cerrarSesion(perfil, 'MAT-01', 10, 10, 10);
    expect(cierre.resultado).toMatchObject({ creditosGanados: 150, bonusQuantor: true });
    const repetido = cerrarSesion(cierre.perfil, 'MAT-01', 10, 10, 10);
    expect(repetido.resultado.creditosGanados).toBe(30);
  });

  it('Metrón recupera cada 45 minutos', () => {
    const perfil = conHeroe('metron');
    perfil.corazones.actuales = 3;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-30T10:00:00').toISOString();
    expect(aplicarRecuperacion(perfil, new Date('2026-12-30T10:44:00')).recuperados).toBe(0);
    expect(aplicarRecuperacion(perfil, new Date('2026-12-30T10:45:00')).recuperados).toBe(1);
  });

  it('Geometrix evita solo la primera pérdida del día', () => {
    const perfil = conHeroe('geometrix');
    const primera = perderCorazonConResultado(perfil, 'EJ-MAT01-T01', new Date('2026-12-30T10:00:00'));
    expect(primera.perdidaEvitada).toBe(true);
    expect(primera.perfil.corazones.actuales).toBe(5);
    expect(primera.perfil.erroresPendientes).toContain('EJ-MAT01-T01');
    const segunda = perderCorazonConResultado(primera.perfil, 'EJ-MAT01-T02', new Date('2026-12-30T10:01:00'));
    expect(segunda.perdidaEvitada).toBe(false);
    expect(segunda.perfil.corazones.actuales).toBe(4);
    const otroDia = perderCorazonConResultado(segunda.perfil, 'EJ-MAT01-T03', new Date('2026-12-31T10:00:00'));
    expect(otroDia.perdidaEvitada).toBe(true);
  });

  it('Nébula añade pista extra al principio', () => {
    const ejercicio = ejercicioPorId('EJ-MAT01-T01')!;
    expect(ayudasConHeroe(crearPerfilSintetico(), ejercicio)).toHaveLength(3);
    const ayudas = ayudasConHeroe(conHeroe('nebula'), ejercicio);
    expect(ayudas).toHaveLength(4);
    expect(ayudas[0]).toContain('Pista extra de Nébula');
  });
});
