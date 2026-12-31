# Cierre del Sprint 8

Fecha: 31 de diciembre de 2026. Autorizado por Juanjo («Autorizo S8»)
tras aceptar S7.

## Alcance

- Omega Prime se desbloquea al completar los 54 temas y ganar los
  6 villanos. Estados bloqueado, disponible y ganado visibles en
  mapa, vista Omega, Mi progreso y panel de adulto, con conteos
  temas/villanos, combates y mejor resultado.
- Combate final de 30 preguntas del banco bruto NO_VALIDADO,
  5 por zona repartidas entre sus temas; al repetir rota el arranque
  de cada zona. Solo se gana con 30 de 30, sin mayoría.
- Igual que villanos: 3 intentos por pregunta, ayuda progresiva y
  −1 corazón por fallo; sin corazones el combate se detiene y se va
  al repaso. Los fallos dejan el ejercicio pendiente de repaso y
  acertarlo lo retira. Actúa la habilidad del héroe activo (Voltix,
  Metrón, Geometrix, Nébula; Fractia en el repaso). La recompensa es
  fija y Quantor no la altera.
- Primera victoria: 150 créditos e insignia Omega única, idempotente
  por operación `omega-prime`, sin mascota. Repetir y volver a hacer
  30 de 30 da 50 créditos; cualquier otro resultado, 0.
- Esquema de perfil y exportación v7 con `combates`, `mejorAciertos`
  y `derrotadoEn` en Omega y sin mascota; migración v1-v6 que
  conserva victoria, insignia y recompensa previas.
- Huecos de imagen S8 con fallback: 4 pendientes; 16 en total
  S6+S7+S8.

## Evidencia

- Unitarias S8 (8): placeholders, bloqueo 54+6, selección 30 con
  5 por zona y rotación, 29/30 sin recompensa, primera victoria
  150 + insignia idempotente sin mascota, repetición 50/0, Quantor
  sin efecto en la recompensa fija y migración v6→v7.
- E2E Chromium S8: Omega bloqueado con conteos, desbloqueo con
  54 temas y 6 villanos sintéticos, fallo con −1 corazón, combate
  ganado 30/30 con insignia y +150 créditos, estado ganado
  persistente tras recarga y en Mi progreso.
- Recorrido HTML con capturas reales de todas las pantallas.

## Criterios

| Criterio | Estado | Nota |
|---|---|---|
| Desbloqueo 54 temas y 6 villanos | Cumplido | Estados en mapa/Omega/progreso/panel |
| 30 preguntas, 5 por zona | Cumplido | Banco NO_VALIDADO, rotación al repetir |
| Victoria solo 30 de 30 | Cumplido | 29/30 no da recompensa |
| Igual que villanos | Cumplido | 3 intentos, corazones, habilidades |
| 150 créditos e insignia sin mascota | Cumplido | Única, idempotente |
| Repetir 50 créditos si 30/30 | Cumplido | Sin pleno, 0 |
| Imágenes S8 | Pendiente de Juanjo | 4 huecos; 16 con S6+S7 |
| Accesibilidad | Parcial | Falta lector de pantalla y dispositivos |
| GitHub y CI | Pendiente de verificación tras subida | No declarar verde sin ejecución real |

No probado: lector de pantalla, dispositivos, otros navegadores,
alumnado, validación docente del banco, catalán, derechos y publicación.
JSON es S9 y no se finge.
