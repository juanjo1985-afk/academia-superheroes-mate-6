import { describe, expect, it } from 'vitest';
import { EJERCICIOS, EJERCICIOS_REFUERZO, type Ejercicio } from '../../src/dominio/ejercicios';
import { EXPLICACIONES, NOTA_EXPLICACIONES } from '../../src/dominio/explicaciones';
import { ayudasProgresivas, esCorrecta } from '../../src/dominio/motor';
import { ZONAS } from '../../src/dominio/zonas';
import { COSTE_HEROE_ESTRELLAS } from '../../src/dominio/heroes';
import { crearPerfilSintetico } from '../../src/dominio/modelo';
import { cerrarRepaso } from '../../src/dominio/corazones';
import { AJUSTES_DEFECTO } from '../../src/datos/indexeddb';

const ej = (respuesta: string, enunciado = 'Calcula'): Ejercicio => ({ id: 'x', codigoMat: 'MAT-01', enunciado, opciones: null, respuesta, pista: null });

describe('Sprint P0 psicopedagógico', () => {
  it('54 explicaciones reales con ejemplo, error y nota de validación', () => {
    expect(EXPLICACIONES).toHaveLength(54);
    expect(new Set(EXPLICACIONES.map((e) => e.idea)).size).toBe(54);
    for (const e of EXPLICACIONES) {
      expect(e.ejemplo.length).toBeGreaterThan(20);
      expect(e.errorFrecuente.length).toBeGreaterThan(15);
      expect(e.comprobacion.length).toBeGreaterThan(15);
    }
    expect(NOTA_EXPLICACIONES).toContain('pendiente de validación docente');
  });

  it('440 ayudas específicas, sin plantilla genérica repetida', () => {
    const todos = [...EJERCICIOS, ...EJERCICIOS_REFUERZO];
    expect(todos).toHaveLength(440);
    const conjuntos = todos.map((e) => ayudasProgresivas(e).join('|'));
    expect(new Set(conjuntos).size).toBe(440);
    for (const e of todos) {
      const ayudas = ayudasProgresivas(e);
      expect(ayudas).toHaveLength(3);
      expect(ayudas[0]).toContain(e.codigoMat);
      expect(ayudas.join(' ')).not.toContain('subraya los datos');
      expect(ayudas.join(' ')).not.toContain('números más pequeños y luego aplica los mismos pasos');
    }
  });

  it('corrección tolerante a equivalentes y multipartes', () => {
    expect(esCorrecta(ej('1/2'), 'un medio')).toBe(true);
    expect(esCorrecta(ej('0,5'), '50 %')).toBe(true);
    expect(esCorrecta(ej('50 %'), '0,5')).toBe(true);
    expect(esCorrecta(ej('x = 23'), '23')).toBe(true);
    expect(esCorrecta(ej('Solución. 4 coches'), '4')).toBe(true);
    expect(esCorrecta(ej('3,09 < 3,109 < 3,9', 'Ordena'), '3,09; 3,109; 3,9')).toBe(true);
    expect(esCorrecta(ej('3,09 < 3,109 < 3,9', 'Ordena'), '3,9; 3,109; 3,09')).toBe(false);
    expect(esCorrecta(ej('No: 0,45 < 0,50'), 'no, 0,45 es menor que 0,5')).toBe(true);
    expect(esCorrecta(ej('No: 0,45 < 0,50'), 'sí, 0,45 < 0,5')).toBe(false);
    expect(esCorrecta(ej('6.000 + 40 + 0,2'), '40 + 6000 + 0,20')).toBe(true);
    expect(esCorrecta(ej('Alumnado al azar'), 'al azar, alumnado')).toBe(true);
    expect(esCorrecta(ej('1/2'), '1/3')).toBe(false);
  });

  it('economía inversa solvente sin farmear', () => {
    const costeZonas = ZONAS.reduce((n, z) => n + z.costeEstrellas, 0);
    const costeHeroes = COSTE_HEROE_ESTRELLAS * 6;
    const fuentes = 54 + 6; // temas + villanos, sin repaso diario
    expect(costeZonas + costeHeroes).toBeLessThan(fuentes);
    let saldo = 0;
    ZONAS.forEach((zona, i) => {
      expect(saldo).toBeGreaterThanOrEqual(zona.costeEstrellas);
      saldo -= zona.costeEstrellas;
      saldo += zona.temas.length; // completar la zona
      if (i < 6) saldo -= COSTE_HEROE_ESTRELLAS; // y reclutar su héroe
      expect(saldo).toBeGreaterThan(0);
    });
  });

  it('a 0 corazones el repaso completado siempre desbloquea', () => {
    const perfil = crearPerfilSintetico(new Date('2026-12-31T10:00:00'));
    perfil.corazones.actuales = 0;
    perfil.corazones.ultimaRecuperacionEn = new Date('2026-12-31T10:00:00').toISOString();
    perfil.marcasDiarias.fechaLocal = '2026-12-31';
    perfil.marcasDiarias.primerRepasoCompletado = true;
    perfil.economia.operacionesAplicadas.push('repaso-2026-12-31');
    const cierre = cerrarRepaso(perfil, 5, 3, [], new Date('2026-12-31T10:00:00'));
    expect(cierre.resultado.corazonGanado).toBe(true);
    expect(cierre.perfil.corazones.actuales).toBe(1);
    expect(cierre.resultado.estrellaGanada).toBe(false);
  });

  it('TTS activado por defecto en ajustes sin PIN', () => {
    expect(AJUSTES_DEFECTO.lecturaVoz).toBe(true);
  });
});
