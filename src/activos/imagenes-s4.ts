import type { ImagenPendiente } from './imagenes-s2';

/** Huecos S4; al añadir src la interfaz los usa sin tocar la lógica. */
export const FONDO_PROGRESO_ESCRITORIO: ImagenPendiente = {
  archivo: 'fondo-progreso-escritorio.webp', ancho: 1920, alto: 1080, src: null,
};
export const FONDO_PROGRESO_MOVIL: ImagenPendiente = {
  archivo: 'fondo-progreso-movil.webp', ancho: 1080, alto: 1920, src: null,
};
export const IMAGEN_CREDITOS: ImagenPendiente = {
  archivo: 'creditos-energia.webp', ancho: 800, alto: 800, src: null,
};
export const IMAGEN_ZONA_COMPLETADA: ImagenPendiente = {
  archivo: 'zona-completada.webp', ancho: 800, alto: 800, src: null,
};
