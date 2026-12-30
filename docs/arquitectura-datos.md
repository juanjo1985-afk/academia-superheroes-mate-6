# Arquitectura y datos S1

## Stack

Vite + TypeScript estricto, HTML semántico, CSS responsive, Vitest y Playwright. Sin servidor propio y sin cuentas.

## Modelo de perfil

`PerfilAlumno` incluye identidad, alias, preferencias, corazones, progreso por tema, economía, héroes, villanos, Omega, insignia, mascota, marcas diarias e historial. Esto corrige el hueco detectado en Fase 0: exportar no debe perder estado relevante.

## IndexedDB

- Base: `academia-superheroes-mate-6`, versión 2.
- Almacenes: `perfiles` y `meta`.
- Guardado en transacción de lectura/escritura sobre ambos almacenes.
- Migraciones al leer sin borrar datos: v1→v2 avatar por defecto, v2→v3 zonas abiertas, v3→v4 (S5) errores pendientes y corazones máximo 5 conservando los perdidos.
- Operaciones de recompensa idempotentes por identificador de operación.

## JSON

Formato `academia-superheroes-mate-6`, versión de exportación 4 con avatar, corazones y errores pendientes. La validación actual rechaza formato incorrecto, versión no soportada, perfiles incompletos y duplicados. S9 debe completar vista previa, límite de tamaño, conservación de existentes, atomicidad completa y reversión.

## Errores

Resultados tipados con códigos: `DATOS_INVALIDOS`, `PERFIL_DUPLICADO`, `VERSION_NO_SOPORTADA`, `ALMACEN_NO_DISPONIBLE` y `OPERACION_YA_APLICADA`.
