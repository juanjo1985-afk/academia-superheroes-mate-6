// Solo se carga con VITE_QA=1 en pruebas. No debe existir en producción.
export const MARCADOR_QA = '__academiaQA';

export function instalarQa(): void {
  const ventana = window as unknown as Record<string, unknown>;
  ventana[MARCADOR_QA] = { version: 's1', ruta: '/qa/intercambio' };
}
