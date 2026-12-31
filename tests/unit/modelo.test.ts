import { aplicarCreditosIdempotente, crearPerfilSintetico, validarExportacion } from '../../src/dominio/modelo';

describe('modelo de perfil S0', () => {
  it('incluye corazones, economía, héroes, villanos, Omega e historial', () => {
    const perfil = crearPerfilSintetico(new Date('2026-12-30T12:00:00Z'));
    expect(perfil.corazones).toMatchObject({ actuales: 5, maximos: 5 });
    expect(Object.keys(perfil.heroes)).toHaveLength(6);
    expect(Object.keys(perfil.villanos)).toHaveLength(6);
    expect(perfil.omega).toMatchObject({ victoria: false, insigniaOmega: false, combates: 0, mejorAciertos: 0 });
    expect(perfil.economia.creditosEnergia).toBe(0);
    expect(perfil.historial).toEqual([]);
  });

  it('valida exportación versionada y rechaza duplicados', () => {
    const perfil = crearPerfilSintetico();
    const valida = validarExportacion({
      formato: 'academia-superheroes-mate-6',
      versionExportacion: 7,
      exportadoEn: new Date().toISOString(),
      perfiles: [perfil],
    });
    expect(valida.ok).toBe(true);

    const duplicada = validarExportacion({
      formato: 'academia-superheroes-mate-6',
      versionExportacion: 7,
      exportadoEn: new Date().toISOString(),
      perfiles: [perfil, perfil],
    });
    expect(duplicada).toMatchObject({ ok: false, codigo: 'PERFIL_DUPLICADO' });
  });

  it('aplica créditos una sola vez por operación', () => {
    const perfil = crearPerfilSintetico();
    const primera = aplicarCreditosIdempotente(perfil, 'omega-premio', 150);
    expect(primera.ok).toBe(true);
    if (!primera.ok) throw new Error(primera.mensaje);
    expect(primera.valor.economia.creditosEnergia).toBe(150);
    const segunda = aplicarCreditosIdempotente(primera.valor, 'omega-premio', 150);
    expect(segunda).toMatchObject({ ok: false, codigo: 'OPERACION_YA_APLICADA' });
  });
});
