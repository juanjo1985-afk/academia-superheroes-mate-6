import { TONOS_PIEL, descripcionAvatar } from '../../src/componentes/avatar';

describe('UX-A superficie alumno', () => {
  it('tonos de piel con muestra y etiqueta neutra, sin números', () => {
    expect(TONOS_PIEL.map((t) => t.etiqueta)).toEqual(['Claro', 'Medio claro', 'Medio', 'Oscuro']);
    expect(TONOS_PIEL.every((t) => /^#[0-9a-f]{6}$/i.test(t.muestra))).toBe(true);
    const descripcion = descripcionAvatar({ base: 'heroe', peinado: 'corto', tonoPiel: 3, traje: 'azul' });
    expect(descripcion).toContain('tono de piel medio');
    expect(descripcion).not.toMatch(/tono de piel \d/);
  });
});
