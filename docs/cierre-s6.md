# Cierre del Sprint 6

Fecha: 30 de diciembre de 2026. Autorizado por Juanjo («Autorizoo S6»)
tras aceptar S5 y las habilidades.

## Alcance

- 6 héroes ligados a zonas 1-6: Voltix, Fractia, Quantor, Metrón,
  Geometrix y Nébula. Cada uno cuesta 2 estrellas, con confirmación,
  historial e idempotencia por operación `heroe-<id>`; no se cobra dos
  veces ni se recluta sin saldo.
- Pantalla Equipo con tarjetas, coste, habilidad y estado. Se elige
  1 héroe activo y se puede cambiar cuando se quiera fuera de un reto
  en curso; el primer reclutado queda activo. Activo visible en mapa,
  reto, progreso, equipo y panel de adulto.
- Solo actúa la habilidad del activo:
  - Voltix: máximo 6 corazones; al dejar de ser activo se recorta a 5.
  - Fractia: +2 corazones al completar el primer repaso del día.
  - Quantor: +50 % de créditos en retos, también al repetir tema.
  - Metrón: recuperación de 1 corazón cada 45 minutos, también offline.
  - Geometrix: evita la primera pérdida de corazón de cada día; el
    error sigue pendiente de repaso.
  - Nébula: pista extra visible desde el principio de cada pregunta,
    en reto y repaso.
- Esquema de perfil y exportación v5 con `heroeActivo`; migración
  v1-v4 que conserva reclutados y anula un activo no reclutado.
- Huecos de imagen S6 con fallback: 8 pendientes; 18 en total S3-S6.

## Evidencia

- Unitarias S6 (9): catálogo e imágenes, reclutamiento idempotente,
  migración v4→v5 y las 6 habilidades.
- E2E Chromium S6: reclutar con confirmación, cambiar activo, visible
  en mapa y persistente tras recarga.
- Recorrido HTML con capturas reales de todas las pantallas.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Héroe por 2 estrellas | Cumplido | Confirmación e idempotencia |
| Elegir 1 héroe activo | Cumplido | Pantalla Equipo |
| Cambiar activo cuando quiera | Cumplido | Fuera de reto en curso |
| Habilidades aceptadas | Cumplido | Solo del activo, con límites diarios |
| Imágenes S6 | Pendiente de Juanjo | 8 huecos; 18 con S3-S5 |
| Accesibilidad | Parcial | Falta lector de pantalla y dispositivos |
| GitHub y CI | Pendiente de verificación tras subida | No declarar verde sin ejecución real |

No probado: lector de pantalla, dispositivos, otros navegadores,
alumnado, validación docente del banco, catalán, derechos y publicación.
El reloj del dispositivo manda en recuperación y límites diarios.
