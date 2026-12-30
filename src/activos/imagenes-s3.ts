import type { ImagenPendiente } from './imagenes-s2';

/**
 * Huecos de imagen S3. Cuando Juanjo las entregue se añade su src aquí
 * y la interfaz las usa sin tocar la lógica. Mientras valgan null se
 * muestra el fallback por código.
 */
export const FONDO_RETO_ESCRITORIO: ImagenPendiente = {
  archivo: 'fondo-reto-escritorio.webp', ancho: 1920, alto: 1080, src: null,
};
export const FONDO_RETO_MOVIL: ImagenPendiente = {
  archivo: 'fondo-reto-movil.webp', ancho: 1080, alto: 1920, src: null,
};
export const IMAGEN_ACIERTO: ImagenPendiente = {
  archivo: 'acierto.webp', ancho: 800, alto: 800, src: null,
};
export const IMAGEN_FALLO: ImagenPendiente = {
  archivo: 'fallo-amable.webp', ancho: 800, alto: 800, src: null,
};
export const IMAGEN_TEMA_COMPLETADO: ImagenPendiente = {
  archivo: 'tema-completado-estrella.webp', ancho: 800, alto: 800, src: null,
};
