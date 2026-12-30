# Riesgos y mitigaciones

| ID | Riesgo | Mitigación S0 |
|---|---|---|
| R-01 | Planes de sprint contradictorios | Matriz canónica aprobada y registrada |
| R-02 | Confundir Grand Line con Academia | Grand Line archivado; solo contenido bruto sin identidad pirata |
| R-03 | Banco de 440 sin validar | Marcado NO_VALIDADO, IDs provisionales, duplicado y huecos contados |
| R-04 | Modelo de datos incompleto | Perfil completo con corazones, Omega, historial y marcas diarias |
| R-05 | Desarrollar accesorios pese al standby | Excluidos de S0 y registrados como pausa vigente |
| R-06 | Identidad visual tardía | Oleadas UX planificadas desde S0 |
| R-07 | Accesibilidad al final | Línea base WCAG y E2E de teclado/movimiento reducido |
| R-08 | PIN débil | Diseño PBKDF2 y recuperación antes de S1 |
| R-09 | JSON corrompe perfiles | Esquema versionado, validación, duplicados y atomicidad diseñados |
| R-10 | Recompensas duplicadas | Operaciones idempotentes en modelo y pruebas |
| R-11 | Corazones frustrantes | Validación docente/alumnado antes de cerrar S5 |
| R-12 | Catalán incompleto como bilingüe | No se afirma bilingüismo; revisión humana pendiente |
| R-13 | Derechos de contenido/imágenes | Contenido fuera de MIT y marcado pendiente |
| R-14 | API QA en producción | Carga solo con VITE_QA=1 y verificación automática del build |
| R-15 | Datos de menores en logs/artefactos | Solo datos sintéticos; prohibidos datos reales en repo y CI |
| R-16 | CI no verificada | Workflow preparado; no se declara verde sin ejecución real consultable |
