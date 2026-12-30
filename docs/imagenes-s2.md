# Imágenes de S2: huecos preparados

Juanjo aún no ha entregado las imágenes de S2. La interfaz funciona con
fallback por código (color e icono de zona) y el registro central está en
`src/activos/imagenes-s2.ts`. Para sustituirlas no hay que tocar la lógica:
se convierte cada imagen a WebP del tamaño indicado, se añade su `src` en
ese registro y se comprueba el recorrido.

| Archivo previsto | Tamaño | Uso |
|---|---:|---|
| `fondo-mapa-escritorio.webp` | 1920 × 1080 | Fondo del mapa en escritorio |
| `fondo-mapa-movil.webp` | 1080 × 1920 | Fondo del mapa en móvil |
| `zona-1-poder-numerico.webp` | 1200 × 800 | Centro de Poder Numérico |
| `zona-2-fracciones.webp` | 1200 × 800 | Laboratorio de Fracciones |
| `zona-3-recursos.webp` | 1200 × 800 | Centro de Recursos |
| `zona-4-medidas.webp` | 1200 × 800 | Estación de Medidas |
| `zona-5-geometrico.webp` | 1200 × 800 | Laboratorio Geométrico |
| `zona-6-desafio-supremo.webp` | 1200 × 800 | Cámara del Desafío Supremo |

Estilo: Academia tecnológica luminosa, sin personajes y sin texto pintado.
Estados bloqueada/abierta/completada, candado, estrella, porcentaje y barra
se dibujan por código sobre la imagen. Imágenes no licenciadas MIT hasta
cerrar derechos.
