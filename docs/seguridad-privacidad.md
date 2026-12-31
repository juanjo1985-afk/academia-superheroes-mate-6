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

Implementado en S9: exportación de un perfil (formato v8) desde el panel con reautenticación PIN, reconstruida campo a campo sin PIN, hash, verificador ni clave. Importación con PIN antes de la vista previa y antes de confirmar; límite 5 MiB por tamaño de archivo y por bytes del texto; JSON parseado sin `eval`; rechazo recursivo de claves secretas y de prototipo; campos exactos sin desconocidos; tipos, rangos, fechas, alias/avatar, temas MAT-01..54, zonas, héroes, villanos, Omega, economía, errores e historial validados en runtime. Sobres heredados v1-v7 solo con un perfil y perfil v1-v7 migrado antes de la validación estricta; versiones futuras rechazadas. Si el alias existe se pregunta añadir con alias distinto o sustituir; máximo 5 perfiles. La escritura comprueba conflicto/máximo y escribe en una única transacción IndexedDB: si falla o hay conflicto, aborta sin escritura parcial (rollback). El archivo exportado sigue siendo un dato personal y debe guardarse con cuidado; no va cifrado.

## QA

La API QA solo se carga con `VITE_QA=1`. El build de producción se verifica automáticamente para que no contenga `__academiaQA` ni `/qa/intercambio`.

## Artefactos CI

Sin datos reales. Revisar trazas y capturas antes de compartirlas. Retención corta y acceso limitado al repo privado.
