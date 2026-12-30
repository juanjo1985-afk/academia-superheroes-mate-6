# Cierre del Sprint 2

Fecha: 30 de diciembre de 2026.

## Alcance realizado

- Mapa de la Academia con 6 tarjetas accesibles de zona sobre el fondo actual.
- Primera zona abierta; resto bloqueadas hasta gastar estrellas.
- Costes provisionales pendientes de equilibrado en S4: zona 2 = 5,
  zona 3 = 8, zona 4 = 11, zona 5 = 14, zona 6 = 18 estrellas.
- Gasto de estrellas con confirmación, saldo resultante, idempotencia y
  mensaje de estrellas que faltan. Ganar estrellas llega en S4; saldo inicial 0.
- Vista de zona con temas en orden, estado bloqueado/disponible/completado,
  siguiente tema y progreso con porcentaje y temas completados.
- Tema disponible muestra hueco honesto «El reto llega en S3».
- Persistencia IndexedDB con migración de esquema v2 a v3 (`zonasAbiertas`),
  aislamiento por perfil y reinicio que cierra zonas salvo la primera.
- Huecos de imagen preparados en `src/activos/imagenes-s2.ts` y
  `docs/imagenes-s2.md`; fallback por código mientras Juanjo no las entregue.

## Evidencia

- Unitarias S2: 6 zonas/54 temas, primera abierta, gasto único, saldo
  insuficiente, orden de temas, progreso, migración y reinicio.
- E2E Chromium S2: mapa, zona, tema hueco S3, saldo sintético, abrir zona
  gastando estrellas y persistencia tras recarga.
- Recorrido HTML con capturas reales de todas las pantallas S2.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Mapa y 6 zonas | Cumplido | Tarjetas accesibles con estado y progreso |
| Primera abierta, resto por estrellas | Cumplido | Costes provisionales S4 |
| Estrellas se gastan | Cumplido | Confirmación e idempotencia |
| Temas en orden | Cumplido | Siguiente tema marcado |
| Progreso porcentaje y temas | Cumplido | Barra con rol progressbar |
| Imágenes S2 | Pendiente de Juanjo | 8 huecos preparados con fallback |
| Accesibilidad | Parcial | Teclado y estados no solo por color; falta lector de pantalla y dispositivos reales |
| GitHub y CI | Cumplido | Commits `ca683e9` y `8deba05`; Actions n.º 7 Success en 59 s |

## No probado

Lector de pantalla, dispositivos físicos, otros navegadores, alumnado,
validación docente, catalán, derechos de imágenes y publicación.
Contenido MAT sigue NO_VALIDADO.

Actions n.º 7: https://github.com/juanjo1985-afk/academia-superheroes-mate-6/actions/runs/52790392583
