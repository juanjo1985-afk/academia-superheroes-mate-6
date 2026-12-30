import 'fake-indexeddb/auto';
import { crearPerfilSintetico } from '../../src/dominio/modelo';
import { guardarPerfil, leerPerfil } from '../../src/datos/indexeddb';

describe('IndexedDB S0 con datos sintéticos', () => {
  it('guarda y recupera un perfil completo', async () => {
    const perfil = crearPerfilSintetico(new Date('2026-12-30T12:00:00Z'));
    const guardado = await guardarPerfil(perfil);
    expect(guardado.ok).toBe(true);
    const leido = await leerPerfil(perfil.id);
    expect(leido.ok).toBe(true);
    if (!leido.ok) throw new Error(leido.mensaje);
    expect(leido.valor?.alias).toBe('Recluta de prueba');
    expect(leido.valor?.omega.insigniaOmega).toBe(false);
  });
});
