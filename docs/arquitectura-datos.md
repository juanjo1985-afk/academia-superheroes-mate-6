# Arquitectura y datos S9

## Stack

Vite + TypeScript estricto, HTML semántico, CSS responsive, Vitest y Playwright. Sin servidor propio y sin cuentas.

## Modelo de perfil

`PerfilAlumno` incluye identidad, alias, preferencias, corazones, progreso por tema, economía, héroes y héroe activo, villanos, Omega e insignia sin mascota, marcas diarias, errores pendientes e historial. Esto corrige el hueco detectado en Fase 0: exportar no debe perder estado relevante.

## IndexedDB

- Base: `academia-superheroes-mate-6`, versión 2.
- Almacenes: `perfiles` y `meta`.
- Guardado en transacción de lectura/escritura sobre ambos almacenes.
- Migraciones al leer sin borrar datos: v1→v2 avatar por defecto, v2→v3 zonas abiertas, v3→v4 (S5) errores pendientes y corazones máximo 5 conservando los perdidos, v4→v5 héroe activo, v5→v6 combates de villano, v6→v7 Omega con combates/mejor resultado y sin mascota.
- Operaciones de recompensa idempotentes por identificador de operación.

## JSON

Formato `academia-superheroes-mate-6`, exportación S9 v8 con un único `perfil`; sobres heredados v1-v7 con `perfiles` solo se aceptan con exactamente uno. Perfil v1-v7 migrado a esquema v7 y validado estrictamente después. Vista previa antes de escribir, añadir/sustituir si el alias existe, máximo 5, límite 5 MiB y escritura atómica con rollback en `importarPerfilTransaccional`. Sin PIN/hash/clave en el archivo.

## Errores

Resultados tipados con códigos: `DATOS_INVALIDOS`, `PERFIL_DUPLICADO`, `VERSION_NO_SOPORTADA`, `ALMACEN_NO_DISPONIBLE` y `OPERACION_YA_APLICADA`.
