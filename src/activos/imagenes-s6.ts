import type { ImagenPendiente } from './imagenes-s2';
import type { IdHeroe } from '../dominio/modelo';

/** Huecos S6; al añadir src la interfaz los usa sin tocar la lógica. */
export const IMAGENES_HEROE: Record<IdHeroe, ImagenPendiente> = {
  voltix: { archivo: 'heroe-voltix.webp', ancho: 1024, alto: 1536, src: null },
  fractia: { archivo: 'heroe-fractia.webp', ancho: 1024, alto: 1536, src: null },
  quantor: { archivo: 'heroe-quantor.webp', ancho: 1024, alto: 1536, src: null },
  metron: { archivo: 'heroe-metron.webp', ancho: 1024, alto: 1536, src: null },
  geometrix: { archivo: 'heroe-geometrix.webp', ancho: 1024, alto: 1536, src: null },
  nebula: { archivo: 'heroe-nebula.webp', ancho: 1024, alto: 1536, src: null },
};
export const FONDO_EQUIPO_ESCRITORIO: ImagenPendiente = {
  archivo: 'fondo-equipo-escritorio.webp', ancho: 1920, alto: 1080, src: null,
};
export const FONDO_EQUIPO_MOVIL: ImagenPendiente = {
  archivo: 'fondo-equipo-movil.webp', ancho: 1080, alto: 1920, src: null,
};
