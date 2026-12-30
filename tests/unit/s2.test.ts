import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico, migrarPerfil } from '../../src/dominio/modelo';
import { reiniciarProgreso } from '../../src/dominio/perfiles';
import { FONDO_MAPA_ESCRITORIO, FONDO_MAPA_MOVIL, IMAGENES_ZONA } from '../../src/activos/imagenes-s2';
import { ZONAS, abrirZona, estadoTema, progresoZona, zonaAbierta, zonaPorId } from '../../src/dominio/zonas';

describe('S2 mapa y zonas', () => {
  it('tiene 6 zonas y 54 temas en orden', () => {
    expect(ZONAS).toHaveLength(6);
    expect(ZONAS.flatMap((z) => z.temas)).toHaveLength(54);
    expect(ZONAS[0]?.temas[0]?.codigo).toBe('MAT-01');
    expect(ZONAS[5]?.temas.at(-1)?.codigo).toBe('MAT-54');
  });

  it('primera zona abierta y resto bloqueadas al crear perfil', () => {
    const perfil = crearPerfilSintetico();
    expect(zonaAbierta(perfil, 'zona-1')).toBe(true);
    expect(zonaAbierta(perfil, 'zona-2')).toBe(false);
    expect(perfil.economia.estrellasSaldo).toBe(0);
  });

  it('abrir zona gasta estrellas una sola vez', () => {
    const perfil = crearPerfilSintetico();
    perfil.economia.estrellasSaldo = 10;
    const abierta = abrirZona(perfil, 'zona-2');
    expect(abierta.ok).toBe(true);
    if (!abierta.ok) return;
    expect(abierta.valor.economia.estrellasSaldo).toBe(5);
    expect(zonaAbierta(abierta.valor, 'zona-2')).toBe(true);
    const otra = abrirZona(abierta.valor, 'zona-2');
    expect(otra.ok && otra.valor.economia.estrellasSaldo).toBe(5);
  });

  it('sin saldo no abre y dice cuántas faltan', () => {
    const perfil = crearPerfilSintetico();
    perfil.economia.estrellasSaldo = 3;
    const resultado = abrirZona(perfil, 'zona-2');
    expect(resultado.ok).toBe(false);
    if (!resultado.ok) expect(resultado.mensaje).toContain('faltan 2');
  });

  it('temas en orden y progreso con porcentaje', () => {
    const perfil = crearPerfilSintetico();
    const zona = zonaPorId('zona-1');
    expect(estadoTema(perfil, zona, 0)).toBe('disponible');
    expect(estadoTema(perfil, zona, 1)).toBe('bloqueado');
    perfil.progresoTemas['MAT-01'] = {
      codigoMat: 'MAT-01', estado: 'completado', intentos: 1, aciertos: 1,
      estrellaGanada: true, actualizadoEn: new Date().toISOString(),
    };
    expect(estadoTema(perfil, zona, 0)).toBe('completado');
    expect(estadoTema(perfil, zona, 1)).toBe('disponible');
    expect(progresoZona(perfil, zona)).toEqual({ completados: 1, total: 11, porcentaje: 9 });
  });

  it('migra perfiles S1 y reiniciar cierra zonas y saldo', () => {
    const antiguo = { ...crearPerfilSintetico(), versionEsquema: 2 } as Record<string, unknown>;
    delete antiguo.zonasAbiertas;
    const migrado = migrarPerfil(antiguo);
    expect(migrado?.versionEsquema).toBe(5);
    expect(migrado?.zonasAbiertas).toEqual(['zona-1']);
    const perfil = crearPerfilSintetico();
    perfil.zonasAbiertas = ['zona-1', 'zona-2'];
    perfil.economia.estrellasSaldo = 7;
    const reiniciado = reiniciarProgreso(perfil);
    expect(reiniciado.zonasAbiertas).toEqual(['zona-1']);
    expect(reiniciado.economia.estrellasSaldo).toBe(0);
    expect(reiniciado.alias).toBe(perfil.alias);
  });
});

describe('imágenes S2 integradas', () => {
  it('fondo del mapa y zonas 1-6 tienen WebP (S2 completo 8/8)', () => {
    for (const img of [FONDO_MAPA_ESCRITORIO, FONDO_MAPA_MOVIL, IMAGENES_ZONA['zona-1'], IMAGENES_ZONA['zona-2'], IMAGENES_ZONA['zona-3'], IMAGENES_ZONA['zona-4'], IMAGENES_ZONA['zona-5'], IMAGENES_ZONA['zona-6']]) {
      expect(img.src).toMatch(/^data:image\/webp;base64,/);
    }
    expect([FONDO_MAPA_ESCRITORIO.ancho, FONDO_MAPA_ESCRITORIO.alto]).toEqual([1920, 1080]);
    expect([FONDO_MAPA_MOVIL.ancho, FONDO_MAPA_MOVIL.alto]).toEqual([1080, 1920]);
  });
});
