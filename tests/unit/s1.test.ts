import 'fake-indexeddb/auto';
import { crearPerfil, reiniciarProgreso, totalCombinacionesAvatar, validarAlias } from '../../src/dominio/perfiles';
import {
  comprobarVerificador,
  crearVerificador,
  estadoBloqueo,
  generarClaveRecuperacion,
  normalizarClave,
  pinAlumnoValido,
  pinValido,
  pinVerificableAdulto,
  registrarFallo,
  type ConfigAdulto,
} from '../../src/dominio/seguridad';
import { borrarPerfil, guardarPerfil, listarPerfiles } from '../../src/datos/indexeddb';

const avatar = { base: 'heroina' as const, peinado: 'coleta', tonoPiel: 3 as const, traje: 'azul' };

describe('S1 perfiles y avatar', () => {
  it('calcula 128 combinaciones', () => {
    expect(totalCombinacionesAvatar()).toBe(128);
  });
  it('valida alias único sin distinguir acentos ni mayúsculas', () => {
    const perfil = crearPerfil('Águila', avatar);
    expect(validarAlias(' aguila ', [perfil])).toMatchObject({ ok: false, codigo: 'PERFIL_DUPLICADO' });
    expect(validarAlias('A', [])).toMatchObject({ ok: false });
    expect(validarAlias('Nova-7', [perfil])).toEqual({ ok: true, valor: 'Nova-7' });
  });
  it('reinicia progreso conservando alias y avatar', () => {
    const perfil = crearPerfil('Nova', avatar);
    perfil.economia.creditosEnergia = 99;
    const reiniciado = reiniciarProgreso(perfil);
    expect(reiniciado.alias).toBe('Nova');
    expect(reiniciado.avatar).toEqual(avatar);
    expect(reiniciado.economia.creditosEnergia).toBe(0);
  });
  it('persiste y borra perfiles en IndexedDB', async () => {
    const perfil = crearPerfil('Prueba S1', avatar);
    expect((await guardarPerfil(perfil)).ok).toBe(true);
    const lista = await listarPerfiles();
    expect(lista.ok && lista.valor.some((p) => p.id === perfil.id)).toBe(true);
    expect((await borrarPerfil(perfil.id)).ok).toBe(true);
  });
});

describe('S1 PIN y recuperación', () => {
  it('PIN adulto nuevo de 6 a 8 dígitos; antiguo de 4 verificable para migrar', () => {
    expect(pinValido('123456')).toBe(true);
    expect(pinValido('12345678')).toBe(true);
    expect(pinValido('1234')).toBe(false);
    expect(pinValido('123456789')).toBe(false);
    expect(pinValido('12a456')).toBe(false);
    expect(pinVerificableAdulto('1234')).toBe(true);
    expect(pinVerificableAdulto('123')).toBe(false);
    expect(pinAlumnoValido('1234')).toBe(true);
    expect(pinAlumnoValido('123456')).toBe(false);
  });
  it('guarda verificador PBKDF2 y comprueba sin guardar el secreto', async () => {
    const verificador = await crearVerificador('2468');
    expect(verificador.algoritmo).toBe('PBKDF2-SHA256');
    expect(JSON.stringify(verificador)).not.toContain('2468');
    await expect(comprobarVerificador('2468', verificador)).resolves.toBe(true);
    await expect(comprobarVerificador('0000', verificador)).resolves.toBe(false);
  });
  it('genera clave de recuperación normalizable', () => {
    const clave = generarClaveRecuperacion();
    expect(clave).toMatch(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
    expect(normalizarClave(clave.toLowerCase())).toHaveLength(20);
  });
  it('bloquea tras cinco fallos', async () => {
    let config: ConfigAdulto = {
      pin: await crearVerificador('1234'),
      recuperacion: await crearVerificador('CLAVE'),
      intentosFallidos: 0,
      bloqueadoHasta: null,
      creadoEn: new Date().toISOString(),
      actualizadoEn: new Date().toISOString(),
    };
    for (let i = 0; i < 5; i++) config = registrarFallo(config);
    expect(estadoBloqueo(config).bloqueado).toBe(true);
  });
});
