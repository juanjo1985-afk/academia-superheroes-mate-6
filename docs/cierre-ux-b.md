# Sprint UX-B — cierre

Autorizado por Juanjo el 1 ene 2027 («Sigue UX-B»), con decisión expresa
previa: **PIN al entrar en adulto**. Alcance del PDF UX/UI: UX-04,
UX-02 opción A, UX-03 y UX-13. Todo sigue **NO_VALIDADO**.

## Hecho

- UX-04 nav por rol: con perfil alumno, nav primaria Mapa, Mi
  progreso, Equipo, Repaso, Villanos, Omega, Glosario, Ajustes y
  Perfiles. «Panel de adulto» y «Publicación» quedan bajo «Más 🔒»;
  en modo simple siguen ocultos. El mapa ya no trae botón directo al
  panel.
- UX-02 opción A: crear el primer perfil lleva directamente al mapa,
  sin PIN. El PIN de adulto (6 a 8 dígitos) se crea la primera vez
  que se entra en la zona de adulto; crear un segundo perfil también
  pasa por esa puesta en marcha. Perfiles y PIN existentes no cambian:
  el PIN antiguo de 4 sigue entrando para migrar.
- UX-03 clave ineludible: tras crear PIN o recuperarlo, pantalla
  completa sin cabecera ni navegación, copiar/descargar, aviso «Sin
  esta clave no podrás recuperar el acceso si olvidas el PIN. No la
  guardes en el mismo dispositivo del alumno» y checkbox obligatorio
  «La he guardado en un sitio seguro» para continuar. Atrás del
  navegador y cierre/recarga avisan o se quedan en la clave.
- UX-13 corazones positivos: «El repaso te ayuda a recuperar
  corazones», «Siguiente corazón en X min», a 0 «Toca repasar para
  recuperar corazones» y un solo mensaje con una acción al perder el
  último corazón. Reglas sin cambio: repaso a 0 recupera 1 y tiempo
  1 cada 30 min (Metrón 20).

## No hecho / siguientes sprints

- UX-C: jerarquía de pregunta, estados del mapa, glosario↔tema y
  cabecera compacta móvil.
- UX-D: revelación progresiva (decidida), empty states, contraste,
  toggles con estado y diálogos.
- Humano: validación docente, currículo, catalán, piloto,
  NVDA/VoiceOver y dispositivos físicos. `ci.yml` con WebKit sigue
  pendiente de subida manual; no se afirma CI verde remoto.
