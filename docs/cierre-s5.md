# Cierre del Sprint 5

Fecha: 30 de diciembre de 2026. Autorizado por Juanjo («Empieza») tras
aceptar S4.

## Alcance

- Corazones: máximo 5, se pierde 1 en cada fallo de reto y se recupera
  1 cada 60 minutos, también con la web cerrada (marca temporal persistida
  y recuperación aplicada al abrir y antes de empezar un reto).
- Cada fallo registra el ejercicio en `erroresPendientes`; acertarlo después
  lo retira. Esquema de perfil v4 con migración v1-v3 que conserva los
  corazones perdidos al pasar el máximo de 3 a 5.
- Sin corazones: retos nuevos bloqueados y reto en curso detenido; teoría,
  mapa, progreso y repaso siguen abiertos.
- Repaso: sesión de 5 preguntas, errores propios primero y ejercicios de
  refuerzo después (108 del banco bruto NO_VALIDADO, 2 por tema). En repaso
  no se pierden corazones; 3 intentos y ayuda progresiva como en S3.
- Repaso completado = terminar la sesión acertando la mayoría. La primera
  vez al día (fecha local) da +1 corazón hasta el máximo y 1 estrella,
  idempotente por operación `repaso-AAAA-MM-DD`; repetir el mismo día no
  duplica recompensa. El repaso no da créditos.
- Corazones visibles en mapa, tema, reto, progreso, repaso y panel de
  adulto, con minutos para el siguiente corazón.
- Huecos de imagen S5 con fallback; 10 pendientes entre S3 y S5 tras integrar las 8 de S2 y fondo del reto escritorio/móvil, acierto y fallo amable de S3 entregados por Juanjo el 30-12-2026 (S2 completo 8/8; en zona-3 se ven símbolos % pequeños pintados, limitación anotada).

## Evidencia

- Unitarias S5 (7): banco de refuerzo 108, pérdida por fallo, recuperación
  offline 60 min, migración v3→v4, selección de repaso, recompensa diaria
  idempotente y sin mayoría no hay recompensa.
- E2E Chromium S5: fallo cuesta corazón, 0 corazones bloquea el reto pero
  no la teoría, repaso de 5 errores da +1 corazón y 1 estrella.
- Recorrido HTML con 31 capturas reales de todas las pantallas.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Pierde corazón en cada fallo | Cumplido | Persistido al momento |
| Máximo 5 | Cumplido | Migración conserva pérdidas |
| 1 cada 60 minutos offline | Cumplido | Marca temporal en IndexedDB |
| Sin corazones: repaso y teoría | Cumplido | Retos nuevos bloqueados |
| Repaso errores y refuerzo | Cumplido | 108 refuerzo NO_VALIDADO |
| Repaso completo: corazón y estrella | Cumplido | Una vez al día, idempotente |
| Imágenes S5 | Pendiente de Juanjo | 5 huecos; 10 con S3-S4 |
| Accesibilidad | Parcial | Falta lector de pantalla y dispositivos |
| GitHub y CI | Pendiente de verificación tras subida | No declarar verde sin ejecución real |

No probado: lector de pantalla, dispositivos, otros navegadores, alumnado,
validación docente del banco, catalán, derechos y publicación. El reloj del
dispositivo manda en la recuperación; cambiarlo puede adelantar corazones.
