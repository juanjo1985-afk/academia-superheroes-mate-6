# Cierre del Sprint 3

Fecha: 30 de diciembre de 2026.

## Alcance realizado

- Explicación breve provisional antes del reto, marcada no validada.
- Reto por tema con los 332 ejercicios de tema del banco bruto NO_VALIDADO.
- 3 intentos por pregunta y ayuda progresiva en cada fallo: pista suave,
  pista fuerte y ejemplo guiado.
- Respuesta escrita con corrección tolerante: texto normalizado, equivalencia
  numérica con coma/punto decimal y miles, fracciones equivalentes.
  Opción múltiple cuando el banco la trae.
- Al agotar intentos se muestra la respuesta correcta y se sigue.
- Completar tema acertando la mayoría; 1 estrella una sola vez por tema.
- Progreso persistido por perfil; completar abre el siguiente tema en orden
  y la estrella alimenta el desbloqueo de zonas de S2.
- Huecos de imagen S3 en `src/activos/imagenes-s3.ts` con fallback por código.

## Evidencia

- Unitarias S3: banco 332/54, corrección tolerante, ayudas, mayoría,
  estrella única y sin mayoría no completa.
- E2E Chromium S3: explicación, fallo con ayuda, 10 aciertos MAT-01,
  tema completado, estrella y MAT-02 abierto.
- Recorrido HTML con capturas reales de todas las pantallas S3.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| 3 intentos y ayuda progresiva | Cumplido | Solución al agotar intentos |
| Respuesta escrita y opción múltiple | Cumplido | Tolerancia por ejercicio pendiente de validación |
| Completar por mayoría | Cumplido | Sin mayoría queda en curso |
| 1 estrella al completar | Cumplido | Una sola vez por tema |
| Explicación breve | Parcial | Provisional, sin teoría validada |
| Imágenes S3 | Pendiente de Juanjo | 5 huecos; 13 con S2 |
| Accesibilidad | Parcial | Teclado y anuncios; falta lector de pantalla y dispositivos |
| GitHub y CI | Pendiente de verificación tras subida | No declarar verde sin ejecución real |

## No probado

Lector de pantalla, dispositivos físicos, otros navegadores, alumnado,
validación docente del banco y de tolerancias, catalán, derechos y publicación.
