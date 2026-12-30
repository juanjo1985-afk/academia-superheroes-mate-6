import type { IdZona } from '../dominio/modelo';

/**
 * Huecos de imagen S2. Cuando Juanjo entregue las imágenes, se convierten
 * a WebP, se añaden aquí como data URL o ruta de activo y la interfaz las
 * usa sin tocar la lógica. Mientras valgan null se muestra el fallback
 * por código con color e icono de cada zona.
 */
export interface ImagenPendiente {
  archivo: string;
  ancho: number;
  alto: number;
  src: string | null;
}

export const FONDO_MAPA_ESCRITORIO: ImagenPendiente = {
  archivo: 'fondo-mapa-escritorio.webp',
  ancho: 1920,
  alto: 1080,
  src: null,
};
export const FONDO_MAPA_MOVIL: ImagenPendiente = {
  archivo: 'fondo-mapa-movil.webp',
  ancho: 1080,
  alto: 1920,
  src: null,
};

export const IMAGENES_ZONA: Record<IdZona, ImagenPendiente> = {
  'zona-1': { archivo: 'zona-1-poder-numerico.webp', ancho: 1200, alto: 800, src: null },
  'zona-2': { archivo: 'zona-2-fracciones.webp', ancho: 1200, alto: 800, src: null },
  'zona-3': { archivo: 'zona-3-recursos.webp', ancho: 1200, alto: 800, src: null },
  'zona-4': { archivo: 'zona-4-medidas.webp', ancho: 1200, alto: 800, src: null },
  'zona-5': { archivo: 'zona-5-geometrico.webp', ancho: 1200, alto: 800, src: null },
  'zona-6': { archivo: 'zona-6-desafio-supremo.webp', ancho: 1200, alto: 800, src: null },
};
