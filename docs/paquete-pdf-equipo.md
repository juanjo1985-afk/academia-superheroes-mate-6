# Aprovechamiento del PDF «Paquete total de cambios» (31/12/2026)

Estado: **NO_VALIDADO**. Este documento no valida la app ni retira el aviso.
Se aplicó solo lo útil no hecho tras el Sprint P0, respetando las decisiones
de Juanjo (corazones: repaso + 30 min; equivalentes correctos; explicaciones
de Muse con nota a pie de página pendiente de validación docente).

## Aplicado ahora

- Ítem 3: limpieza de puntuación del banco de la app (`src/dominio/ejercicios.ts`):
  «..» final → «.», mayúscula inicial en enunciados. El bruto
  `contenido/banco-bruto.json` se conserva como procedencia sin tocar.
- Ítem 4: el motor acepta miles con espacio además de con punto y sin
  separador: `7000` = `7.000` = `7 000` (también `47 305`).
- Ítem 5: claves solo con el valor: retirado el prefijo «Solución. » y la letra
  de opción («C) …») de las respuestas del banco de la app.
- Ítem 7: auditoría MAT-48. Cinco ejercicios de probabilidad
  (EJ-MAT48-T04…T08) estaban en MAT-48 (variabilidad); reclasificados a
  MAT-49 (probabilidad) conservando sus ID para no romper errores guardados.
  MAT-48 queda con 3 de tema y MAT-49 con 13; total 440 sin cambio.
- Ítem 9: explicación breve de 1-2 frases al revelar la solución en reto,
  repaso, combate y Omega, con la nota de pendiente de validación.
- Ítem 10: reglas de corazones visibles siempre, con la decisión de Juanjo:
  a 0, repaso y recuperación en 30 minutos.
- Ítems 13/14/16: este inventario/checklist y plan de catalán (abajo).

## Ya estaba hecho (no reaplicado)

- Ítem 1: 54 explicaciones reales del Sprint P0 con nota a pie de página;
  las del PDF no sustituyen a las integradas sin revisión docente.
- Ítem 6: equivalencias de respuesta escrita del Sprint P0.
- Ítem 8: glosario visible de 108 términos.
- Ítem 12: PIN con PBKDF2, JSON validado sin secretos, privacidad local.
- Ítem 15: recorrido con capturas actualizado en el Sprint P0 (61).

## Descartado

- Ítem 2: las 189 pistas del PDF son en gran parte plantilla o están
  desajustadas (p. ej. pista de números romanos en ejercicios de litros).
  No se pegan; se mantienen las 440 ayudas específicas del Sprint P0.
- Ítem 11 (parte): contraste/teclado/axe ya probados; lector de pantalla
  real (NVDA/VoiceOver) sigue pendiente y no se afirma.

## Inventario de derechos y assets (ítem 13)

- Código: licencia MIT (`LICENSE`).
- Contenido, textos e imágenes: **sin licenciar** (`CONTENIDO-LICENCIA.md`).
- Banco: 440 ejercicios NO_VALIDADO, procedencia en `contenido/banco-bruto.json`.
- Explicaciones y glosario: escritos por Muse, pendientes de validación docente.
- Imágenes S1-S8 incrustadas en `src/activos/imagenes*.ts`, aportadas por
  Juanjo; detalle por sprint en `docs/imagenes-s1.md`…`docs/imagenes-s8.md`.
  Procedencia/licencia de cada imagen: pendiente de cerrar por Juanjo.

## Plan de catalán (ítem 14)

Catalán desactivado hasta revisión humana, sin selector ofrecido. Para
activarlo: traducción completa al mismo contenido que el castellano (no
resumen), corrección humana es/ca, pruebas de paridad y decisión expresa
de Juanjo. Hasta entonces no se afirma bilingüismo.
