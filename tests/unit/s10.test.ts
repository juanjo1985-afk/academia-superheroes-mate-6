import { describe, expect, it } from 'vitest';
import { AVISO_NO_VALIDADO, AVISO_PRIVACIDAD, PUBLICACION } from '../../src/dominio/publicacion';

describe('S10 publicación', () => {
  it('fija destino, base Pages y estado NO_VALIDADO', () => {
    expect(PUBLICACION.basePages).toBe('/academia-superheroes-mate-6/');
    expect(PUBLICACION.estadoContenido).toBe('NO_VALIDADO');
    expect(AVISO_NO_VALIDADO).toContain('no tienen validación docente');
  });
  it('castellano activo y catalán desactivado', () => {
    expect(PUBLICACION.idiomaActivo).toBe('castellano');
    expect(PUBLICACION.catalanActivo).toBe(false);
  });
  it('privacidad local, responsable y licencia solo código', () => {
    expect(AVISO_PRIVACIDAD).toContain('Sin cuentas');
    expect(PUBLICACION.responsable).toBe('Juanjo');
    expect(PUBLICACION.revisionExterna).toBe(false);
    expect(PUBLICACION.licenciaCodigo).toBe('MIT');
    expect(PUBLICACION.contenidoLicenciado).toBe(false);
    expect(PUBLICACION.imagenesPendientes).toBe(16);
  });
});
