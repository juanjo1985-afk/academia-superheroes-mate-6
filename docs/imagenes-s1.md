# Inventario de imágenes S1

Las 21 imágenes fueron aportadas por Juanjo el 30 de diciembre de 2026 y decididas una a una para S1. No están bajo licencia MIT; derechos pendientes de cierre antes de publicar.

| Grupo | Cantidad | Original | Conversión en S1 |
|---|---:|---|---|
| Bases héroe y heroína | 2 | JPG 832×1248, fondo blanco | Recorte alfa, lienzo 1024×1536 y 4 tonos de piel por base |
| Peinados | 8 | JPG 832×1248, fondo blanco, escalas distintas | Recorte alfa, anclaje sobre la cabeza y lienzo 1024×1536 |
| Trajes | 8 | JPG 832×1248, fondo blanco, proporción más adulta | Recorte alfa, retirada de manos de tono fijo cuando existían, ajuste a la base y lienzo 1024×1536 |
| Escudo | 1 | JPG 960×960, fondo blanco | Recorte alfa a 1024×1024; comprobación visual a tamaño de cabecera |
| Fondo escritorio | 1 | JPG 960×540 | WebP 1920×1080 |
| Fondo móvil | 1 | JPG 756×1344 | WebP 1080×1920 |

Duplicados exactos de un peinado de héroe y de la coleta de heroína fueron descartados. En tiempo de ejecución las capas se sirven optimizadas a 640×960 WebP dentro del paquete para que el repo y CI contengan la app completa sin binarios corruptos por el conector. Los compuestos de los 8 trajes, 8 peinados y 4 tonos fueron revisados visualmente en hojas de contacto antes de integrar. Limitación conocida: los trajes conservan proporción más adulta que las bases y puede verse una franja de piel del brazo junto a la manga; no se declara perfección anatómica.
