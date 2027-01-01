# Academia de Superhéroes Mate 6.º

Aplicación web educativa de Matemáticas de 6.º en desarrollo incremental S0-S10.

## Estado actual: Sprint 10

Este repositorio contiene perfiles y PIN de adulto de S1, mapa y zonas S2, motor matemático S3, progreso y economía S4 y corazones y repaso S5, héroes S6, villanos S7 Omega Prime S8 y JSON/seguridad/accesibilidad S9 y contenido/publicación S10: 6 héroes por 1 estrella con 1 activo y habilidades, 6 villanos desbloqueados al completar cada zona con combate de 10 preguntas, y desafío final Omega desbloqueado al completar los 54 temas y ganar los 6 villanos, 30 preguntas (5 por zona) con victoria solo 30 de 30, 150 créditos e insignia única sin mascota y repetición con 50 créditos si 30 de 30; exportación de un perfil JSON con PIN e importación con PIN, vista previa, añadir o sustituir si el alias existe, validación estricta, límite 5 MB, migración y rollback transaccional; auditoría axe WCAG 2.2 AA y teclado en E2E. Imágenes S1-S5 completas e integradas; Los 6 héroes, fondos de equipo, Caos Numérico, Fraccionador, Doctor Descuento y Distorsión y Polígono X y Señor Entropía integrados (villanos completos); fondos Omega de S8 integrados; imágenes completas. S10 prepara GitHub Pages público con base `/academia-superheroes-mate-6/`, aviso visible **NO_VALIDADO**, castellano activo y catalán desactivado hasta revisión humana, imágenes S1-S8 completas y acta firmada por Juanjo como responsable sin revisión externa. Activar Pages y hacer público el repo son pasos manuales de Juanjo; el contenido sigue sin validar y sin licenciar.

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

Eso ejecuta tipos, pruebas unitarias, build de producción y E2E de perfiles, PIN, recuperación, panel, mapa, zonas, gasto de estrellas, corazones, repaso, héroes, villanos, Omega Prime, exportación/importación JSON, axe WCAG 2.2 AA y vista de publicación S10. No sustituye prueba con lector de pantalla, dispositivos reales, alumnado ni validación docente.

## Estructura

- `src/dominio/`: modelo de perfil, contratos y reglas base.
- `src/datos/`: IndexedDB, migraciones y transacciones.
- `src/pantallas/`: pantallas reales existentes.
- `src/componentes/`: piezas visuales reutilizables.
- `src/estilos/`: CSS responsive y accesible.
- `src/qa/`: API QA solo para pruebas; no debe llegar a producción.
- `contenido/`: banco bruto **no validado**, separado del código.
- `docs/`: decisiones, trazabilidad, riesgos, seguridad, UX y cierre S0.
- `tests/unit/`: dominio, IndexedDB simulado, conteos de contenido y flujos DOM completos de la aplicación (jsdom).
- `tests/e2e/`: arranque, teclado, movimiento reducido, persistencia y suite completa en 3 dispositivos emulados (Huawei Mate 8, iPhone 14 WebKit, Samsung Tab 10): 30 pruebas por dispositivo, 332 ejercicios de tema + 108 de refuerzo respondidos uno a uno, 54 explicaciones, glosario de 108 términos y axe WCAG 2.2 AA. Ver `docs/glosario-y-playwright-completo.md`. `tests/e2e/errores-ayudas.spec.ts` agota los 440 ejercicios con 3 fallos forzados comprobando la ayuda progresiva exacta (1.320 errores, 2.640 ayudas) en Huawei Mate 8; ver `docs/errores-ayudas-mate8.md`.
- Glosario buscable por zona y tema (108 términos, 2 por tema MAT-01..MAT-54), marcado **NO_VALIDADO**.

## Cobertura

`npm run coverage` mide Vitest sobre `src/**/*.ts` (fuera solo `src/activos/**`, imágenes en base64, y `src/vite-env.d.ts`) con umbral de **80 % de líneas**. Al subirla el 31 dic 2026: 94,25 % líneas, 88,85 % sentencias, 94,74 % funciones y 78,24 % ramas, con 126 pruebas unitarias/DOM. La interfaz se prueba en jsdom recorriendo perfiles, PIN, reto, repaso, equipo, villanos, Omega y panel de adulto; Playwright cubre además el navegador real.

## Licencia y contenido

El **código** está bajo licencia MIT. El contenido educativo, textos, ejercicios e imágenes **no** están bajo MIT hasta cerrar derechos y validación. Ver `LICENSE` y `CONTENIDO-LICENCIA.md`.

## Datos de menores

En desarrollo y pruebas solo se usan datos sintéticos. La app guarda alias y avatar en IndexedDB del dispositivo, sin cuentas ni servidor. No subas datos reales de menores, PIN reales, claves, exportaciones reales ni capturas con datos personales.


## Sprint P0 psicopedagógico

Corazones 1 cada 30 min y repaso que siempre desbloquea a 0; corrección tolerante a equivalentes; 54 explicaciones escritas por Muse pendientes de validación docente con nota visible; 440 ayudas específicas; ajustes sin PIN con lectura en voz alta; economía solvente inversa (zonas 0/2/3/4/5/6, héroes 1 estrella) sin farmear. Detalle en `docs/cierre-p0-psicopedagogico.md`. Contenido NO_VALIDADO.

## Sprint P1 psicopedagógico

Omega por niveles con créditos (victoria e insignia solo 30/30); dominio
separado de completado (80 % a primer intento); repaso espaciado 1-3-7
días; créditos con uso de aprendizaje y repetición no devaluada; salir de
sesión con confirmación y reanudar; modo simple; opciones mezcladas;
formato guiado, bloc de notas y apoyo visual esquemático; PIN opcional del
alumno, ajustes por perfil, «Qué ve el adulto» y clave copiable/descargable.
Detalle en `docs/cierre-p1-psicopedagogico.md`. Contenido NO_VALIDADO.

## Sprint Seguridad+P2/P3

Privacidad formal en la app, inventario por asset
(`docs/inventario-assets.md`), PIN de adulto nuevo de 6 a 8 dígitos con
migración del antiguo de 4, exportación en claro documentada, glosario
dentro de la pregunta, selección con ✓, contraste alto sin fondos y
deshabilitados con motivo. Detalle en `docs/cierre-seguridad-p2p3.md`.
Contenido NO_VALIDADO; `ci.yml` con WebKit pendiente de subida manual.

## Sprint UX-A

Superficie alumno según PDF UX/UI: banner corto «Contenido en
revisión. Úsalo con un adulto» (aviso largo NO_VALIDADO en adulto y
Publicación), fuera «Sprint 10» de la cabecera, tonos de piel con
muestra y etiqueta, CTA «Probar otra vez»/«Pedir pista» tras fallo y
«Siguiente ejercicio» tras acierto, y microcopy de aprendizaje
(energía como único término alumno). Detalle en `docs/cierre-ux-a.md`.
Contenido NO_VALIDADO.

## Sprint UX-B

Roles y onboarding según PDF UX/UI: nav alumno con Panel de adulto y
Publicación bajo «Más 🔒», primer perfil directo al mapa y PIN de
adulto creado al entrar en la zona de adulto, clave de recuperación
ineludible a pantalla completa con checkbox obligatorio y copy
positivo de corazones («El repaso te ayuda a recuperar corazones»).
Detalle en `docs/cierre-ux-b.md`. Contenido NO_VALIDADO.

## Sprint UX-C

Aprendizaje y mapa según PDF UX/UI: jerarquía de pregunta con la
respuesta antes que los apoyos secundarios, siguiente tema único y
leyenda de estados icono+texto en mapa y zona, glosario enlazado con
el tema en ambos sentidos y cabecera compacta móvil Mate 8.
Detalle en `docs/cierre-ux-c.md`. Contenido NO_VALIDADO.

## Sprint UX-D

Profundidad según PDF UX/UI: revelación progresiva del metajuego (Equipo
al completar la primera zona, Villanos al cerrar una zona, Omega al
desbloquearlo; día 1 sin ellos en nav ni mapa), empty states con CTA,
contraste sobre fondos, economía unificada en «energía» con «¿Qué es
esto?», toggles con estado explícito y diálogos con retorno de foco y
botones a ancho completo en móvil. Detalle en `docs/cierre-ux-d.md`.
Contenido NO_VALIDADO.
