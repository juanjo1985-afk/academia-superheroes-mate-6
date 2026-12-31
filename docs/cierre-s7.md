# Cierre del Sprint 7

Fecha: 30 de diciembre de 2026. Autorizado por Juanjo («Autorizo s7»)
tras aceptar S6.

## Alcance

- 6 villanos ligados a zonas 1-6: Caos Numérico, Fraccionador, Doctor
  Descuento, Distorsión, Polígono X y Señor Entropía. Cada uno se
  desbloquea al completar todos los temas de su zona.
- Estados bloqueado, disponible y ganado visibles en mapa, zona,
  lista de villanos, detalle, Mi progreso y panel de adulto.
- Combate de 10 preguntas repartidas entre los temas de la zona;
  ganar es acertar la mayoría (6 de 10). 3 intentos por pregunta,
  ayuda progresiva y −1 corazón por fallo, igual que el reto; sin
  corazones el combate se detiene y se va al repaso. Los fallos dejan
  el ejercicio pendiente de repaso y acertarlo lo retira.
- Actúa la habilidad del héroe activo: Voltix máximo 6 corazones,
  Quantor +50 % créditos, Metrón recuperación 45 min, Geometrix evita
  la primera pérdida del día y Nébula pista extra.
- Primera victoria: 1 estrella una sola vez, idempotente por
  operación `villano-<id>`, más 10 créditos por acierto. Repetir da
  2 créditos por acierto y ninguna estrella nueva. Al repetir rota
  el arranque de preguntas según los combates jugados.
- Esquema de perfil y exportación v6 con `combates` por villano;
  migración v1-v5 que completa villanos ausentes y conserva derrotados.
- Huecos de imagen S7 con fallback: 7 pendientes; 12 en total S6+S7 tras integrar el 31-12-2026 S3-S5 completos, Voltix, Fractia, fondo equipo escritorio y Caos Numérico.

## Evidencia

- Unitarias S7 (7): catálogo e imágenes, bloqueo por zona, selección
  de 10 preguntas, mayoría y estrella única, repetición con créditos
  reducidos, Quantor y migración v5→v6.
- E2E Chromium S7: villano bloqueado, desbloqueo al completar la
  zona, fallo con −1 corazón, combate ganado 10/10 con estrella,
  estado ganado persistente tras recarga y en Mi progreso.
- Recorrido HTML con capturas reales de todas las pantallas.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Villano al completar zona | Cumplido | Estados en mapa/zona/progreso/panel |
| Combate de 10 preguntas | Cumplido | Repartidas entre temas, mayoría 6 |
| Igual que reto: 3 intentos y corazones | Cumplido | Con habilidades del activo |
| Ganar: estrella y créditos | Cumplido | Estrella una sola vez, idempotente |
| Repetir: créditos reducidos | Cumplido | 2 por acierto, sin estrella nueva |
| Imágenes S7 | Pendiente de Juanjo | 7 huecos; 12 con S6 |
| Accesibilidad | Parcial | Falta lector de pantalla y dispositivos |
| GitHub y CI | Pendiente de verificación tras subida | No declarar verde sin ejecución real |

No probado: lector de pantalla, dispositivos, otros navegadores,
alumnado, validación docente del banco, catalán, derechos y publicación.
Omega Prime es S8 y no se finge.
