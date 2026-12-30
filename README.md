# Academia de Superhéroes Mate 6.º

Aplicación web educativa de Matemáticas de 6.º en desarrollo incremental S0-S10.

## Estado actual: Sprint 1

Este repositorio contiene perfiles locales y PIN de adulto de S1: máximo 5 perfiles, alias inventado, avatar con 128 combinaciones, panel de adulto, ajustes y borrado o reinicio con doble confirmación. Todavía **no** contiene mapa jugable, motor matemático, héroes, villanos ni Omega Prime; llegan en S2-S8 y no se fingen.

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

Eso ejecuta tipos, pruebas unitarias, build de producción y E2E de perfiles, PIN, recuperación, panel y borrado/reinicio. No sustituye prueba con lector de pantalla, dispositivos reales, alumnado ni validación docente.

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
