import { pinAdultoValido, pinAlumnoValido, pinVerificableAdulto } from '../../src/dominio/seguridad';
import { terminosDeTema } from '../../src/dominio/glosario';

describe('Seguridad+P2/P3', () => {
  it('PIN adulto nuevo 6-8, antiguo 4 verificable, alumno 4', () => {
    expect(pinAdultoValido('123456')).toBe(true);
    expect(pinAdultoValido('12345678')).toBe(true);
    expect(pinAdultoValido('1234')).toBe(false);
    expect(pinVerificableAdulto('1234')).toBe(true);
    expect(pinVerificableAdulto('12345678')).toBe(true);
    expect(pinAlumnoValido('1234')).toBe(true);
  });
  it('glosario consultable por tema dentro de la pregunta', () => {
    expect(terminosDeTema('MAT-01').length).toBeGreaterThan(0);
    expect(terminosDeTema('MAT-01')[0]?.estado).toBe('NO_VALIDADO');
  });
});
