# Errores y ayudas en todos los ejercicios — Huawei Mate 8 (31 dic 2026)

Pedido por Juanjo: «Pasando por TODOS los ejercicios, pantallas incluyendo
errores y ayudas» y «TODAS las pantallas, ninguna fuera», solo Huawei
Mate 8 (emulación Chromium 360×640 CSS, DPR 3; no dispositivo físico).

## Suite permanente

`tests/e2e/errores-ayudas.spec.ts` (13 pruebas: 9 partes de tema por zona
y 4 cuartos de refuerzo). Cada ejercicio se agota uno a uno en el
navegador con 3 fallos forzados:

- Tras el 1.er fallo: feedback «No es correcto… Te quedan 2 intentos» y
  1 ayuda exacta (pista suave, propia o genérica).
- Tras el 2.º fallo: feedback con 1 intento restante y 2 ayudas exactas
  (suave + fuerte).
- Tras el 3.er fallo: «Se acabaron los intentos», las 3 ayudas exactas
  (suave + fuerte + ejemplo guiado), respuesta correcta visible y sin
  desbordamiento horizontal en la pregunta con ayudas y solución.

Corazones: en reto cada fallo cuesta 1 corazón (máx. 5). La suite adelanta
el reloj emulado 60 min antes de cada fallo salvo el primero, usando la
recuperación real del diseño (+1 corazón/hora); quedan siempre 4 tras cada
fallo y la sesión no se detiene. En repaso no se pierden corazones, por
diseño. El refuerzo entra en lotes parametrizados de 5 como errores
pendientes y cada ejercicio se agota uno a uno en la sesión real.

## Conteos exactos (31 dic 2026, Mate 8)

| Grupo | Ejercicios | Errores forzados | Ayudas comprobadas | Opción múltiple | Escrita | Pista propia | Pista genérica |
|---|---:|---:|---:|---:|---:|---:|---:|
| Tema | 332 | 996 | 1.992 | 30 | 302 | 197 | 135 |
| Refuerzo | 108 | 324 | 648 | 0 | 108 | 54 | 54 |
| **Total** | **440** | **1.320** | **2.640** | **30** | **410** | **251** | **189** |

Ayudas comprobadas = suma de ayudas visibles verificadas tras cada fallo
(1+2+3 por ejercicio). Los 440 terminaron agotados con solución visible.

Por zona (tema): Poder Numérico 98, Fracciones 42, Recursos 30, Medidas
42, Geométrico 45, Desafío Supremo 75. La opción múltiple está solo en la
zona 6 (30). Fracciones no tiene ninguna pista propia (42 genéricas).

## Fallo real encontrado y corregido

La 3.ª ayuda («Ejemplo guiado») nunca era visible: al agotarse los
intentos la vista ocultaba las ayudas por estar la pregunta resuelta.
Corregido en reto, repaso, combate y Omega: con la solución mostrada las
ayudas siguen visibles; al acertar se ocultan como antes.

## Pantallas: inventario y conteo

Las 27 vistas de la app están alcanzadas en Playwright Mate 8 entre
`arranque.spec.ts`, `completo.spec.ts` y `publicacion.spec.ts`: selector,
editor, pin-inicial, clave, pin, recuperar, pin-nuevo, panel, mapa, zona,
tema, reto, resultado, progreso, equipo, repaso, repaso-reto,
repaso-resultado, villanos, villano, combate, combate-resultado, omega,
omega-combate, omega-resultado, glosario y ruta (publicación).

`completo.spec.ts` comprobó 73 pantallas/estados con axe WCAG 2.2 AA y sin
desbordamiento: selector sin/con perfil, glosario completo/búsqueda/sin
resultados/filtro tema/desde tema, publicación, mapa (tras crear perfil,
zonas bloqueadas, sin corazones, villano disponible, todo completado),
diálogo abrir zona, zona 1 y las 6 zonas completadas, zona con progreso,
tema explicación y sin corazones, 9 explicaciones con axe (una por parte),
reto primera pregunta y fallo con ayuda, resultado tema completado,
progreso y progreso con insignia, equipo sin reclutar/diálogo
reclutar/héroe activo/todos reclutados, repaso introducción/primera
pregunta/fallo con solución/resultado sin completar/completado, villanos
bloqueados/uno disponible/uno ganado y detalle bloqueado/disponible/
ganado, combate primera pregunta/fallo con ayuda/resultado ganado, Omega
bloqueado/disponible/combate/fallo/resultado ganado/ganado, panel de
adulto y con ajustes, diálogo exportar, vista previa e importación
rechazada, diálogo borrar pasos 1-2, entrada PIN, recuperación, PIN nuevo
y clave nueva. `arranque.spec.ts` añade editor de perfil, PIN inicial,
clave inicial, diálogos reiniciar/borrar con PIN incorrecto, teclado y
movimiento reducido, importar añadiendo/sustituyendo. La suite de errores
añade resultado de tema no completado («Casi, a reforzar») en los 54 temas.

Estados no cubiertos en navegador (sí en unitarias/DOM donde consta):
resultado de combate de villano perdido, resultado Omega no perfecto,
pista extra de Nébula y habilidades de Geometrix/Fractia/Metrón en
navegador. Ninguna vista quedó fuera; esos son estados, no pantallas.

## Resultado de la ronda

- Playwright Mate 8, las 4 suites: 42/43 en la ronda completa (34,1 min);
  S5 falló por timeout con el botón «Siguiente pregunta» no estable bajo
  carga paralela y pasó aislado en 13 s. Las 43 pruebas quedan verdes,
  pero no en una única ronda limpia.
- Vitest 126/126 (16 ficheros). Cobertura: líneas 94,25 %, sentencias
  88,85 %, funciones 94,74 %, ramas 78,24 % (umbral 80 % de líneas).
- Build de producción correcto, sin API QA ni identidad pirata.
