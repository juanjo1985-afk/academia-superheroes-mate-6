import type { ImagenPendiente } from './imagenes-s2';
import type { IdVillano } from '../dominio/modelo';

/** Huecos S7; al añadir src la interfaz los usa sin tocar la lógica. */
export const IMAGENES_VILLANO: Record<IdVillano, ImagenPendiente> = {
  'caos-numerico': { archivo: 'villano-caos-numerico.webp', ancho: 1024, alto: 1536, src: null },
  fraccionador: { archivo: 'villano-fraccionador.webp', ancho: 1024, alto: 1536, src: null },
  'doctor-descuento': { archivo: 'villano-doctor-descuento.webp', ancho: 1024, alto: 1536, src: null },
  distorsion: { archivo: 'villano-distorsion.webp', ancho: 1024, alto: 1536, src: null },
  'poligono-x': { archivo: 'villano-poligono-x.webp', ancho: 1024, alto: 1536, src: null },
  'senor-entropia': { archivo: 'villano-senor-entropia.webp', ancho: 1024, alto: 1536, src: null },
};
export const FONDO_VILLANOS_ESCRITORIO: ImagenPendiente = {
  archivo: 'fondo-villanos-escritorio.webp', ancho: 1920, alto: 1080, src: null,
};
export const FONDO_VILLANOS_MOVIL: ImagenPendiente = {
  archivo: 'fondo-villanos-movil.webp', ancho: 1080, alto: 1920, src: null,
};
