import { describe, expect, it } from 'vitest';
import { EJERCICIOS, ejerciciosDeTema, type Ejercicio } from '../../src/dominio/ejercicios';
import { crearPerfilSintetico } from '../../src/dominio/modelo';
import { ayudasProgresivas, cerrarSesion, esCorrecta, mayoria } from '../../src/dominio/motor';
import { FONDO_RETO_ESCRITORIO, FONDO_RETO_MOVIL, IMAGEN_ACIERTO, IMAGEN_FALLO, IMAGEN_TEMA_COMPLETADO } from '../../src/activos/imagenes-s3';

const base: Ejercicio = {
  id: 'prueba', codigoMat: 'MAT-01', enunciado: '¿Cuánto es 1/2?',
  opciones: null, respuesta: '0,5', pista: 'Piensa en mitades.',
};

describe('S3 motor matemático', () => {
  it('carga 332 ejercicios de tema y 54 temas con ejercicios', () => {
    expect(EJERCICIOS).toHaveLength(332);
    expect(new Set(EJERCICIOS.map((e) => e.codigoMat)).size).toBe(54);
    expect(ejerciciosDeTema('MAT-01')).toHaveLength(10);
  });

  it('corrige con tolerancia numérica, fracciones y texto normalizado', () => {
    expect(esCorrecta(base, '0.5')).toBe(true);
    expect(esCorrecta(base, '1/2')).toBe(true);
    expect(esCorrecta(base, '2/4')).toBe(true);
    expect(esCorrecta(base, '0,6')).toBe(false);
    expect(esCorrecta({ ...base, respuesta: '7.000' }, '7000')).toBe(true);
    expect(esCorrecta({ ...base, respuesta: 'B) Alumnado al azar' }, 'alumnado al azar')).toBe(true);
    expect(esCorrecta(base, '')).toBe(false);
  });

  it('ayuda progresiva en tres niveles', () => {
    const ayudas = ayudasProgresivas(base);
    expect(ayudas).toHaveLength(3);
    expect(ayudas[1]).toContain('mitades');
  });

  it('completa acertando la mayoría y da 1 estrella una sola vez', () => {
    expect(mayoria(10)).toBe(6);
    const perfil = crearPerfilSintetico();
    const cierre = cerrarSesion(perfil, 'MAT-01', 10, 6, 12);
    expect(cierre.resultado).toMatchObject({ completado: true, estrellaNueva: true });
    expect(cierre.perfil.economia.estrellasSaldo).toBe(1);
    expect(cierre.perfil.progresoTemas['MAT-01']?.estado).toBe('completado');
    const otra = cerrarSesion(cierre.perfil, 'MAT-01', 10, 10, 10);
    expect(otra.resultado.estrellaNueva).toBe(false);
    expect(otra.perfil.economia.estrellasSaldo).toBe(1);
  });

  it('sin mayoría no completa ni da estrella', () => {
    const perfil = crearPerfilSintetico();
    const cierre = cerrarSesion(perfil, 'MAT-01', 10, 5, 20);
    expect(cierre.resultado.completado).toBe(false);
    expect(cierre.perfil.economia.estrellasSaldo).toBe(0);
    expect(cierre.perfil.progresoTemas['MAT-01']?.estado).toBe('en-curso');
  });

  it('imágenes S3 completas integradas en WebP', () => {
    for (const img of [FONDO_RETO_ESCRITORIO, FONDO_RETO_MOVIL, IMAGEN_ACIERTO, IMAGEN_FALLO, IMAGEN_TEMA_COMPLETADO]) {
      expect(img.src).toMatch(/^data:image\/webp;base64,/);
    }
    expect([FONDO_RETO_ESCRITORIO.ancho, FONDO_RETO_ESCRITORIO.alto]).toEqual([1920, 1080]);
    expect([FONDO_RETO_MOVIL.ancho, FONDO_RETO_MOVIL.alto]).toEqual([1080, 1920]);
    expect([IMAGEN_ACIERTO.ancho, IMAGEN_ACIERTO.alto]).toEqual([800, 800]);
    expect([IMAGEN_FALLO.ancho, IMAGEN_FALLO.alto]).toEqual([800, 800]);
    expect([IMAGEN_TEMA_COMPLETADO.ancho, IMAGEN_TEMA_COMPLETADO.alto]).toEqual([800, 800]);
  });
});
