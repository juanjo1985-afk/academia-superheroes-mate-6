# Cierre del Sprint 0

Fecha: 30 de diciembre de 2026.

## Evidencia local ejecutada

Comando completo:

```bash
npm run check
```

Resultado en el proyecto y en una copia limpia con `npm ci`:

- TypeScript estricto: sin errores.
- Unitarias Vitest: 3 archivos, 5 pruebas superadas.
- Build Vite: 11 módulos, producción verificada sin API QA ni identidad pirata.
- E2E Playwright Chromium: 3 pruebas superadas: arranque/teclado, IndexedDB sintético tras recarga y movimiento reducido.

Alcance: Chromium automatizado local. No probado: lector de pantalla, dispositivos físicos, otros navegadores, alumnado, validación docente, catalán ni derechos.

## Criterios de aceptación S0

| # | Criterio | Estado | Evidencia o hueco |
|---:|---|---|---|
| 1 | Autorización y metodología | Cumplido | Juanjo autorizó S0; incremental sustituye Waterfall |
| 2 | Matriz canónica US → sprint | Cumplido | `docs/matriz-trazabilidad.md` |
| 3 | Documento con versión y hash | Cumplido con discrepancia | SHA-256 registrado; v46/v22-v44 sin resolver |
| 4 | Rama principal, README, `.gitignore`, licencia | Cumplido al subir a `main` | MIT solo código |
| 5 | Clon limpio instala | Cumplido local | Copia limpia con `npm ci` y `npm run check` |
| 6 | Compila | Cumplido | Vite build |
| 7 | TypeScript estricto | Cumplido | `tsc --noEmit` |
| 8 | Unitarias iniciales | Cumplido | 5/5 |
| 9 | E2E en CI | Cumplido | Ejecución CI S0 n.º 1 en verde, con Playwright Chromium |
| 10 | Actions con ejecución real | Cumplido | https://github.com/juanjo1985-afk/academia-superheroes-mate-6/actions/runs/52766183872, Success en 46 s |
| 11 | IndexedDB tras recarga | Cumplido en Chromium E2E | Dato sintético recuperado tras `reload` |
| 12 | Modelo de perfil y JSON aprobados | Parcial | Implementado y probado; aprobación PO específica pendiente |
| 13 | QA ausente de producción | Cumplido | Verificador automático del build |
| 14 | Sin datos reales ni secretos | Cumplido en S0 | Solo datos sintéticos; revisión de archivos |
| 15 | Accesibilidad base comprobada | Parcial | Teclado y movimiento reducido E2E; falta lector de pantalla/dispositivos |
| 16 | Banco inventariado no validado | Parcial | 440 registros y plan; responsable docente formal pendiente |
| 17 | Oleadas UX y standby | Cumplido | `docs/ux-accesibilidad.md`; accesorios excluidos |
| 18 | Riesgos, decisiones y trazabilidad | Cumplido | Documentos actualizados |
| 19 | Firma PO/QA | Cumplido | Juanjo aceptó S0 el 30 dic 2026 y pidió preparar decisiones de S1 |
| 20 | S1 listo sin bloqueos | Parcial | Base lista; faltan decisiones de perfiles/PIN y responsables |

## GitHub

- Repo privado: `juanjo1985-afk/academia-superheroes-mate-6`.
- La primera subida inicializó el repo con un commit inicial y README vacío.
- Commit S0 verificado: `fb149858ad821cad6a03e101f31210fd6e920d15`.
- Árbol remoto verificado archivo a archivo: 41/41 idénticos a local.
- `.github/workflows/ci.yml` no pudo subirse por el conector: la GitHub App devolvió 403 al crear el árbol con workflow. Se subió después por la web de GitHub en el commit `5be1e478e9b7e9ea44655bcb644356a11b3ad4a3`.
- Actions: ejecución CI S0 n.º 1 en verde, Success en 46 s: https://github.com/juanjo1985-afk/academia-superheroes-mate-6/actions/runs/52766183872.

## Dictamen de cierre

S0 queda técnicamente construido, probado localmente, subido a GitHub y con CI verde. Criterios: 16 cumplidos y 4 parciales. Juanjo aceptó S0 el 30 dic 2026 y pidió preparar las decisiones de S1 una a una; S1 no empieza hasta cerrarlas y autorizarlo.
