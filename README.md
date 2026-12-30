# Academia de Superhéroes Mate 6.º

Aplicación web educativa de Matemáticas de 6.º en desarrollo incremental S0-S10.

## Estado actual: Sprint 6

Este repositorio contiene perfiles y PIN de adulto de S1, mapa y zonas S2, motor matemático S3, progreso y economía S4 y corazones y repaso S5 y héroes S6: 6 héroes por 2 estrellas, 1 activo cambiable fuera de reto, habilidades Voltix máximo 6 corazones, Fractia +2 en primer repaso diario, Quantor +50 % créditos, Metrón recuperación 45 minutos, Geometrix evita 1 pérdida al día y Nébula pista extra. Integradas las 8 imágenes de S2 (fondo del mapa y zonas 1-6) y fondo del reto escritorio/móvil, acierto y fallo amable de S3; huecos para las 18 imágenes pendientes de S3-S6. Todavía **no** contiene villanos ni Omega Prime; llegan en S7-S8 y no se fingen.

El motor de accesorios y personalizaciones está **en standby** por decisión de Juanjo.

## Arrancar en local

Requiere Node.js 22 o superior.

```bash
npm ci
npm run dev
```

Comprobación completa local:

```bash
npm run check
```

Eso ejecuta tipos, pruebas unitarias, build de producción y E2E de perfiles, PIN, recuperación, panel, mapa, zonas, gasto de estrellas, corazones, repaso y héroes. No sustituye prueba con lector de pantalla, dispositivos reales, alumnado ni validación docente.

## Estructura

- `src/dominio/`: modelo de perfil, contratos y reglas base.
- `src/datos/`: IndexedDB, migraciones y transacciones.
- `src/pantallas/`: pantallas reales existentes.
- `src/componentes/`: piezas visuales reutilizables.
- `src/estilos/`: CSS responsive y accesible.
- `src/qa/`: API QA solo para pruebas; no debe llegar a producción.
- `contenido/`: banco bruto **no validado**, separado del código.
- `docs/`: decisiones, trazabilidad, riesgos, seguridad, UX y cierre S0.
- `tests/unit/`: contratos, IndexedDB simulado y conteos de contenido.
- `tests/e2e/`: arranque, teclado, movimiento reducido y persistencia sintética tras recarga.

## Licencia y contenido

El **código** está bajo licencia MIT. El contenido educativo, textos, ejercicios e imágenes **no** están bajo MIT hasta cerrar derechos y validación. Ver `LICENSE` y `CONTENIDO-LICENCIA.md`.

## Datos de menores

En desarrollo y pruebas solo se usan datos sintéticos. La app guarda alias y avatar en IndexedDB del dispositivo, sin cuentas ni servidor. No subas datos reales de menores, PIN reales, claves, exportaciones reales ni capturas con datos personales.
