# Cierre del Sprint 10

Fecha: 31 de diciembre de 2026. Autorizado por Juanjo
(«Autorizo S10 y publicar») tras aceptar S9.

## Alcance

- Build de GitHub Pages con base `/academia-superheroes-mate-6/` cuando
  `VITE_PAGES=1` o `npm run build:pages`; local/CI siguen en raíz.
- Workflow `.github/workflows/publicar.yml` listo: instala, comprueba
  tipos y unitarias, construye con base Pages, sube artefacto `dist` y
  despliega con `deploy-pages`. Si la app de GitHub no tiene permiso de
  workflows, Juanjo debe subirlo manualmente; no se declara subido sin
  confirmación remota.
- Aviso permanente visible **NO_VALIDADO** en todas las pantallas, pie y
  vista Publicación; práctica supervisada, no material oficial cerrado.
- Castellano activo; catalán desactivado hasta revisión humana, sin
  selector catalán ofrecido.
- Privacidad local visible: sin cuentas ni servidor propio, datos solo
  en el dispositivo, alias inventado.
- Vista Publicación con destino/base, banco, privacidad, idioma, 16
  imágenes pendientes con fallback, responsable Juanjo sin revisión
  externa, MIT solo código y ruta S0-S10.
- Acta en `docs/acta-publicacion-s10.md` y decisiones D-S10-01 a 07.

## No hecho en este sprint

No se cambió la visibilidad del repositorio ni se activó GitHub Pages:
lo hace Juanjo en el navegador tras la entrega. Tampoco se validó el
banco, no se activó catalán, no se licenció contenido/imágenes y no se
hizo revisión externa, lector de pantalla manual ni prueba con alumnado.

## Evidencia

- TypeScript strict OK.
- Vitest 76/76 (3 nuevas S10).
- Build normal OK y build Pages OK; `dist/index.html` de Pages referencia `/academia-superheroes-mate-6/assets/...`. Aviso conocido de chunk grande por imágenes embebidas; producción sin QA ni identidad pirata.
- Playwright Chromium 14/14, incluida vista Publicación con axe sin violaciones.
- Recorrido HTML 57 capturas con datos sintéticos.
