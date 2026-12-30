# Cierre del Sprint 1

Fecha: 30 de diciembre de 2026.

## Alcance realizado

- Selector de perfiles, máximo 5, con avatar compuesto y alias.
- Crear y editar perfil con alias libre de 2 a 16 caracteres, único sin distinguir mayúsculas ni acentos.
- Avatar con 128 combinaciones: 2 bases × 4 peinados × 4 tonos de piel × 4 trajes. Sin accesorios.
- Persistencia IndexedDB v2 y migración de perfiles v1 al leer.
- PIN adulto obligatorio de 4 dígitos con PBKDF2-SHA256, 210.000 iteraciones, sal aleatoria, bloqueo de 5 minutos tras 5 fallos y sesión de 10 minutos.
- Clave de recuperación mostrada una vez, guardada solo como verificador; recuperación obliga a PIN nuevo y genera clave nueva.
- Panel de adulto S1: perfiles, ajustes de accesibilidad, cambio de PIN y estado de datos. Progreso detallado S4 y JSON S9 marcados como futuros.
- Borrar perfil y reiniciar progreso con doble confirmación y reautenticación PIN.
- Fondos de escritorio y móvil aportados, escudo aportado y recorrido HTML con capturas reales.

## Evidencia

- Unitarias: alias, 128 combinaciones, reinicio, IndexedDB, PIN, PBKDF2, clave y bloqueo.
- E2E Chromium: crear perfil y persistencia tras recarga; panel, editar, reiniciar y borrar; recuperación de PIN; teclado y movimiento reducido.
- Build de producción sin API QA ni identidad pirata.
- Compuestos visuales revisados en hojas de contacto: 8 trajes, 8 peinados y 4 tonos.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Selector máximo 5 | Cumplido | Crear bloqueado al llegar a 5 |
| Alias libre sin nombre real | Cumplido | Único normalizado |
| Avatar 128 combinaciones | Cumplido con limitación visual | Trajes de proporción más adulta; franja de brazo visible en algunos compuestos |
| Persistencia y migración | Cumplido | IndexedDB v2, migración al leer |
| PIN y bloqueo | Cumplido | PBKDF2-SHA256 documentado |
| Recuperación una vez | Cumplido | Nueva clave tras recuperar |
| Panel adulto S1 | Cumplido | JSON y progreso detallado futuros honestos |
| Borrar/reiniciar | Cumplido | Doble confirmación más PIN |
| Accesibilidad | Parcial | Teclado, foco, contraste y movimiento reducido; falta lector de pantalla y dispositivos reales |
| Seguridad/privacidad | Cumplido en S1 | Sin datos reales en repo ni pruebas |
| Recorrido HTML | Cumplido | Capturas reales de todas las pantallas S1 |
| GitHub y CI | Cumplido | Commit `bfd4561`, Actions n.º 4 Success en 48 s: https://github.com/juanjo1985-afk/academia-superheroes-mate-6/actions/runs/52777070630 |

## No probado

Lector de pantalla, dispositivos físicos, otros navegadores, alumnado, validación docente, catalán, derechos de imágenes y publicación.
