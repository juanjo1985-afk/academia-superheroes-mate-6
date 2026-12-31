import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico, migrarPerfil, type PerfilAlumno } from '../../src/dominio/modelo';
import {
  CREDITOS_PRIMERA_VICTORIA_OMEGA, CREDITOS_REPETICION_OMEGA, PREGUNTAS_OMEGA,
  cerrarOmega, estadoOmega, progresoOmega, seleccionarOmega,
} from '../../src/dominio/omega';
import { ZONAS } from '../../src/dominio/zonas';
import { reclutarHeroe } from '../../src/dominio/heroes';
import {
  FONDO_OMEGA_ESCRITORIO, FONDO_OMEGA_MOVIL, IMAGEN_INSIGNIA_OMEGA, IMAGEN_OMEGA, IMAGEN_OMEGA_DANADO, IMAGEN_OMEGA_DERROTADO,
} from '../../src/activos/imagenes-s8';

function completarTodo(perfil: PerfilAlumno): PerfilAlumno {
  for (const zona of ZONAS) {
    for (const tema of zona.temas) {
      perfil.progresoTemas[tema.codigo] = {
        codigoMat: tema.codigo, estado: 'completado', intentos: 10, aciertos: 10,
        estrellaGanada: true, actualizadoEn: new Date().toISOString(),
      };
    }
    if (!perfil.zonasAbiertas.includes(zona.id)) perfil.zonasAbiertas.push(zona.id);
    const villano = Object.values(perfil.villanos).find((v) => v.zona === zona.id)!;
    villano.derrotado = true;
    villano.combates = 1;
  }
  return perfil;
}

describe('S8 Omega Prime', () => {
  it('imágenes S8 integradas con tamaños objetivo', () => {
    expect(IMAGEN_OMEGA).toMatchObject({ archivo: 'omega-prime.webp', ancho: 1024, alto: 1536 }); expect(IMAGEN_OMEGA.src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGEN_OMEGA_DANADO).toMatchObject({ archivo: 'omega-prime-danado.webp', ancho: 1024, alto: 1536 }); expect(IMAGEN_OMEGA_DANADO.src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGEN_OMEGA_DERROTADO).toMatchObject({ archivo: 'omega-prime-derrotado.webp', ancho: 1024, alto: 1536 }); expect(IMAGEN_OMEGA_DERROTADO.src).toMatch(/^data:image\/webp;base64,/);
    expect(IMAGEN_INSIGNIA_OMEGA).toMatchObject({ archivo: 'insignia-omega.webp', ancho: 800, alto: 800 }); expect(IMAGEN_INSIGNIA_OMEGA.src).toMatch(/^data:image\/webp;base64,/);
    expect(FONDO_OMEGA_ESCRITORIO).toMatchObject({ archivo: 'fondo-omega-escritorio.webp', ancho: 1920, alto: 1080 }); expect(FONDO_OMEGA_ESCRITORIO.src).toMatch(/^data:image\/webp;base64,/);
    expect(FONDO_OMEGA_MOVIL).toMatchObject({ archivo: 'fondo-omega-movil.webp', ancho: 1080, alto: 1920 }); expect(FONDO_OMEGA_MOVIL.src).toMatch(/^data:image\/webp;base64,/);
  });

  it('bloqueado hasta completar 54 temas y 6 villanos', () => {
    const perfil = crearPerfilSintetico();
    expect(estadoOmega(perfil)).toBe('bloqueado');
    expect(progresoOmega(perfil)).toMatchObject({ temasCompletados: 0, temasTotal: 54, villanosGanados: 0, villanosTotal: 6 });
    // Cerrar bloqueado no aplica nada.
    const cierre = cerrarOmega(perfil, 30, 30, 30);
    expect(cierre.resultado.ganado).toBe(false);
    expect(cierre.perfil.omega.combates).toBe(0);
    expect(cierre.perfil.economia.creditosEnergia).toBe(0);

    // 54 temas sin villanos sigue bloqueado; y al revés también.
    const soloTemas = completarTodo(crearPerfilSintetico());
    for (const v of Object.values(soloTemas.villanos)) v.derrotado = false;
    expect(estadoOmega(soloTemas)).toBe('bloqueado');
    const soloVillanos = completarTodo(crearPerfilSintetico());
    soloVillanos.progresoTemas = {};
    expect(estadoOmega(soloVillanos)).toBe('bloqueado');

    expect(estadoOmega(completarTodo(crearPerfilSintetico()))).toBe('disponible');
  });

  it('30 preguntas, 5 por zona, sin repetir ejercicio; rota al repetir', () => {
    const perfil = completarTodo(crearPerfilSintetico());
    const seleccion = seleccionarOmega(perfil);
    expect(seleccion).toHaveLength(PREGUNTAS_OMEGA);
    expect(new Set(seleccion.map((e) => e.id)).size).toBe(30);
    for (const [indice, zona] of ZONAS.entries()) {
      const codigos = new Set(zona.temas.map((t) => t.codigo));
      const bloque = seleccion.slice(indice * 5, indice * 5 + 5);
      expect(bloque).toHaveLength(5);
      for (const e of bloque) expect(codigos.has(e.codigoMat)).toBe(true);
    }
    perfil.omega.combates = 1;
    const repetida = seleccionarOmega(perfil);
    expect(repetida).toHaveLength(30);
    expect(repetida[0]?.id).not.toBe(seleccion[0]?.id);
    expect(new Set(repetida.map((e) => e.id)).size).toBe(30);
  });

  it('solo se gana con 30 de 30; 29 da nivel Casi perfecto y créditos, sin insignia', () => {
    const perfil = completarTodo(crearPerfilSintetico());
    const casi = cerrarOmega(perfil, 30, 29, 35);
    expect(casi.resultado).toMatchObject({ ganado: false, insigniaNueva: false, nivel: 'Casi perfecto', creditosGanados: 125 });
    expect(casi.perfil.omega).toMatchObject({ victoria: false, insigniaOmega: false, combates: 1, mejorAciertos: 29 });
    expect(estadoOmega(casi.perfil)).toBe('disponible');
  });

  it('primera victoria: 150 créditos e insignia única idempotente, sin mascota', () => {
    const perfil = completarTodo(crearPerfilSintetico());
    const victoria = cerrarOmega(perfil, 30, 30, 32);
    expect(victoria.resultado).toMatchObject({
      ganado: true, insigniaNueva: true, creditosGanados: CREDITOS_PRIMERA_VICTORIA_OMEGA, yaGanadoAntes: false,
    });
    expect(victoria.perfil.economia.creditosEnergia).toBe(150);
    expect(victoria.perfil.omega).toMatchObject({ victoria: true, insigniaOmega: true, recompensaAplicada: true, mejorAciertos: 30 });
    expect(victoria.perfil.omega).not.toHaveProperty('mascotaHolografica');
    expect(estadoOmega(victoria.perfil)).toBe('ganado');
    expect(victoria.perfil.historial.at(-1)?.detalle).toContain('Omega Prime derrotado');
    expect(victoria.perfil.economia.operacionesAplicadas.filter((o) => o === 'omega-prime')).toHaveLength(1);
  });

  it('repetir 30 de 30 da 50 créditos; repetir sin 30 da 0', () => {
    const perfil = completarTodo(crearPerfilSintetico());
    const victoria = cerrarOmega(perfil, 30, 30, 30);
    const repeticion = cerrarOmega(victoria.perfil, 30, 30, 31);
    expect(repeticion.resultado).toMatchObject({
      ganado: true, insigniaNueva: false, creditosGanados: CREDITOS_REPETICION_OMEGA, yaGanadoAntes: true,
    });
    expect(repeticion.perfil.economia.creditosEnergia).toBe(200);
    const sinPleno = cerrarOmega(repeticion.perfil, 30, 28, 40);
    expect(sinPleno.resultado).toMatchObject({ ganado: false, creditosGanados: 0 });
    expect(sinPleno.perfil.economia.creditosEnergia).toBe(200);
    expect(sinPleno.perfil.omega.combates).toBe(3);
    expect(estadoOmega(sinPleno.perfil)).toBe('ganado');
  });

  it('Quantor no altera la recompensa fija de Omega', () => {
    let perfil = completarTodo(crearPerfilSintetico());
    perfil.economia.estrellasSaldo = 2;
    const reclutado = reclutarHeroe(perfil, 'quantor');
    if (!reclutado.ok) throw new Error(reclutado.mensaje);
    perfil = reclutado.valor;
    const cierre = cerrarOmega(perfil, 30, 30, 30);
    expect(cierre.resultado.creditosGanados).toBe(150);
  });

  it('migra v6 a v7: Omega sin mascota, conserva victoria e insignia', () => {
    const antiguo = completarTodo(crearPerfilSintetico()) as unknown as Record<string, unknown>;
    antiguo.versionEsquema = 6;
    antiguo.omega = {
      desbloqueado: true, misionActual: 6, respuestasPorMision: [[], [], [], [], [], []],
      completado: true, victoria: true, recompensaAplicada: true,
      insigniaOmega: true, mascotaHolografica: true,
    };
    const migrado = migrarPerfil(antiguo);
    expect(migrado?.versionEsquema).toBe(7);
    expect(migrado?.omega).toMatchObject({ victoria: true, insigniaOmega: true, combates: 1, mejorAciertos: 30 });
    expect(migrado?.omega).not.toHaveProperty('mascotaHolografica');
    expect(migrado && estadoOmega(migrado)).toBe('ganado');
  });
});
