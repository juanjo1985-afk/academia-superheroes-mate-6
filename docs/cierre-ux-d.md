# Sprint UX-D — cierre

Autorizado por Juanjo el 1 ene 2027 («Vamos a por el siguiente»), tras
decidir el 31 dic 2026 la revelación progresiva. Alcance del PDF UX/UI:
UX-11, UX-18, UX-19, UX-12, UX-14 y UX-15. Todo sigue **NO_VALIDADO**.

## Hecho

- UX-11 revelación progresiva (`src/dominio/revelacion.ts`): día 1 mapa,
  ejercicios, corazones y progreso simple, sin Equipo/Villanos/Omega en
  la nav ni en el mapa y sin dominio fino. Equipo aparece al completar la
  primera zona, Villanos al cerrar alguna zona y Omega al desbloquearlo
  (54 temas y 6 villanos). Un perfil que ya reclutó héroes, combatió o
  jugó contra Omega nunca pierde el acceso a lo ya usado.
- UX-18 empty states con CTA: equipo sin héroes, villanos sin revelar,
  Omega sin revelar, desafío final y villano de zona en mapa/zona/progreso
  y glosario sin resultados; cada uno con 1 frase de qué falta y 1 CTA al
  siguiente paso.
- UX-19 contraste sobre fondos: `--texto-suave` a #334155, placas sobre
  ilustración al 95-97 % de blanco, estados bloqueados sin opacidad que
  rebaje el contraste y contraste alto con fondos opacos y bordes negros.
- UX-12 economía unificada: «energía» como único término en superficie
  alumno y también en panel/importación; tarjeta «¿Qué es esto?» en Mi
  progreso con corazón, estrella, energía, héroe y villano en lenguaje
  de niño (héroe/villano como «aparecerá» hasta revelarse).
- UX-14 toggles con estado explícito: «Contraste alto: activado»,
  «Lectura en voz alta: activada» y así en los 6 ajustes, en Ajustes y
  en el panel de adulto.
- UX-15 diálogos: foco atrapado y Escape ya existían; ahora Escape cierra
  también salida y PIN de perfil, y al cancelar/Escape el foco vuelve al
  control que abrió el diálogo (abrir zona, reclutar, exportar, borrar/
  reiniciar, salida y PIN de perfil). Botones de diálogo a ancho completo
  en móvil (≤640 px), incluido el formulario de PIN de perfil.

## Pruebas (1 ene 2027)

- Vitest con cobertura: 153/153 en una ronda limpia; líneas 90,17 %,
  sentencias 84,69 %, funciones 91,77 %, ramas 75,85 % sobre
  `src/**/*.ts` salvo `src/activos/**` y `src/vite-env.d.ts`
  (umbral de líneas 80 %).
- Playwright Huawei Mate 8 (emulación), afectados UX-D: 10/10 en verde
  entre rondas (no una sola ronda limpia): P0, P1, Seguridad+P2/P3,
  UX-B y UX-C en la primera; S6, S7 y S8 tras corregir locators; S9 axe
  y completo juego básico aislados. En el camino se corrigieron: CTA
  duplicado de reclutar en el empty state, «1 estrellas» → «1 estrella»,
  el test S9 cerraba «Más» ya abierto en panel y el helper de
  desbordamiento marcaba la nav móvil desplazable de UX-C.
- Recorrido: 66 capturas (`docs/recorrido-ux-d.html`), revisadas a ojo
  mapa y progreso día 1, Equipo revelado sin héroes y mapa Mate 8.
- Build de producción OK, sin API QA ni identidad pirata. Actions no
  verificado en esta subida, por instrucción de Juanjo.

## No hecho / siguientes

- Revisión humana: validación docente (paquete preparado), currículo de
  Cataluña, corrección es/ca y catalán, piloto con alumnado,
  NVDA/VoiceOver y dispositivos físicos. `ci.yml` con WebKit sigue
  pendiente de subida manual; no se afirma CI verde remoto.
