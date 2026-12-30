export const CONTRATOS = [
  ['CT-01', 'Perfil y configuración', 'S1'],
  ['CT-02', 'Corazones', 'S5'],
  ['CT-03', 'Ejercicios y evaluación', 'S3'],
  ['CT-04', 'Reclutas y beneficios', 'S6'],
  ['CT-05', 'Omega Prime', 'S8'],
  ['CT-06', 'Exportación e importación', 'S9'],
  ['CT-07', 'PIN adulto', 'S1/S9'],
  ['CT-08', 'Persistencia y migración', 'S0/S9'],
  ['CT-09', 'Accesibilidad e interfaz', 'S0-S10'],
  ['CT-10', 'Errores y auditoría', 'S0-S10'],
] as const;

export const SPRINTS = [
  ['S0', 'Gobierno y base técnica', 'En curso: esta entrega'],
  ['S1', 'Perfiles y PIN', 'Pendiente'],
  ['S2', 'Mapa y zonas', 'Pendiente'],
  ['S3', 'Motor matemático', 'Pendiente'],
  ['S4', 'Progreso y economía', 'Pendiente'],
  ['S5', 'Corazones y repaso', 'Pendiente'],
  ['S6', 'Héroes y habilidades', 'Pendiente'],
  ['S7', 'Villanos', 'Pendiente'],
  ['S8', 'Omega Prime', 'Pendiente'],
  ['S9', 'JSON, seguridad y accesibilidad', 'Diseño desde S0; cierre pendiente'],
  ['S10', 'Contenido y publicación', 'Validación desde S0; cierre pendiente'],
] as const;
