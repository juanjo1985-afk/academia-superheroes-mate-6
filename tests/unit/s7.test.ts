import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico, migrarPerfil, type PerfilAlumno } from '../../src/dominio/modelo';
import {
  PREGUNTAS_COMBATE, VILLANOS, cerrarCombate, estadoVillano,
  seleccionarCombate, villanoDeZona, villanosGanados,
} from '../../src/dominio/villanos';
import { ZONAS } from '../../src/dominio/zonas';
import { reclutarHeroe } from '../../src/dominio/heroes';
import { FONDO_VILLANOS_ESCRITORIO, FONDO_VILLANOS_MOVIL, IMAGENES_VILLANO } from '../../src/activos/imagenes-s7';

function completarZona(perfil: PerfilAlumno, zonaId: string): PerfilAlumno {
  const zona = ZONAS.find((z) => z.id === zonaId)!;
  for (const tema of zona.temas) {
    perfil.progresoTemas[tema.codigo] = {
      codigoMat: tema.codigo, estado: 'completado', intentos: 10, aciertos: 10,
      estrellaGanada: true, actualizadoEn: new Date().toISOString(),
    };
  }
  if (!perfil.zonasAbiertas.includes(zona.id)) perfil.zonasAbiertas.push(zona.id);
  return perfil;
}

describe('S7 villanos', () => {
  it('catálogo 6 villanos ligados a zonas e imágenes pendientes', () => {
    expect(VILLANOS.map((v) => v.nombre)).toEqual([
      'Caos Numérico', 'Fraccionador', 'Doctor Descuento',
      'Distorsión', 'Polígono X', 'Señor Entropía',
    ]);
    expect(VILLANOS.map((v) => v.zona)).toEqual(['zona-1', 'zona-2', 'zona-3', 'zona-4', 'zona-5', 'zona-6']);
    expect(villanoDeZona('zona-4').id).toBe('distorsion');
    expect(IMAGENES_VILLANO['caos-numerico'].src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGENES_VILLANO.fraccionador.src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGENES_VILLANO['doctor-descuento'].src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGENES_VILLANO.distorsion.src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGENES_VILLANO['poligono-x'].src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGENES_VILLANO['senor-entropia'].src).toMatch(/^data:image\/webp;base64,/);
    expect(FONDO_VILLANOS_ESCRITORIO).toMatchObject({ ancho: 960, alto: 540 });
    expect(FONDO_VILLANOS_ESCRITORIO.src).toMatch(/^data:image\/webp;base64,/);
    expect(FONDO_VILLANOS_MOVIL).toMatchObject({ ancho: 756, alto: 1344 });
    expect(FONDO_VILLANOS_MOVIL.src).toMatch(/^data:image\/webp;base64,/);
  });

  it('bloqueado hasta completar todos los temas de la zona', () => {
    const perfil = crearPerfilSintetico();
    expect(estadoVillano(perfil, 'caos-numerico')).toBe('bloqueado');
    completarZona(perfil, 'zona-1');
    expect(estadoVillano(perfil, 'caos-numerico')).toBe('disponible');
    expect(estadoVillano(perfil, 'fraccionador')).toBe('bloqueado');
    // Cerrar un combate bloqueado no aplica nada.
    const cierre = cerrarCombate(perfil, 'fraccionador', 10, 10, 10);
    expect(cierre.resultado.ganado).toBe(false);
    expect(cierre.perfil.economia.estrellasSaldo).toBe(perfil.economia.estrellasSaldo);
    expect(cierre.perfil.villanos.fraccionador.combates).toBe(0);
  });

  it('combate de 10 preguntas repartidas entre temas de la zona', () => {
    const perfil = completarZona(crearPerfilSintetico(), 'zona-1');
    const combate = seleccionarCombate(perfil, 'caos-numerico');
    expect(combate).toHaveLength(PREGUNTAS_COMBATE);
    expect(new Set(combate.map((e) => e.id)).size).toBe(10);
    expect(combate.map((e) => e.codigoMat)).toEqual([
      'MAT-01', 'MAT-02', 'MAT-03', 'MAT-04', 'MAT-05',
      'MAT-06', 'MAT-07', 'MAT-08', 'MAT-09', 'MAT-10',
    ]);
    // Al repetir rota el arranque.
    perfil.villanos['caos-numerico'].combates = 1;
    const repetido = seleccionarCombate(perfil, 'caos-numerico');
    expect(repetido[0]?.id).not.toBe(combate[0]?.id);
  });

  it('ganar por mayoría da 1 estrella una vez y créditos por acierto', () => {
    const perfil = completarZona(crearPerfilSintetico(), 'zona-1');
    const sinMayoria = cerrarCombate(perfil, 'caos-numerico', 10, 5, 15);
    expect(sinMayoria.resultado).toMatchObject({ ganado: false, estrellaNueva: false, creditosGanados: 50 });
    expect(estadoVillano(sinMayoria.perfil, 'caos-numerico')).toBe('disponible');

    const victoria = cerrarCombate(sinMayoria.perfil, 'caos-numerico', 10, 6, 12);
    expect(victoria.resultado).toMatchObject({ ganado: true, estrellaNueva: true, creditosGanados: 60 });
    expect(victoria.perfil.economia.estrellasSaldo).toBe(1);
    expect(victoria.perfil.economia.estrellasHistoricas).toBe(1);
    expect(estadoVillano(victoria.perfil, 'caos-numerico')).toBe('ganado');
    expect(villanosGanados(victoria.perfil)).toBe(1);
    expect(victoria.perfil.historial.at(-1)?.detalle).toContain('Caos Numérico derrotado');
  });

  it('repetir da los mismos créditos (P1) sin estrella nueva, idempotente', () => {
    const perfil = completarZona(crearPerfilSintetico(), 'zona-1');
    const victoria = cerrarCombate(perfil, 'caos-numerico', 10, 10, 10);
    expect(victoria.resultado.creditosGanados).toBe(100);
    const repeticion = cerrarCombate(victoria.perfil, 'caos-numerico', 10, 10, 10);
    expect(repeticion.resultado).toMatchObject({ ganado: true, estrellaNueva: false, creditosGanados: 100, yaGanadoAntes: true });
    expect(repeticion.perfil.economia.estrellasSaldo).toBe(1);
    expect(repeticion.perfil.villanos['caos-numerico'].combates).toBe(2);
    expect(repeticion.perfil.economia.operacionesAplicadas.filter((o) => o === 'villano-caos-numerico')).toHaveLength(1);
  });

  it('Quantor activo da +50 % también en combate', () => {
    let perfil = completarZona(crearPerfilSintetico(), 'zona-3');
    perfil.economia.estrellasSaldo = 2;
    const reclutado = reclutarHeroe(perfil, 'quantor');
    if (!reclutado.ok) throw new Error(reclutado.mensaje);
    perfil = reclutado.valor;
    const cierre = cerrarCombate(perfil, 'doctor-descuento', 10, 10, 10);
    expect(cierre.resultado).toMatchObject({ ganado: true, creditosGanados: 150, bonusQuantor: true });
  });

  it('migra v5 a v7 añadiendo combates y conserva derrotado', () => {
    const antiguo = completarZona(crearPerfilSintetico(), 'zona-1') as unknown as Record<string, unknown>;
    antiguo.versionEsquema = 5;
    const villanos = antiguo.villanos as Record<string, Record<string, unknown>>;
    for (const estado of Object.values(villanos)) delete estado.combates;
    villanos['caos-numerico']!.derrotado = true;
    const migrado = migrarPerfil(antiguo);
    expect(migrado?.versionEsquema).toBe(7);
    expect(migrado?.villanos['caos-numerico']).toMatchObject({ derrotado: true, combates: 1 });
    expect(migrado?.villanos.fraccionador.combates).toBe(0);
    expect(migrado && estadoVillano(migrado, 'caos-numerico')).toBe('ganado');
  });
});
