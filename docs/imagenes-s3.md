# Imágenes de S3: huecos preparados

Juanjo entregó el 30-12-2026 el fondo del reto escritorio/móvil, acierto y
fallo amable; están convertidos a WebP del tamaño objetivo e incrustados en
`src/activos/imagenes-s3.ts`. El fondo está conectado en la vista de reto con
paneles translúcidos; acierto/fallo con transparencia real desde fondo blanco
(brillo conservado en acierto, interior claro conservado en fallo). Tema
completado sigue pendiente con fallback por código.

| Archivo previsto | Tamaño | Uso |
|---|---:|---|
| `fondo-reto-escritorio.webp` | 1920 × 1080 | Fondo del reto en escritorio |
| `fondo-reto-movil.webp` | 1080 × 1920 | Fondo del reto en móvil |
| `acierto.webp` | 800 × 800 transparente | Feedback de acierto |
| `fallo-amable.webp` | 800 × 800 transparente | Feedback de fallo |
| `tema-completado-estrella.webp` | 800 × 800 transparente | Resultado al completar tema |

Sin texto pintado. S2 está completo; queda 1 imagen pendiente de S3.
Total pendiente S3+S4+S5: 10 imágenes.
Imágenes no licenciadas MIT hasta cerrar derechos.
