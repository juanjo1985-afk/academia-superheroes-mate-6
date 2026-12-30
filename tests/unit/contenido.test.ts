import { readFileSync } from 'node:fs';

interface Banco {
  estado: string;
  resumen: {
    temas: number;
    ejerciciosTema: number;
    ejerciciosRefuerzo: number;
    total: number;
    opcionMultiple: number;
    conPista: number;
    sinPista: number;
    duplicados: number;
  };
  ejercicios: Array<{ id: string; estado: string; duplicadoDe?: string }>;
}

const banco = JSON.parse(
  readFileSync(new URL('../../contenido/banco-bruto.json', import.meta.url), 'utf8'),
) as Banco;

describe('contenido bruto migrado', () => {
  it('mantiene conteos y marca todo como no validado', () => {
    expect(banco.estado).toBe('NO_VALIDADO');
    expect(banco.resumen).toEqual({
      temas: 54,
      ejerciciosTema: 332,
      ejerciciosRefuerzo: 108,
      total: 440,
      opcionMultiple: 30,
      conPista: 251,
      sinPista: 189,
      duplicados: 1,
    });
    expect(banco.ejercicios).toHaveLength(440);
    expect(new Set(banco.ejercicios.map((e) => e.id)).size).toBe(440);
    expect(banco.ejercicios.every((e) => e.estado === 'NO_VALIDADO')).toBe(true);
    expect(banco.ejercicios.filter((e) => e.duplicadoDe)).toHaveLength(1);
  });
});
