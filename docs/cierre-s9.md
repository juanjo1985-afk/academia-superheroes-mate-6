# Cierre del Sprint 9

Fecha: 31 de diciembre de 2026. Autorizado por Juanjo («Autorizo S9»)
tras aceptar S8.

## Alcance

- Exportación de **un perfil** desde el panel de adulto, con
  reautenticación PIN. Formato JSON v8
  `academia-superheroes-mate-6` con `perfil` singular, reconstruido
  campo a campo: sin PIN, hash, verificador ni clave de recuperación.
- Importación con PIN antes de revisar el archivo y otra vez antes de
  confirmar. Vista previa con alias, avatar, temas, estrellas,
  créditos, héroes, villanos, Omega, versión y fecha; todavía no se
  guarda nada en la vista previa.
- Si el alias ya existe, se pregunta **añadir** como perfil nuevo con
  alias final distinto (sugerencia automática) o **sustituir** el
  existente. Máximo 5 perfiles: añadir sin hueco se rechaza;
  sustituir con 5 sí se permite.
- Validación runtime estricta: límite 5 MiB por archivo y por bytes,
  JSON válido, formato y versión, campos exactos sin desconocidos,
  rechazo recursivo de claves secretas y de prototipo, tipos, rangos,
  fechas, alias/avatar, progreso MAT-01..54, zonas, economía, héroes,
  villanos, Omega, marcas diarias, errores e historial.
- Versiones: sobres heredados v1-v7 solo con exactamente un perfil;
  perfil v1-v7 migrado a esquema v7 y validado estrictamente después.
  Versiones futuras rechazadas.
- Escritura atómica en IndexedDB: la misma transacción lee perfiles,
  comprueba alias/máximo/sustitución/identificador y escribe; si hay
  conflicto o error, aborta sin escritura parcial (rollback).
- Accesibilidad: axe WCAG 2.0/2.1/2.2 A y AA en E2E sobre pantallas
  clave y diálogo de exportación; teclado con foco inicial, trampa de
  Tab y Escape en diálogos; etiquetas/descripciones en archivo, PIN,
  alias y modo; errores `role="alert"`, confirmaciones
  `role="status"`, vista previa enfocada y ajustes de contraste alto,
  texto grande y movimiento reducido comprobados con axe.

## Evidencia

- Unitarias S9 (11): exportación sin secretos, vista previa, rechazo
  de secreto/campo desconocido/JSON roto/>5 MB, rangos y coherencias,
  migración heredada v7/v6, versión futura, varios perfiles, añadir
  con conflicto, sustituir, máximo 5, sustitución transaccional y
  rollback sin escritura ante conflicto.
- E2E Chromium S9: PIN incorrecto no exporta; descarga JSON v8 sin
  PIN; importación del mismo archivo con vista previa, añadir como
  Nova 2 y sustituir Nova; archivo inválido rechazado sin cambios.
- E2E axe: sin violaciones WCAG A/AA en selector, editor, PIN, clave,
  mapa, zona, tema, reto, progreso, equipo, repaso, villanos, Omega,
  panel, panel con ajustes, diálogo exportar y ruta. Teclado: foco en
  PIN del diálogo, Tab atrapado y Escape cierra.
- Recorrido HTML con capturas reales de todas las pantallas hasta S9,
  incluidas exportación, vista previa, importación añadida, rechazo
  sin cambios y ajustes de accesibilidad. Capturas S9 inspeccionadas
  visualmente: texto legible y diálogo/preview claros.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Exportar un perfil con PIN | Cumplido | JSON v8, sin secretos |
| Importar con PIN y vista previa | Cumplido | PIN al revisar y al confirmar |
| Añadir o sustituir si alias existe | Cumplido | Alias final editable |
| Máximo 5 perfiles | Cumplido | Sustituir con 5 permitido |
| Validación estricta + 5 MB | Cumplido | Runtime completo |
| Versiones y migración | Cumplido | Heredado v1-v7, futuro rechazado |
| Rollback transaccional | Cumplido | Una transacción IndexedDB |
| Axe WCAG 2.2 AA + teclado | Cumplido automatizado | Sin lector de pantalla manual |
| Imágenes pendientes | Pendiente de Juanjo | 16 de S6-S8 con fallback |
| GitHub y CI | Pendiente de verificación tras subida | No declarar verde sin ejecución real |

No probado: lector de pantalla manual, conformidad WCAG completa,
zoom sostenido, dispositivos reales, otros navegadores, alumnado,
validación docente del banco, catalán, derechos y publicación. El
JSON exportado no va cifrado y debe guardarse como dato personal.
Contenido y publicación son S10.
