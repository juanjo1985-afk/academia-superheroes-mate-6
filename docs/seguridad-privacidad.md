# Seguridad y privacidad

## Principios

- Local-first: sin cuentas y sin servidor propio en S0.
- Minimización: no pedir datos personales innecesarios.
- Solo datos sintéticos en desarrollo, pruebas, capturas y CI.
- Ningún PIN real, clave, exportación real ni dato de menor en el repo.

## PIN adulto implementado en S1

- PIN de 4 dígitos protegido con PBKDF2-SHA256, 210.000 iteraciones, sal aleatoria de 16 bytes y hash de 32 bytes.
- Bloqueo de 5 minutos tras 5 intentos fallidos.
- Sesión adulta de 10 minutos; borrar, reiniciar y cambiar PIN reautentican con PIN.
- Clave de recuperación de 20 caracteres generada con aleatoriedad criptográfica, mostrada una vez y guardada solo como verificador PBKDF2-SHA256 con sal propia. Al recuperar se crea PIN nuevo y clave nueva; la anterior deja de valer.
- Sin PIN ni clave, las funciones de adulto quedan bloqueadas. No hay puerta trasera.

## JSON

Amenazas: archivo malformado, campos extra, valores fuera de rango, duplicados, tamaño excesivo, sobrescritura y recompensas duplicadas. Mitigaciones: esquema estricto, validación completa, vista previa, rechazo de duplicados, transacción, reversión e idempotencia.

## QA

La API QA solo se carga con `VITE_QA=1`. El build de producción se verifica automáticamente para que no contenga `__academiaQA` ni `/qa/intercambio`.

## Artefactos CI

Sin datos reales. Revisar trazas y capturas antes de compartirlas. Retención corta y acceso limitado al repo privado.
