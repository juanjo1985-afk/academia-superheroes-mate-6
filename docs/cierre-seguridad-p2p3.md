# Sprint Seguridad+P2/P3 — cierre

Autorizado por Juanjo el 31 dic 2026 («Autorizo Sprint Seguridad+P2/P3»),
con dos decisiones expresas: exportación JSON **en claro documentada** y
**PIN de adulto de 6 a 8 dígitos**. Todo sigue **NO_VALIDADO**.

## Fase A (auditoría de código)

- Privacidad formal en Ajustes, panel de adulto y Publicación: responsable
  en casa/centro, finalidad, solo dispositivo, sin cesión, borrado de
  perfil y JSON en claro como dato personal.
- Inventario por asset en `docs/inventario-assets.md` (S1 agrupado, 44
  archivos S2-S8 con nombre) y créditos/derechos dentro de la app
  (panel y Publicación).
- Residuales documentados en `docs/seguridad-privacidad.md`: PIN antiguo
  de 4 verificable para migrar, PIN de alumno de 4 y JSON sin cifrar.

## Seguridad

- PIN de adulto nuevo (crear, recuperar y cambiar): 6 a 8 dígitos.
- Verificación (entrar, borrar/reiniciar, exportar, importar): acepta
  4 a 8 dígitos para que el PIN antiguo siga entrando; se recomienda
  cambiarlo en el panel. Sin migración forzada que bloquee a nadie.
- PIN opcional del alumno: sigue en 4 dígitos, residual documentado.
- Exportación: sigue en claro por decisión de Juanjo, con aviso visible
  al exportar y en privacidad. Sin PIN/hash/clave en el JSON.

## P2/P3 automatizables (PP-17 a PP-29)

- PP-17: «Estás aquí» textual; Panel/Publicación discretos (borde
  discontinuo) y ocultos en modo simple.
- PP-18: selección con ✓ y borde grueso, no solo color; deshabilitados
  con motivo visible (zona sin estrellas, tema bloqueado).
- PP-19: contraste alto retira fondos ilustrados; texto grande 125 % con
  interlineado y línea más corta; `prefers-contrast` respetado.
- PP-20/23: glosario del tema dentro de la pregunta («Palabras de este
  tema»), sin abandonar la sesión ni costar corazones.
- PP-25: «Tu aprendizaje» en Mi progreso (dominio y reflexión de
  estrategia); repetición ya revalorizada en P1.
- PP-27: emoji de Escuchar con `aria-hidden`; alt descriptivos previos.
- PP-28: imágenes de héroe/villano/Omega más compactas en móvil.

## No hecho / pendiente humano

- PP-21 (foco tras error), PP-22 (contextos/sesgo), PP-24 (matriz
  ejercicio→objetivo) y PP-26 (guía de estilo completa): requieren
  revisión docente/editorial; no se afirma su cierre.
- PP-29: piloto con alumnado real; NVDA/VoiceOver y dispositivos físicos.
- Validación docente, currículo de Cataluña, catalán, derechos por
  imagen y revisión legal/privacidad formal.
- `ci.yml` con WebKit preparado en local; la app de GitHub no puede subir
  workflows, así que sigue pendiente de subida manual. No se afirma CI
  verde remoto.
