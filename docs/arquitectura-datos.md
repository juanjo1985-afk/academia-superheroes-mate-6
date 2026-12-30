# Arquitectura y datos S0

## Stack

Vite + TypeScript estricto, HTML semántico, CSS responsive, Vitest y Playwright. Sin servidor propio y sin cuentas en S0.

## Modelo de perfil

`PerfilAlumno` incluye identidad, alias, preferencias, corazones, progreso por tema, economía, héroes, villanos, Omega, insignia, mascota, marcas diarias e historial. Esto corrige el hueco detectado en Fase 0: exportar no debe perder estado relevante.

## IndexedDB

- Base: `academia-superheroes-mate-6`, versión 1.
- Almacenes: `perfiles` y `meta`.
- Guardado en transacción de lectura/escritura sobre ambos almacenes.
- Migraciones futuras por `oldVersion`, sin borrar perfiles.
- Operaciones de recompensa idempotentes por identificador de operación.

## JSON

Formato `academia-superheroes-mate-6`, versión de exportación 1. La validación S0 rechaza formato incorrecto, versión no soportada, perfiles incompletos y duplicados. S9 debe completar vista previa, límite de tamaño, conservación de existentes, atomicidad completa y reversión.

## Errores

Resultados tipados con códigos: `DATOS_INVALIDOS`, `PERFIL_DUPLICADO`, `VERSION_NO_SOPORTADA`, `ALMACEN_NO_DISPONIBLE` y `OPERACION_YA_APLICADA`.
