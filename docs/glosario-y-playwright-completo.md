# Glosario y Playwright completo (post-S10, 31 dic 2026)

Autorizado por Juanjo: «Crear glosario y probarlo todo» y «Autorizo glosario +
Playwright 100 %».

## Glosario

- Pantalla **Glosario** en la navegación principal y botón «Glosario de
  MAT-xx» desde la explicación de cada tema.
- **108 términos** (2 por tema), derivados del inventario MAT-01..MAT-54 y
  agrupados por las 6 zonas y sus temas, en `src/dominio/glosario.ts`.
- Buscable por palabra sin distinguir mayúsculas ni acentos, con filtros por
  zona y por tema, contador de resultados y estado sin resultados.
- Marcado **NO_VALIDADO** visible: definiciones pendientes de revisión
  docente, igual que el banco y las explicaciones.

## Playwright en 3 dispositivos emulados

Proyectos en `playwright.config.ts`:

| Proyecto | Motor | Viewport CSS | DPR | Supuesto |
|---|---|---|---|---|
| `huawei-mate-8` (principal) | Chromium | 360×640 | 3 | Físico 1080×1920, Chrome Android |
| `iphone-14` | WebKit | 390×844 | 3 | Safari iOS |
| `samsung-tab-10` | Chromium | 800×1280 | 2 | Galaxy Tab 10" aproximada; modelo ambiguo |

Es emulación de viewport y motor, **no** prueba en dispositivo físico ni con
lector de pantalla.

`tests/e2e/completo.spec.ts` recorre en cada dispositivo:

- Todas las pantallas y estados reales (acceso, glosario, publicación, panel,
  diálogos, mapa, zonas, tema, reto, resultado, progreso, equipo, repaso,
  villanos, combate, Omega y sus estados bloqueado/disponible/ganado), con
  axe WCAG 2.2 AA y comprobación de desbordamiento horizontal y texto cortado
  en botones.
- Los **332 ejercicios de tema**, respondidos uno a uno en su reto, y las
  **54 explicaciones** de tema.
- Los **108 ejercicios de refuerzo**, en lotes parametrizados de 5 como
  errores pendientes y respondidos uno a uno en la sesión de repaso real.
- El glosario completo: 108 términos renderizados, búsqueda y filtros.

Además, las suites anteriores (`arranque.spec.ts`, `publicacion.spec.ts`)
también corren en los 3 dispositivos.

## Resultado medido (31 dic 2026)

Ejecución local secuencial por dispositivo, con 2 workers en paralelo dentro
de cada dispositivo (los tests se reparten; dentro de cada test todo va uno a
uno). Los ejercicios de tema se responden individualmente en su reto; los de
refuerzo entran en lotes parametrizados de 5 como errores pendientes y se
responden individualmente en la sesión de repaso real.

| Dispositivo | Completo | Arranque+publicación | Total |
|---|---:|---:|---:|
| Huawei Mate 8 | 16/16 | 14/14 | 30/30 |
| iPhone 14 (WebKit) | 16/16 | 14/14 | 30/30 |
| Samsung Tab 10 | 16/16 | 14/14 | 30/30 |

Por dispositivo: 70 comprobaciones de pantalla/estado con axe y
desbordamiento, 332 ejercicios de tema, 108 de refuerzo, 54 explicaciones y
108 términos de glosario. Vitest 126/126, cobertura de líneas 94,31 %.

Fallos reales corregidos en esta pasada: rejillas que desbordaban a 360 px,
`aria-label` sin nombre accesible en los filtros del glosario y botón
«Activo ahora» con nombre accesible que no contenía su texto (axe
label-content-name-mismatch).

Imágenes integradas en el mismo lote: Quantor, Metrón, Geometrix, Nébula,
fondo-equipo-movil (S6 completo), Fraccionador, Doctor Descuento y
Distorsión, Polígono X y Señor Entropía. Pendientes: 4 (S8). S7 completo. Villanos completos.

## Pendiente conocido

- El workflow de CI debe instalar también WebKit
  (`npx playwright install --with-deps chromium webkit`); el archivo
  `.github/workflows/ci.yml` local ya lo incluye, pero la app de GitHub no
  tiene permiso de workflows y hay que subirlo a mano o por navegador.
- Validación docente del glosario, banco y explicaciones; catalán humano;
  lector de pantalla y dispositivos físicos; 2 fondos S8 con fallback; Omega Prime e insignia integrados (S6 completo: 6 héroes y fondos de equipo).
