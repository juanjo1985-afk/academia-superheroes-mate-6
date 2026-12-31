# UX y accesibilidad

## Línea base S0

Objetivo WCAG 2.2 AA. En S0 se implementa: enlace de salto, semántica HTML, foco visible, navegación por teclado, objetivos táctiles amplios, contraste alto, texto no dependiente solo del color y movimiento reducido.

No se afirma conformidad WCAG: falta prueba con lector de pantalla, dispositivos reales, zoom sostenido y alumnado.

## Oleadas UX

- Oleada A, S0/S1: escudo, cabecera, navegación, estados vacíos, errores y perfiles.
- Oleada B, S2/S3: mapa de zonas, tema, reto, pistas y feedback.
- Oleada C, S4/S5: progreso, economía, corazones y repaso.
- Oleada D, S6/S7: héroes, habilidades y villanos.
- Oleada E, S8/S9: Omega, panel adulto, importación y ajustes.
- Oleada F, S10: pulido, animaciones aprobadas y publicación.

Accesorios y personalizaciones quedan fuera de las oleadas mientras dure el standby.

## S9: comprobación automatizada

E2E con `@axe-core/playwright` y etiquetas WCAG 2.0/2.1/2.2 A y AA en
selector, editor, PIN, clave, mapa, zona, tema, reto, progreso, equipo,
repaso, villanos, Omega, panel adulto, panel con contraste alto/texto
grande/movimiento reducido, diálogo de exportación y ruta. Diálogos con
foco inicial, trampa de Tab y Escape; vista previa de importación enfocada;
etiquetas y descripciones en archivo, PIN, alias y modo de importación;
errores con `role="alert"` y confirmaciones con `role="status"`.

Esto es evidencia automatizada en Chromium, **no** conformidad WCAG
completa: siguen pendientes lector de pantalla manual, zoom sostenido,
dispositivos reales y alumnado.
