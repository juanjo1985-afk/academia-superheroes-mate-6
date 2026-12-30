# Seguridad y privacidad

## Principios

- Local-first: sin cuentas y sin servidor propio en S0.
- Minimización: no pedir datos personales innecesarios.
- Solo datos sintéticos en desarrollo, pruebas, capturas y CI.
- Ningún PIN real, clave, exportación real ni dato de menor en el repo.

## PIN adulto, diseño para S1/S9

- PIN protegido con PBKDF2-SHA256, sal aleatoria por perfil/dispositivo y parámetros revisados antes de implementar.
- Bloqueo progresivo tras intentos fallidos.
- Sesión adulta corta y operaciones sensibles reautenticadas: borrar perfil, reiniciar progreso e importar.
- Clave de recuperación de alta entropía mostrada una vez; guardar solo su verificador derivado.
- Procedimiento explícito si se pierden PIN y clave: no debe existir puerta trasera.

## JSON

Amenazas: archivo malformado, campos extra, valores fuera de rango, duplicados, tamaño excesivo, sobrescritura y recompensas duplicadas. Mitigaciones: esquema estricto, validación completa, vista previa, rechazo de duplicados, transacción, reversión e idempotencia.

## QA

La API QA solo se carga con `VITE_QA=1`. El build de producción se verifica automáticamente para que no contenga `__academiaQA` ni `/qa/intercambio`.

## Artefactos CI

Sin datos reales. Revisar trazas y capturas antes de compartirlas. Retención corta y acceso limitado al repo privado.
