import { describe, expect, it } from 'vitest';
import { EJERCICIOS, EJERCICIOS_REFUERZO, ejerciciosDeTema, type Ejercicio } from '../../src/dominio/ejercicios';
import { esCorrecta, explicacionBreveSolucion, valoresNumericos } from '../../src/dominio/motor';

const ej = (respuesta: string): Ejercicio => ({ id: 'x', codigoMat: 'MAT-01', enunciado: 'Calcula', opciones: null, respuesta, pista: null });

describe('Paquete PDF equipo: solo lo útil no hecho', () => {
  it('acepta miles sin separador, con punto y con espacio', () => {
    for (const forma of ['7000', '7.000', '7 000']) {
      expect(esCorrecta(ej('7.000'), forma)).toBe(true);
      expect(valoresNumericos(forma)).toEqual([7000]);
    }
    expect(valoresNumericos('47 305')).toEqual([47305]);
    expect(esCorrecta(ej('7 000'), '7000')).toBe(true);
  });

  it('banco sin «..» final, sin prefijo Solución y con mayúscula inicial', () => {
    for (const e of [...EJERCICIOS, ...EJERCICIOS_REFUERZO]) {
      expect(e.enunciado).not.toMatch(/(?<!\.)\.\.$/);
      expect(e.respuesta).not.toMatch(/(?<!\.)\.\.$/);
      expect(e.respuesta.toLowerCase()).not.toMatch(/^solución\./);
      expect(e.enunciado[0]).not.toMatch(/[a-záéíóúñ]/);
    }
  });

  it('probabilidad de MAT-48 reclasificada a MAT-49 conservando ID', () => {
    expect(ejerciciosDeTema('MAT-48')).toHaveLength(3);
    expect(ejerciciosDeTema('MAT-49')).toHaveLength(13);
    const movidos = EJERCICIOS.filter((e) => /^EJ-MAT48-T0[4-8]$/.test(e.id));
    expect(movidos).toHaveLength(5);
    expect(movidos.every((e) => e.codigoMat === 'MAT-49')).toBe(true);
    expect(EJERCICIOS).toHaveLength(332);
  });

  it('explicación breve al revelar la solución', () => {
    const texto = explicacionBreveSolucion(ej('7.000'));
    expect(texto).toContain('Por qué:');
    expect(texto).toContain('Comprobación:');
  });
});
