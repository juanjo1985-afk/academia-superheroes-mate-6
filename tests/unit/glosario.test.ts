// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { GLOSARIO, buscarGlosario, terminosDeTema } from '../../src/dominio/glosario';
import { ZONAS } from '../../src/dominio/zonas';
import { montarAplicacion } from '../../src/pantallas/aplicacion';
import { NOMBRE_BD } from '../../src/datos/indexeddb';

describe('glosario derivado del inventario de 54 temas', () => {
  it('tiene 108 términos NO_VALIDADO, 2 por tema y 6 zonas', () => {
    expect(GLOSARIO).toHaveLength(108);
    expect(GLOSARIO.every((t) => t.estado === 'NO_VALIDADO')).toBe(true);
    for (const zona of ZONAS) {
      for (const tema of zona.temas) {
        const terminos = terminosDeTema(tema.codigo);
        expect(terminos, tema.codigo).toHaveLength(2);
        expect(terminos.every((t) => t.zonaId === zona.id && t.termino.length > 2 && t.definicion.length > 20)).toBe(true);
      }
    }
    expect(new Set(GLOSARIO.map((t) => t.zonaId)).size).toBe(6);
  });

  it('busca sin acentos ni mayúsculas y filtra por zona y tema', () => {
    expect(buscarGlosario({ consulta: 'fraccion' }).length).toBeGreaterThan(0);
    expect(buscarGlosario({ consulta: 'PERÍMETRO' }).some((t) => t.codigoMat === 'MAT-29')).toBe(true);
    expect(buscarGlosario({ consulta: 'MAT-29' })).toHaveLength(2);
    expect(buscarGlosario({ zonaId: 'zona-2' })).toHaveLength(14);
    expect(buscarGlosario({ codigoMat: 'MAT-01' })).toHaveLength(2);
    expect(buscarGlosario({ zonaId: 'zona-2', codigoMat: 'MAT-01' })).toHaveLength(0);
    expect(buscarGlosario({ consulta: 'zzz-sin-resultado' })).toHaveLength(0);
    expect(buscarGlosario()).toHaveLength(108);
  });

  it('se abre desde la navegación, busca y limpia filtros en el DOM', async () => {
    await new Promise<void>((resolve) => {
      const peticion = indexedDB.deleteDatabase(NOMBRE_BD);
      peticion.onsuccess = () => resolve();
      peticion.onerror = () => resolve();
      peticion.onblocked = () => resolve();
    });
    document.body.innerHTML = '<div id="app"></div>';
    const raiz = document.querySelector<HTMLElement>('#app')!;
    await montarAplicacion(raiz);
    raiz.querySelector<HTMLButtonElement>('[data-nav="glosario"]')!.click();
    expect(raiz.textContent).toContain('108 de 108 términos');
    expect(raiz.textContent).toContain('NO_VALIDADO');

    const entrada = raiz.querySelector<HTMLInputElement>('#form-glosario input[name="consulta"]')!;
    entrada.value = 'perimetro';
    entrada.dispatchEvent(new Event('input', { bubbles: true }));
    expect(raiz.textContent).toContain('Perímetro');
    expect(raiz.querySelector('#glosario-resultados')?.textContent).toMatch(/^[1-9]\d* de 108 términos$/);
    expect(document.activeElement?.getAttribute('name')).toBe('consulta');

    const selZona = raiz.querySelector<HTMLSelectElement>('#form-glosario select[name="zona"]')!;
    selZona.value = 'zona-2';
    selZona.dispatchEvent(new Event('change', { bubbles: true }));
    expect(raiz.textContent).toContain('Sin resultados');

    raiz.querySelector<HTMLButtonElement>('[data-glosario-limpiar]')!.click();
    expect(raiz.textContent).toContain('108 de 108 términos');

    const selTema = raiz.querySelector<HTMLSelectElement>('#form-glosario select[name="tema"]')!;
    selTema.value = 'MAT-29';
    selTema.dispatchEvent(new Event('change', { bubbles: true }));
    expect(raiz.textContent).toContain('2 de 108 términos');
    expect(raiz.textContent).toContain('Área');
  });
});
