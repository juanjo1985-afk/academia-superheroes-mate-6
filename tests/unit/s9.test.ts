import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { crearPerfilSintetico, type PerfilAlumno } from '../../src/dominio/modelo';
import {
  LIMITE_IMPORTACION_BYTES,
  analizarImportacion,
  crearExportacionPerfil,
  nombreArchivoExportacion,
  prepararImportacion,
  validarPerfilEstricto,
} from '../../src/dominio/intercambio';
import { normalizarAlias } from '../../src/dominio/perfiles';
import { guardarPerfil, importarPerfilTransaccional, listarPerfiles } from '../../src/datos/indexeddb';

function perfil(alias: string, id = `id-${alias}`): PerfilAlumno {
  const p = crearPerfilSintetico(new Date('2026-12-31T10:00:00Z'));
  p.id = id;
  p.alias = alias;
  return p;
}
function textoExportado(p: PerfilAlumno): string {
  const creada = crearExportacionPerfil(p, new Date('2026-12-31T11:00:00Z'));
  if (!creada.ok) throw new Error(creada.mensaje);
  return JSON.stringify(creada.valor);
}

describe('S9 JSON, seguridad y accesibilidad', () => {
  it('exporta un solo perfil sin PIN, hash ni clave', () => {
    const p = perfil('Nova');
    const creada = crearExportacionPerfil(p);
    expect(creada.ok).toBe(true);
    if (!creada.ok) throw new Error(creada.mensaje);
    expect(creada.valor.versionExportacion).toBe(8);
    expect(creada.valor.perfil.alias).toBe('Nova');
    const texto = JSON.stringify(creada.valor).toLowerCase();
    expect(texto).not.toContain('"pin"');
    expect(texto).not.toContain('hash');
    expect(texto).not.toContain('clave');
    expect(texto).not.toContain('verificador');
    expect(nombreArchivoExportacion(p, new Date('2026-12-31T00:00:00Z'))).toBe('academia-perfil-nova-2026-12-31.json');
  });

  it('analiza vista previa con progreso y recompensas', () => {
    const p = perfil('Nova');
    p.progresoTemas['MAT-01'] = {
      codigoMat: 'MAT-01', estado: 'completado', intentos: 10, aciertos: 9,
      estrellaGanada: true, actualizadoEn: p.actualizadoEn,
    };
    p.economia.estrellasSaldo = 1;
    p.economia.estrellasHistoricas = 1;
    p.economia.creditosEnergia = 90;
    const previa = analizarImportacion(textoExportado(p));
    expect(previa.ok).toBe(true);
    if (!previa.ok) throw new Error(previa.mensaje);
    expect(previa.valor).toMatchObject({
      versionOrigen: 8, temasCompletados: 1, temasTotal: 54,
      estrellasSaldo: 1, creditosEnergia: 90, omegaGanado: false,
    });
  });

  it('rechaza secreto, campo desconocido, JSON roto y más de 5 MB', () => {
    const base = JSON.parse(textoExportado(perfil('Nova'))) as Record<string, unknown>;
    const conPin = structuredClone(base);
    (conPin.perfil as Record<string, unknown>).pin = '2468';
    expect(analizarImportacion(JSON.stringify(conPin)).ok).toBe(false);
    const desconocido = structuredClone(base);
    desconocido.extra = true;
    expect(analizarImportacion(JSON.stringify(desconocido)).ok).toBe(false);
    expect(analizarImportacion('{no-json').ok).toBe(false);
    expect(analizarImportacion(' '.repeat(LIMITE_IMPORTACION_BYTES + 1)).ok).toBe(false);
  });

  it('validación estricta rechaza rangos y coherencias imposibles', () => {
    const p = perfil('Nova');
    expect(validarPerfilEstricto(p).ok).toBe(true);
    const corazones = structuredClone(p);
    corazones.corazones.actuales = 6;
    expect(validarPerfilEstricto(corazones).ok).toBe(false);
    const omega = structuredClone(p);
    omega.omega.insigniaOmega = true;
    expect(validarPerfilEstricto(omega).ok).toBe(false);
    const tema = structuredClone(p);
    tema.progresoTemas['MAT-99'] = {
      codigoMat: 'MAT-99', estado: 'completado', intentos: 1, aciertos: 1,
      estrellaGanada: true, actualizadoEn: p.actualizadoEn,
    };
    expect(validarPerfilEstricto(tema).ok).toBe(false);
  });

  it('migra sobre heredado v7 y perfil v6 antes de validar', () => {
    const p = perfil('Nova') as unknown as Record<string, unknown>;
    p.versionEsquema = 6;
    const omega = p.omega as Record<string, unknown>;
    delete omega.combates;
    delete omega.mejorAciertos;
    delete omega.derrotadoEn;
    omega.mascotaHolografica = true;
    const previa = analizarImportacion(JSON.stringify({
      formato: 'academia-superheroes-mate-6',
      versionExportacion: 7,
      exportadoEn: '2026-12-31T11:00:00.000Z',
      perfiles: [p],
    }));
    expect(previa.ok).toBe(true);
    if (!previa.ok) throw new Error(previa.mensaje);
    expect(previa.valor.versionOrigen).toBe(7);
    expect(previa.valor.perfil.versionEsquema).toBe(7);
    expect(previa.valor.perfil.omega).not.toHaveProperty('mascotaHolografica');
  });

  it('rechaza versión futura y exportación heredada con varios perfiles', () => {
    const futura = JSON.parse(textoExportado(perfil('Nova'))) as Record<string, unknown>;
    futura.versionExportacion = 99;
    const resultado = analizarImportacion(JSON.stringify(futura));
    expect(resultado.ok).toBe(false);
    if (!resultado.ok) expect(resultado.codigo).toBe('VERSION_NO_SOPORTADA');
    const varios = analizarImportacion(JSON.stringify({
      formato: 'academia-superheroes-mate-6', versionExportacion: 7,
      exportadoEn: '2026-12-31T11:00:00.000Z', perfiles: [perfil('Nova'), perfil('Luna')],
    }));
    expect(varios.ok).toBe(false);
  });

  it('añadir con alias en conflicto sugiere alias y cambia id ocupado', () => {
    const existente = perfil('Nova', 'id-existente');
    const previa = analizarImportacion(textoExportado(perfil('Nova', 'id-existente')));
    if (!previa.ok) throw new Error(previa.mensaje);
    let n = 0;
    const plan = prepararImportacion(previa.valor, [existente], 'anadir', undefined, () => `nuevo-${++n}`);
    expect(plan.ok).toBe(true);
    if (!plan.ok) throw new Error(plan.mensaje);
    expect(plan.valor.perfilFinal.alias).toBe('Nova 2');
    expect(plan.valor.perfilFinal.id).toBe('nuevo-1');
    expect(plan.valor.sustituirId).toBeNull();
  });

  it('sustituir conserva alias y marca el perfil a reemplazar', () => {
    const existente = perfil('Nova', 'id-existente');
    const previa = analizarImportacion(textoExportado(perfil('Nova', 'id-importado')));
    if (!previa.ok) throw new Error(previa.mensaje);
    const plan = prepararImportacion(previa.valor, [existente], 'sustituir', 'Nova', () => 'hist-1');
    expect(plan.ok).toBe(true);
    if (!plan.ok) throw new Error(plan.mensaje);
    expect(plan.valor.sustituirId).toBe('id-existente');
    expect(plan.valor.perfilFinal.alias).toBe('Nova');
  });

  it('respeta máximo 5 al añadir, pero permite sustituir con 5', () => {
    const existentes = ['Nova', 'Luna', 'Sol', 'Mar', 'Río'].map((a) => perfil(a));
    const nueva = analizarImportacion(textoExportado(perfil('Estrella')));
    if (!nueva.ok) throw new Error(nueva.mensaje);
    expect(prepararImportacion(nueva.valor, existentes, 'anadir').ok).toBe(false);
    const misma = analizarImportacion(textoExportado(perfil('Nova', 'otro-id')));
    if (!misma.ok) throw new Error(misma.mensaje);
    expect(prepararImportacion(misma.valor, existentes, 'sustituir', 'Nova').ok).toBe(true);
  });

  it('importación IndexedDB sustituye en una transacción', async () => {
    const existente = perfil('Nova', 's9-existente');
    await guardarPerfil(existente);
    const importado = perfil('Nova', 's9-importado');
    importado.economia.creditosEnergia = 123;
    const resultado = await importarPerfilTransaccional(importado, existente.id, 5, normalizarAlias);
    expect(resultado.ok).toBe(true);
    const lista = await listarPerfiles();
    if (!lista.ok) throw new Error(lista.mensaje);
    const nova = lista.valor.filter((p) => p.alias === 'Nova');
    expect(nova).toHaveLength(1);
    expect(nova[0]?.id).toBe('s9-importado');
    expect(nova[0]?.economia.creditosEnergia).toBe(123);
  });

  it('rollback: conflicto detectado en transacción no escribe nada', async () => {
    const antes = await listarPerfiles();
    if (!antes.ok) throw new Error(antes.mensaje);
    const conflicto = perfil('Nova', 's9-conflicto');
    const resultado = await importarPerfilTransaccional(conflicto, null, 5, normalizarAlias);
    expect(resultado.ok).toBe(false);
    const despues = await listarPerfiles();
    if (!despues.ok) throw new Error(despues.mensaje);
    expect(despues.valor.map((p) => p.id)).toEqual(antes.valor.map((p) => p.id));
    expect(despues.valor.some((p) => p.id === 's9-conflicto')).toBe(false);
  });
});
