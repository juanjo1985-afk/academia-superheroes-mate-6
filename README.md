# Academia de Superhéroes Mate 6.º

Aplicación web educativa de Matemáticas de 6.º en desarrollo incremental S0-S10.

## Estado actual: Sprint 3

Este repositorio contiene perfiles y PIN de adulto de S1, mapa y zonas de S2 y motor matemático de S3: explicación breve provisional, reto por tema con 332 ejercicios brutos no validados, 3 intentos, ayuda progresiva, completar por mayoría y 1 estrella por tema, con huecos para las 13 imágenes pendientes de S2 y S3. Todavía **no** contiene héroes, villanos ni Omega Prime; llegan en S6-S8 y no se fingen.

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

Eso ejecuta tipos, pruebas unitarias, build de producción y E2E de perfiles, PIN, recuperación, panel, mapa, zonas y gasto de estrellas. No sustituye prueba con lector de pantalla, dispositivos reales, alumnado ni validación docente.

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
