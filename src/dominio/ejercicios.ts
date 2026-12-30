export interface Ejercicio {
  id: string;
  codigoMat: string;
  enunciado: string;
  opciones: string[] | null;
  respuesta: string;
  pista: string | null;
}

/** Banco bruto NO_VALIDADO: ejercicios de tema S3. */
export const EJERCICIOS: Ejercicio[] = [
 {
  "id": "EJ-MAT01-T01",
  "codigoMat": "MAT-01",
  "enunciado": "Escribe el valor del 7 en 47.203,065.",
  "opciones": null,
  "respuesta": "7.000",
  "pista": "Localiza la columna de millares."
 },
 {
  "id": "EJ-MAT01-T02",
  "codigoMat": "MAT-01",
  "enunciado": "Descompón 6.040,208.",
  "opciones": null,
  "respuesta": "6.000 + 40 + 0,2 + 0,008",
  "pista": "Separa posiciones no nulas."
 },
 {
  "id": "EJ-MAT01-T03",
  "codigoMat": "MAT-01",
  "enunciado": "Ordena 3,09; 3,109; 3,9.",
  "opciones": null,
  "respuesta": "3,09 < 3,109 < 3,9",
  "pista": "Escribe 3,090; 3,109; 3,900."
 },
 {
  "id": "EJ-MAT01-T04",
  "codigoMat": "MAT-01",
  "enunciado": "Un compañero afirma 0,45 > 0,5 porque 45 > 5. ¿Es correcto?",
  "opciones": null,
  "respuesta": "No: 0,45 < 0,50.",
  "pista": "Compara centésimas con centésimas."
 },
 {
  "id": "EJ-MAT01-T05",
  "codigoMat": "MAT-01",
  "enunciado": "Valor del 6 en 16.204,083..",
  "opciones": null,
  "respuesta": "6.000.",
  "pista": "localiza los millares; pista 2: compara 16.204 con 10.204."
 },
 {
  "id": "EJ-MAT01-T06",
  "codigoMat": "MAT-01",
  "enunciado": "Descompón 8.030,406..",
  "opciones": null,
  "respuesta": "8.000 + 30 + 0,4 + 0,006.",
  "pista": "anota las posiciones no nulas."
 },
 {
  "id": "EJ-MAT01-T07",
  "codigoMat": "MAT-01",
  "enunciado": "Ordena 2,305; 2,35; 2,053..",
  "opciones": null,
  "respuesta": "2,053 < 2,305 < 2,35.",
  "pista": "iguala a tres decimales: 2,305; 2,350; 2,053."
 },
 {
  "id": "EJ-MAT01-T08",
  "codigoMat": "MAT-01",
  "enunciado": "valor del 8 en 482.015.",
  "opciones": null,
  "respuesta": "80.000",
  "pista": null
 },
 {
  "id": "EJ-MAT01-T09",
  "codigoMat": "MAT-01",
  "enunciado": "descomponer 709.306.",
  "opciones": null,
  "respuesta": "700.000 + 9.000 + 300 + 6",
  "pista": null
 },
 {
  "id": "EJ-MAT01-T10",
  "codigoMat": "MAT-01",
  "enunciado": "ordenar 90.099, 90.909 y 99.009.",
  "opciones": null,
  "respuesta": "90.099 < 90.909 < 99.009",
  "pista": null
 },
 {
  "id": "EJ-MAT02-T01",
  "codigoMat": "MAT-02",
  "enunciado": "Redondea 8,376 a centésimas.",
  "opciones": null,
  "respuesta": "8,38",
  "pista": "Mira la milésima."
 },
 {
  "id": "EJ-MAT02-T02",
  "codigoMat": "MAT-02",
  "enunciado": "Redondea 2.650 a centenas con la convención escolar de empates hacia arriba.",
  "opciones": null,
  "respuesta": "2.700",
  "pista": "2.650 está a igual distancia de 2.600 y 2.700."
 },
 {
  "id": "EJ-MAT02-T03",
  "codigoMat": "MAT-02",
  "enunciado": "Estima 39 × 19 como 40 × 20; calcula el valor exacto y el error absoluto.",
  "opciones": null,
  "respuesta": "800; 741; 59.",
  "pista": "Error = |800 − 741|."
 },
 {
  "id": "EJ-MAT02-T04",
  "codigoMat": "MAT-02",
  "enunciado": "Al redondear 5,249 a décimas, alguien escribe 5,3. Corrige.",
  "opciones": null,
  "respuesta": "5,2, porque la centésima es 4.",
  "pista": "Mira solo la cifra inmediata a la derecha de las décimas."
 },
 {
  "id": "EJ-MAT02-T05",
  "codigoMat": "MAT-02",
  "enunciado": "Redondea 7,846 a centésimas..",
  "opciones": null,
  "respuesta": "7,85.",
  "pista": "observa la milésima (6)."
 },
 {
  "id": "EJ-MAT02-T06",
  "codigoMat": "MAT-02",
  "enunciado": "Redondea 3.475 a centenas..",
  "opciones": null,
  "respuesta": "3.500.",
  "pista": "está entre 3.400 y 3.500; compara distancias."
 },
 {
  "id": "EJ-MAT02-T07",
  "codigoMat": "MAT-02",
  "enunciado": "Estima 49 × 21 con 50 × 20; calcula el resultado exacto y el error absoluto..",
  "opciones": null,
  "respuesta": "estimación 1.000, exacto 1.029, error 29.",
  "pista": "error = |estimación − exacto|."
 },
 {
  "id": "EJ-MAT02-T08",
  "codigoMat": "MAT-02",
  "enunciado": "6.384 a decenas.",
  "opciones": null,
  "respuesta": "6.380",
  "pista": null
 },
 {
  "id": "EJ-MAT02-T09",
  "codigoMat": "MAT-02",
  "enunciado": "14.650 a centenas.",
  "opciones": null,
  "respuesta": "14.700",
  "pista": null
 },
 {
  "id": "EJ-MAT02-T10",
  "codigoMat": "MAT-02",
  "enunciado": "estima 198 × 49 y comprueba el orden de magnitud.",
  "opciones": null,
  "respuesta": "200 × 50 ≈ 10.000 (exacto 9.702)",
  "pista": null
 },
 {
  "id": "EJ-MAT03-T01",
  "codigoMat": "MAT-03",
  "enunciado": "Convierte XXXIV a decimal.",
  "opciones": null,
  "respuesta": "34",
  "pista": "XXX = 30; IV = 4."
 },
 {
  "id": "EJ-MAT03-T02",
  "codigoMat": "MAT-03",
  "enunciado": "Escribe 84 en números romanos.",
  "opciones": null,
  "respuesta": "LXXXIV",
  "pista": "80 + 4."
 },
 {
  "id": "EJ-MAT03-T03",
  "codigoMat": "MAT-03",
  "enunciado": "Escribe 199 en números romanos.",
  "opciones": null,
  "respuesta": "CXCIX",
  "pista": "100 + 90 + 9."
 },
 {
  "id": "EJ-MAT03-T04",
  "codigoMat": "MAT-03",
  "enunciado": "¿Es válida la escritura IC para 99? Corrígela.",
  "opciones": null,
  "respuesta": "No; XCIX.",
  "pista": "I solo puede restarse de V o X."
 },
 {
  "id": "EJ-MAT03-T05",
  "codigoMat": "MAT-03",
  "enunciado": "Convierte XXVII..",
  "opciones": null,
  "respuesta": "27.",
  "pista": "suma 10 + 10 + 5 + 1 + 1."
 },
 {
  "id": "EJ-MAT03-T06",
  "codigoMat": "MAT-03",
  "enunciado": "Escribe 146 en romano..",
  "opciones": null,
  "respuesta": "CXLVI.",
  "pista": "100 + 40 + 6."
 },
 {
  "id": "EJ-MAT03-T07",
  "codigoMat": "MAT-03",
  "enunciado": "Corrige IC para 99..",
  "opciones": null,
  "respuesta": "XCIX.",
  "pista": "90 = XC y 9 = IX; I no puede restarse a C."
 },
 {
  "id": "EJ-MAT03-T08",
  "codigoMat": "MAT-03",
  "enunciado": "XIV a decimal.",
  "opciones": null,
  "respuesta": "14",
  "pista": null
 },
 {
  "id": "EJ-MAT03-T09",
  "codigoMat": "MAT-03",
  "enunciado": "68 a romano.",
  "opciones": null,
  "respuesta": "LXVIII",
  "pista": null
 },
 {
  "id": "EJ-MAT03-T10",
  "codigoMat": "MAT-03",
  "enunciado": "detectar el error en IL para 49.",
  "opciones": null,
  "respuesta": "49 se escribe XLIX, no IL",
  "pista": null
 },
 {
  "id": "EJ-MAT04-T01",
  "codigoMat": "MAT-04",
  "enunciado": "Ordena −5, +1, −2 y 0 de menor a mayor.",
  "opciones": null,
  "respuesta": "−5 < −2 < 0 < +1",
  "pista": "Lee la recta de izquierda a derecha."
 },
 {
  "id": "EJ-MAT04-T02",
  "codigoMat": "MAT-04",
  "enunciado": "Una temperatura pasa de −6 °C a +3 °C. ¿Variación?",
  "opciones": null,
  "respuesta": "+9 °C",
  "pista": "Final menos inicial."
 },
 {
  "id": "EJ-MAT04-T03",
  "codigoMat": "MAT-04",
  "enunciado": "Un ascensor va de −2 a +4 y luego baja a +1. Calcula cambio neto y distancia total.",
  "opciones": null,
  "respuesta": "Cambio neto +3 plantas; distancia total 6 + 3 = 9 plantas.",
  "pista": "Separa desplazamiento con signo y recorrido total."
 },
 {
  "id": "EJ-MAT04-T04",
  "codigoMat": "MAT-04",
  "enunciado": "Una persona dice que la distancia entre −4 y +2 es −6. Corrige.",
  "opciones": null,
  "respuesta": "La distancia es 6 unidades; la variación de −4 a +2 es +6.",
  "pista": "La distancia nunca es negativa."
 },
 {
  "id": "EJ-MAT04-T05",
  "codigoMat": "MAT-04",
  "enunciado": "Ordena −6, +2, −1, 0..",
  "opciones": null,
  "respuesta": "−6 < −1 < 0 < +2.",
  "pista": "recorre la recta de izquierda a derecha."
 },
 {
  "id": "EJ-MAT04-T06",
  "codigoMat": "MAT-04",
  "enunciado": "Temperatura de +4 °C a −3 °C: variación..",
  "opciones": null,
  "respuesta": "−7 °C.",
  "pista": "final − inicial = −3 − 4."
 },
 {
  "id": "EJ-MAT04-T07",
  "codigoMat": "MAT-04",
  "enunciado": "Un ascensor pasa de planta −3 a +5 y regresa a +1. ¿Cambio neto y distancia total?.",
  "opciones": null,
  "respuesta": "cambio +4 plantas; distancia 8 + 4 = 12 plantas.",
  "pista": "separa tramos y distingue distancia de cambio."
 },
 {
  "id": "EJ-MAT04-T08",
  "codigoMat": "MAT-04",
  "enunciado": "ordenar −7, 0, 3, −2.",
  "opciones": null,
  "respuesta": "−7 < −2 < 0 < 3",
  "pista": null
 },
 {
  "id": "EJ-MAT04-T09",
  "codigoMat": "MAT-04",
  "enunciado": "cambio de −3 a +5 °C.",
  "opciones": null,
  "respuesta": "+8 °C",
  "pista": null
 },
 {
  "id": "EJ-MAT04-T10",
  "codigoMat": "MAT-04",
  "enunciado": "ascensor de planta −2 a 6: ¿cuántas plantas sube?",
  "opciones": null,
  "respuesta": "8 plantas",
  "pista": null
 },
 {
  "id": "EJ-MAT05-T01",
  "codigoMat": "MAT-05",
  "enunciado": "24,8 + 6,75.",
  "opciones": null,
  "respuesta": "31,55",
  "pista": "Alinea 24,80 y 6,75."
 },
 {
  "id": "EJ-MAT05-T02",
  "codigoMat": "MAT-05",
  "enunciado": "70 − 28,65.",
  "opciones": null,
  "respuesta": "41,35",
  "pista": "Escribe 70,00."
 },
 {
  "id": "EJ-MAT05-T03",
  "codigoMat": "MAT-05",
  "enunciado": "13,45 € + 8,70 €; cambio de 30 €.",
  "opciones": null,
  "respuesta": "22,15 €; cambio 7,85 €",
  "pista": "Primero suma la compra."
 },
 {
  "id": "EJ-MAT05-T04",
  "codigoMat": "MAT-05",
  "enunciado": "¿Por qué 5,4 + 0,37 no es 5,41?.",
  "opciones": null,
  "respuesta": "Porque 5,40 + 0,37 = 5,77.",
  "pista": "Alinea décimas y centésimas."
 },
 {
  "id": "EJ-MAT05-T05",
  "codigoMat": "MAT-05",
  "enunciado": "Calcula 18,7 + 6,85..",
  "opciones": null,
  "respuesta": "25,55.",
  "pista": "18,70 + 6,85."
 },
 {
  "id": "EJ-MAT05-T06",
  "codigoMat": "MAT-05",
  "enunciado": "Calcula 100 − 48,375..",
  "opciones": null,
  "respuesta": "51,625.",
  "pista": "escribe 100,000."
 },
 {
  "id": "EJ-MAT05-T07",
  "codigoMat": "MAT-05",
  "enunciado": "Una compra de 15,80 € y 9,65 € se paga con 30 €. ¿Cambio?.",
  "opciones": null,
  "respuesta": "total 25,45 €; cambio 4,55 €.",
  "pista": "suma y luego resta."
 },
 {
  "id": "EJ-MAT05-T08",
  "codigoMat": "MAT-05",
  "enunciado": "14,6 + 2,35.",
  "opciones": null,
  "respuesta": "16,95",
  "pista": null
 },
 {
  "id": "EJ-MAT05-T09",
  "codigoMat": "MAT-05",
  "enunciado": "80 − 37,48.",
  "opciones": null,
  "respuesta": "42,52",
  "pista": null
 },
 {
  "id": "EJ-MAT05-T10",
  "codigoMat": "MAT-05",
  "enunciado": "50 € menos 12,75 € y 8,90 €.",
  "opciones": null,
  "respuesta": "28,35 €",
  "pista": null
 },
 {
  "id": "EJ-MAT06-T01",
  "codigoMat": "MAT-06",
  "enunciado": "17 × 6.",
  "opciones": null,
  "respuesta": "102",
  "pista": "10 × 6 + 7 × 6."
 },
 {
  "id": "EJ-MAT06-T02",
  "codigoMat": "MAT-06",
  "enunciado": "4,5 × 12.",
  "opciones": null,
  "respuesta": "54",
  "pista": "4,5 × (10 + 2)."
 },
 {
  "id": "EJ-MAT06-T03",
  "codigoMat": "MAT-06",
  "enunciado": "32 × 99.",
  "opciones": null,
  "respuesta": "3.168",
  "pista": "32 × (100 − 1)."
 },
 {
  "id": "EJ-MAT06-T04",
  "codigoMat": "MAT-06",
  "enunciado": "Corrige 7 × (20 + 3) = 140 + 3.",
  "opciones": null,
  "respuesta": "161; el 7 multiplica a ambos sumandos.",
  "pista": "Distributiva."
 },
 {
  "id": "EJ-MAT06-T05",
  "codigoMat": "MAT-06",
  "enunciado": "Calcula 16 × 7..",
  "opciones": null,
  "respuesta": "112.",
  "pista": "10 × 7 + 6 × 7."
 },
 {
  "id": "EJ-MAT06-T06",
  "codigoMat": "MAT-06",
  "enunciado": "Calcula 3,2 × 15..",
  "opciones": null,
  "respuesta": "48.",
  "pista": "3,2 × (10 + 5)."
 },
 {
  "id": "EJ-MAT06-T07",
  "codigoMat": "MAT-06",
  "enunciado": "Sin multiplicación larga, calcula 24 × 98..",
  "opciones": null,
  "respuesta": "24 × (100 − 2) = 2.352.",
  "pista": "resta dos grupos de 24 a 2.400."
 },
 {
  "id": "EJ-MAT06-T08",
  "codigoMat": "MAT-06",
  "enunciado": "13×8.",
  "opciones": null,
  "respuesta": "104",
  "pista": null
 },
 {
  "id": "EJ-MAT06-T09",
  "codigoMat": "MAT-06",
  "enunciado": "2,5×12.",
  "opciones": null,
  "respuesta": "30",
  "pista": null
 },
 {
  "id": "EJ-MAT06-T10",
  "codigoMat": "MAT-06",
  "enunciado": "18×99 sin algoritmo largo.",
  "opciones": null,
  "respuesta": "18×(100−1)=1.782",
  "pista": null
 },
 {
  "id": "EJ-MAT07-T01",
  "codigoMat": "MAT-07",
  "enunciado": "65 ÷ 8: cociente y resto.",
  "opciones": null,
  "respuesta": "8, resto 1",
  "pista": "8 × 8 = 64."
 },
 {
  "id": "EJ-MAT07-T02",
  "codigoMat": "MAT-07",
  "enunciado": "107 ÷ 9: cociente y resto.",
  "opciones": null,
  "respuesta": "11, resto 8",
  "pista": "9 × 11 = 99."
 },
 {
  "id": "EJ-MAT07-T03",
  "codigoMat": "MAT-07",
  "enunciado": "91 personas en vehículos de 20 plazas: ¿cuántos?.",
  "opciones": null,
  "respuesta": "5 vehículos",
  "pista": "Cuatro solo transportan 80."
 },
 {
  "id": "EJ-MAT07-T04",
  "codigoMat": "MAT-07",
  "enunciado": "¿Es posible 37 ÷ 5 = 6, resto 7?.",
  "opciones": null,
  "respuesta": "No: el resto debe ser menor que 5; cociente 7, resto 2.",
  "pista": "37 = 5 × 7 + 2."
 },
 {
  "id": "EJ-MAT07-T05",
  "codigoMat": "MAT-07",
  "enunciado": "Calcula 58 ÷ 7..",
  "opciones": null,
  "respuesta": "cociente 8, resto 2.",
  "pista": "7 × 8 = 56."
 },
 {
  "id": "EJ-MAT07-T06",
  "codigoMat": "MAT-07",
  "enunciado": "Reparte 95 cromos en sobres de 6. ¿Sobres completos y sobrantes?",
  "opciones": null,
  "respuesta": "15 sobres y 5 cromos.",
  "pista": "6 × 15 = 90."
 },
 {
  "id": "EJ-MAT07-T07",
  "codigoMat": "MAT-07",
  "enunciado": "Para transportar 83 alumnos en vehículos de 20 plazas, ¿cuántos vehículos hacen falta?",
  "opciones": null,
  "respuesta": "5.",
  "pista": "4 vehículos solo llevan 80."
 },
 {
  "id": "EJ-MAT07-T08",
  "codigoMat": "MAT-07",
  "enunciado": "36÷4.",
  "opciones": null,
  "respuesta": "9",
  "pista": null
 },
 {
  "id": "EJ-MAT07-T09",
  "codigoMat": "MAT-07",
  "enunciado": "125÷8, cociente y resto.",
  "opciones": null,
  "respuesta": "cociente 15 y resto 5",
  "pista": null
 },
 {
  "id": "EJ-MAT07-T10",
  "codigoMat": "MAT-07",
  "enunciado": "53 alumnos en autocares de 20 plazas: ¿cuántos?",
  "opciones": null,
  "respuesta": "3 autocares, porque 2 no bastan",
  "pista": null
 },
 {
  "id": "EJ-MAT08-T01",
  "codigoMat": "MAT-08",
  "enunciado": "199 + 57 mentalmente.",
  "opciones": null,
  "respuesta": "256",
  "pista": "200 + 57 − 1."
 },
 {
  "id": "EJ-MAT08-T02",
  "codigoMat": "MAT-08",
  "enunciado": "25 × 28 mentalmente.",
  "opciones": null,
  "respuesta": "700",
  "pista": "25 × 4 × 7."
 },
 {
  "id": "EJ-MAT08-T03",
  "codigoMat": "MAT-08",
  "enunciado": "Estima 59 × 21 como 60 × 20; exacto y error.",
  "opciones": null,
  "respuesta": "1.200; 1.239; error 39",
  "pista": "Error absoluto = |1.200 − 1.239|."
 },
 {
  "id": "EJ-MAT08-T04",
  "codigoMat": "MAT-08",
  "enunciado": "Corrige 398 + 205 = 400 + 205.",
  "opciones": null,
  "respuesta": "603; falta restar 2.",
  "pista": "Compensar exige deshacer el cambio."
 },
 {
  "id": "EJ-MAT08-T05",
  "codigoMat": "MAT-08",
  "enunciado": "Mentalmente 75 + 49..",
  "opciones": null,
  "respuesta": "124.",
  "pista": "75 + 50 − 1."
 },
 {
  "id": "EJ-MAT08-T06",
  "codigoMat": "MAT-08",
  "enunciado": "Mentalmente 25 × 16..",
  "opciones": null,
  "respuesta": "400.",
  "pista": "25 × 4 × 4."
 },
 {
  "id": "EJ-MAT08-T07",
  "codigoMat": "MAT-08",
  "enunciado": "Estima 79 × 31 como 80 × 30 y calcula error absoluto..",
  "opciones": null,
  "respuesta": "2.400; exacto 2.449; error 49.",
  "pista": "79 × (30 + 1)."
 },
 {
  "id": "EJ-MAT08-T08",
  "codigoMat": "MAT-08",
  "enunciado": "25×4.",
  "opciones": null,
  "respuesta": "100",
  "pista": null
 },
 {
  "id": "EJ-MAT08-T09",
  "codigoMat": "MAT-08",
  "enunciado": "398+207 mentalmente.",
  "opciones": null,
  "respuesta": "605",
  "pista": null
 },
 {
  "id": "EJ-MAT08-T10",
  "codigoMat": "MAT-08",
  "enunciado": "estima 49×21 y comprueba 1.029.",
  "opciones": null,
  "respuesta": "estimación 50×20=1.000, coherente con 1.029",
  "pista": null
 },
 {
  "id": "EJ-MAT09-T01",
  "codigoMat": "MAT-09",
  "enunciado": "Escribe los cinco primeros múltiplos positivos de 6..",
  "opciones": null,
  "respuesta": "6, 12, 18, 24, 30.",
  "pista": "suma 6 repetidamente."
 },
 {
  "id": "EJ-MAT09-T02",
  "codigoMat": "MAT-09",
  "enunciado": "Encuentra todos los divisores positivos de 24..",
  "opciones": null,
  "respuesta": "1, 2, 3, 4, 6, 8, 12, 24.",
  "pista": "parejas de factores."
 },
 {
  "id": "EJ-MAT09-T03",
  "codigoMat": "MAT-09",
  "enunciado": "¿Es 2.340 divisible por 2, 3, 5, 9 y 10?.",
  "opciones": null,
  "respuesta": "sí por todos; suma de cifras 9 y termina en 0.",
  "pista": "revisa última cifra y suma."
 },
 {
  "id": "EJ-MAT09-T04",
  "codigoMat": "MAT-09",
  "enunciado": "tres múltiplos de 7.",
  "opciones": null,
  "respuesta": "7, 14, 21",
  "pista": null
 },
 {
  "id": "EJ-MAT09-T05",
  "codigoMat": "MAT-09",
  "enunciado": "divisores de 18.",
  "opciones": null,
  "respuesta": "1,2,3,6,9,18",
  "pista": null
 },
 {
  "id": "EJ-MAT09-T06",
  "codigoMat": "MAT-09",
  "enunciado": "¿es 1.245 divisible por 3 y por 5?",
  "opciones": null,
  "respuesta": "sí por ambos (suma 12 y termina en 5)",
  "pista": null
 },
 {
  "id": "EJ-MAT10-T01",
  "codigoMat": "MAT-10",
  "enunciado": "¿31 es primo?.",
  "opciones": null,
  "respuesta": "sí; no divisible por 2, 3 o 5 (basta probar primos hasta √31).",
  "pista": "comprueba divisores pequeños."
 },
 {
  "id": "EJ-MAT10-T02",
  "codigoMat": "MAT-10",
  "enunciado": "Calcula m.c.d.(36,48)..",
  "opciones": null,
  "respuesta": "12.",
  "pista": "divisores comunes o factorización."
 },
 {
  "id": "EJ-MAT10-T03",
  "codigoMat": "MAT-10",
  "enunciado": "Dos luces parpadean cada 8 y 12 segundos. Si coinciden ahora, ¿cuándo vuelven a coincidir?.",
  "opciones": null,
  "respuesta": "24 s.",
  "pista": "m.c.m., no m.c.d."
 },
 {
  "id": "EJ-MAT10-T04",
  "codigoMat": "MAT-10",
  "enunciado": "¿29 es primo?",
  "opciones": null,
  "respuesta": "Sí",
  "pista": null
 },
 {
  "id": "EJ-MAT10-T05",
  "codigoMat": "MAT-10",
  "enunciado": "m.c.d.(18,30).",
  "opciones": null,
  "respuesta": "6",
  "pista": null
 },
 {
  "id": "EJ-MAT10-T06",
  "codigoMat": "MAT-10",
  "enunciado": "autobuses cada 12 y 18 min, juntos a las 08:30: ¿próxima coincidencia?",
  "opciones": null,
  "respuesta": "09:06",
  "pista": null
 },
 {
  "id": "EJ-MAT11-T01",
  "codigoMat": "MAT-11",
  "enunciado": "7 + 4 × 5..",
  "opciones": null,
  "respuesta": "27.",
  "pista": "primero 4 × 5."
 },
 {
  "id": "EJ-MAT11-T02",
  "codigoMat": "MAT-11",
  "enunciado": "(18 − 6) ÷ 3 + 2²..",
  "opciones": null,
  "respuesta": "8.",
  "pista": "paréntesis, potencia, división, suma."
 },
 {
  "id": "EJ-MAT11-T03",
  "codigoMat": "MAT-11",
  "enunciado": "36 ÷ 3 × 2 − 5..",
  "opciones": null,
  "respuesta": "19.",
  "pista": "36 ÷ 3 = 12; luego ×2."
 },
 {
  "id": "EJ-MAT11-T04",
  "codigoMat": "MAT-11",
  "enunciado": "8+3×4.",
  "opciones": null,
  "respuesta": "20",
  "pista": null
 },
 {
  "id": "EJ-MAT11-T05",
  "codigoMat": "MAT-11",
  "enunciado": "(20−8)÷3+2².",
  "opciones": null,
  "respuesta": "8",
  "pista": null
 },
 {
  "id": "EJ-MAT11-T06",
  "codigoMat": "MAT-11",
  "enunciado": "comparar 24÷(3×2) y 24÷3×2.",
  "opciones": null,
  "respuesta": "4 frente a 16",
  "pista": null
 },
 {
  "id": "EJ-MAT12-T01",
  "codigoMat": "MAT-12",
  "enunciado": "Representa 5/6 en una barra de seis partes iguales.",
  "opciones": null,
  "respuesta": "5 partes coloreadas de 6",
  "pista": null
 },
 {
  "id": "EJ-MAT12-T02",
  "codigoMat": "MAT-12",
  "enunciado": "Calcula 2/3 de 18 cromos.",
  "opciones": null,
  "respuesta": "12 cromos",
  "pista": null
 },
 {
  "id": "EJ-MAT12-T03",
  "codigoMat": "MAT-12",
  "enunciado": "Explica por qué 3/4 de una pizza grande no tiene necesariamente la misma cantidad que 3/4 de una pequeña.",
  "opciones": null,
  "respuesta": "La unidad cambia; la fracción relativa es igual, la cantidad absoluta no.",
  "pista": null
 },
 {
  "id": "EJ-MAT12-T04",
  "codigoMat": "MAT-12",
  "enunciado": "2/5 de 20.",
  "opciones": null,
  "respuesta": "8",
  "pista": null
 },
 {
  "id": "EJ-MAT12-T05",
  "codigoMat": "MAT-12",
  "enunciado": "representa 7/4 como número mixto.",
  "opciones": null,
  "respuesta": "1 3/4",
  "pista": null
 },
 {
  "id": "EJ-MAT12-T06",
  "codigoMat": "MAT-12",
  "enunciado": "tres pizzas para cuatro personas: ¿cuánto recibe cada una?",
  "opciones": null,
  "respuesta": "3/4 de pizza",
  "pista": null
 },
 {
  "id": "EJ-MAT13-T01",
  "codigoMat": "MAT-13",
  "enunciado": "Completa 3/5 = __/20.",
  "opciones": null,
  "respuesta": "12/20",
  "pista": null
 },
 {
  "id": "EJ-MAT13-T02",
  "codigoMat": "MAT-13",
  "enunciado": "Simplifica 18/24 hasta irreducible.",
  "opciones": null,
  "respuesta": "3/4",
  "pista": null
 },
 {
  "id": "EJ-MAT13-T03",
  "codigoMat": "MAT-13",
  "enunciado": "Detecta el error en 4/6 = 5/7.",
  "opciones": null,
  "respuesta": "No son equivalentes: 4×7=28 y 5×6=30.",
  "pista": null
 },
 {
  "id": "EJ-MAT13-T04",
  "codigoMat": "MAT-13",
  "enunciado": "completa 2/3 = ?/12.",
  "opciones": null,
  "respuesta": "8/12",
  "pista": null
 },
 {
  "id": "EJ-MAT13-T05",
  "codigoMat": "MAT-13",
  "enunciado": "simplifica 18/24.",
  "opciones": null,
  "respuesta": "3/4",
  "pista": null
 },
 {
  "id": "EJ-MAT13-T06",
  "codigoMat": "MAT-13",
  "enunciado": "¿son equivalentes 12/18 y 8/12? Justifica.",
  "opciones": null,
  "respuesta": "sí, ambas son 2/3",
  "pista": null
 },
 {
  "id": "EJ-MAT14-T01",
  "codigoMat": "MAT-14",
  "enunciado": "¿Qué es mayor, 3/8 o 5/8?",
  "opciones": null,
  "respuesta": "5/8",
  "pista": null
 },
 {
  "id": "EJ-MAT14-T02",
  "codigoMat": "MAT-14",
  "enunciado": "Ordena 2/3, 3/4 y 1/2 de menor a mayor.",
  "opciones": null,
  "respuesta": "1/2 < 2/3 < 3/4",
  "pista": null
 },
 {
  "id": "EJ-MAT14-T03",
  "codigoMat": "MAT-14",
  "enunciado": "Compara 5/6 y 7/9 justificando con denominador 18.",
  "opciones": null,
  "respuesta": "5/6=15/18 y 7/9=14/18, por tanto 5/6 > 7/9.",
  "pista": null
 },
 {
  "id": "EJ-MAT14-T04",
  "codigoMat": "MAT-14",
  "enunciado": "ordena 1/4, 3/4 y 2/4.",
  "opciones": null,
  "respuesta": "1/4<2/4<3/4",
  "pista": null
 },
 {
  "id": "EJ-MAT14-T05",
  "codigoMat": "MAT-14",
  "enunciado": "compara 5/6 y 7/9.",
  "opciones": null,
  "respuesta": "5/6>7/9",
  "pista": null
 },
 {
  "id": "EJ-MAT14-T06",
  "codigoMat": "MAT-14",
  "enunciado": "¿qué es mayor, 7/8 de una pizza o 3/4 de la misma pizza?",
  "opciones": null,
  "respuesta": "7/8>3/4",
  "pista": null
 },
 {
  "id": "EJ-MAT15-T01",
  "codigoMat": "MAT-15",
  "enunciado": "Calcula 2/7 + 3/7.",
  "opciones": null,
  "respuesta": "5/7",
  "pista": null
 },
 {
  "id": "EJ-MAT15-T02",
  "codigoMat": "MAT-15",
  "enunciado": "Calcula 1/3 + 1/4.",
  "opciones": null,
  "respuesta": "7/12",
  "pista": null
 },
 {
  "id": "EJ-MAT15-T03",
  "codigoMat": "MAT-15",
  "enunciado": "De una botella llena se bebe 2/5 y después 1/4 de su capacidad. ¿Qué fracción queda?",
  "opciones": null,
  "respuesta": "1 - 2/5 - 1/4 = 7/20.",
  "pista": null
 },
 {
  "id": "EJ-MAT15-T04",
  "codigoMat": "MAT-15",
  "enunciado": "3/8+2/8.",
  "opciones": null,
  "respuesta": "5/8",
  "pista": null
 },
 {
  "id": "EJ-MAT15-T05",
  "codigoMat": "MAT-15",
  "enunciado": "5/6-1/4.",
  "opciones": null,
  "respuesta": "7/12",
  "pista": null
 },
 {
  "id": "EJ-MAT15-T06",
  "codigoMat": "MAT-15",
  "enunciado": "una ruta recorre 2/5 por la mañana y 1/3 por la tarde: ¿qué parte queda?",
  "opciones": null,
  "respuesta": "1-11/15=4/15",
  "pista": null
 },
 {
  "id": "EJ-MAT16-T01",
  "codigoMat": "MAT-16",
  "enunciado": "Calcula 2/5 × 3/4.",
  "opciones": null,
  "respuesta": "3/10",
  "pista": null
 },
 {
  "id": "EJ-MAT16-T02",
  "codigoMat": "MAT-16",
  "enunciado": "Calcula 3/4 ÷ 1/2 y explica cuántas medias unidades caben.",
  "opciones": null,
  "respuesta": "3/2 = 1,5 medias unidades",
  "pista": null
 },
 {
  "id": "EJ-MAT16-T03",
  "codigoMat": "MAT-16",
  "enunciado": "Una receta usa 3/4 L por tanda. ¿Cuántas tandas completas permite 3 L?",
  "opciones": null,
  "respuesta": "4 tandas.",
  "pista": null
 },
 {
  "id": "EJ-MAT16-T04",
  "codigoMat": "MAT-16",
  "enunciado": "2/5 de 15.",
  "opciones": null,
  "respuesta": "6",
  "pista": null
 },
 {
  "id": "EJ-MAT16-T05",
  "codigoMat": "MAT-16",
  "enunciado": "3/4×2/3.",
  "opciones": null,
  "respuesta": "1/2",
  "pista": null
 },
 {
  "id": "EJ-MAT16-T06",
  "codigoMat": "MAT-16",
  "enunciado": "con 3 litros de zumo, ¿cuántos vasos de 3/4 L se llenan?",
  "opciones": null,
  "respuesta": "4 vasos",
  "pista": null
 },
 {
  "id": "EJ-MAT17-T01",
  "codigoMat": "MAT-17",
  "enunciado": "Descompón 4,206.",
  "opciones": null,
  "respuesta": "4 + 0,2 + 0,006",
  "pista": null
 },
 {
  "id": "EJ-MAT17-T02",
  "codigoMat": "MAT-17",
  "enunciado": "Calcula 3,75 + 0,086.",
  "opciones": null,
  "respuesta": "3,836",
  "pista": null
 },
 {
  "id": "EJ-MAT17-T03",
  "codigoMat": "MAT-17",
  "enunciado": "Un recipiente contiene 2,5 L y se extraen 0,875 L. ¿Cuánto queda?",
  "opciones": null,
  "respuesta": "1,625 L.",
  "pista": null
 },
 {
  "id": "EJ-MAT17-T04",
  "codigoMat": "MAT-17",
  "enunciado": "ordena 2,07 y 2,7.",
  "opciones": null,
  "respuesta": "2,07<2,7",
  "pista": null
 },
 {
  "id": "EJ-MAT17-T05",
  "codigoMat": "MAT-17",
  "enunciado": "5,006+1,48.",
  "opciones": null,
  "respuesta": "6,486",
  "pista": null
 },
 {
  "id": "EJ-MAT17-T06",
  "codigoMat": "MAT-17",
  "enunciado": "12,5 L menos 3,875 L y después 2,25 L: ¿cuánto queda?",
  "opciones": null,
  "respuesta": "6,375 L",
  "pista": null
 },
 {
  "id": "EJ-MAT18-T01",
  "codigoMat": "MAT-18",
  "enunciado": "Expresa 7/10 como decimal.",
  "opciones": null,
  "respuesta": "0,7",
  "pista": null
 },
 {
  "id": "EJ-MAT18-T02",
  "codigoMat": "MAT-18",
  "enunciado": "Expresa 0,125 como fracción irreducible.",
  "opciones": null,
  "respuesta": "1/8",
  "pista": null
 },
 {
  "id": "EJ-MAT18-T03",
  "codigoMat": "MAT-18",
  "enunciado": "¿Es 1/3 exactamente igual a 0,33? Explica.",
  "opciones": null,
  "respuesta": "No: 1/3 = 0,333…; 0,33 es una aproximación.",
  "pista": null
 },
 {
  "id": "EJ-MAT18-T04",
  "codigoMat": "MAT-18",
  "enunciado": "convierte 1/4 en decimal.",
  "opciones": null,
  "respuesta": "0,25",
  "pista": null
 },
 {
  "id": "EJ-MAT18-T05",
  "codigoMat": "MAT-18",
  "enunciado": "convierte 0,375 a fracción irreducible.",
  "opciones": null,
  "respuesta": "3/8",
  "pista": null
 },
 {
  "id": "EJ-MAT18-T06",
  "codigoMat": "MAT-18",
  "enunciado": "compara 0,65, 2/3 y 3/5 de una misma cantidad.",
  "opciones": null,
  "respuesta": "2/3≈0,6667 > 0,65 > 3/5=0,6",
  "pista": null
 },
 {
  "id": "EJ-MAT19-T01",
  "codigoMat": "MAT-19",
  "enunciado": "N1. Si 2 entradas cuestan 14 €, ¿cuánto cuestan 5 al mismo precio unitario?",
  "opciones": null,
  "respuesta": "35 €; cada entrada cuesta 7 €.",
  "pista": "H1: calcula primero una unidad. H2: comprueba si el cociente precio/cantidad es constante."
 },
 {
  "id": "EJ-MAT19-T02",
  "codigoMat": "MAT-19",
  "enunciado": "N2. Completa la tabla: 3 L → 4,50 €; 8 L → ¿?",
  "opciones": null,
  "respuesta": "12 €; 4,50 ÷ 3 = 1,50 €/L y 8 × 1,50 = 12.",
  "pista": "H1: encuentra el coste de 1 L. H2: multiplica por 8."
 },
 {
  "id": "EJ-MAT19-T03",
  "codigoMat": "MAT-19",
  "enunciado": "N3. Un aparcamiento cobra 2 € de entrada y 3 € por hora. ¿Es proporcional el coste total al tiempo? Justifica con 1 h y 2 h.",
  "opciones": null,
  "respuesta": "No: 1 h cuesta 5 €, 2 h cuestan 8 €, y 8 no es el doble de 5; existe una cuota fija.",
  "pista": "H1: escribe C(h)=2+3h. H2: compara C(2) con 2·C(1)."
 },
 {
  "id": "EJ-MAT19-T04",
  "codigoMat": "MAT-19",
  "enunciado": "Si 3 lápices cuestan 1,50 €, ¿cuánto cuesta uno?",
  "opciones": null,
  "respuesta": "0,50 €",
  "pista": null
 },
 {
  "id": "EJ-MAT19-T05",
  "codigoMat": "MAT-19",
  "enunciado": "Una receta usa 250 g de harina para 4 personas. ¿Cuántos gramos para 10 personas?",
  "opciones": null,
  "respuesta": "625 g",
  "pista": null
 },
 {
  "id": "EJ-MAT19-T06",
  "codigoMat": "MAT-19",
  "enunciado": "Un taxi cobra 4 € fijos y 2 € por kilómetro. ¿Es proporcional directamente el precio a los kilómetros?",
  "opciones": null,
  "respuesta": "No; el coste inicial de 4 € impide la proporcionalidad directa..",
  "pista": null
 },
 {
  "id": "EJ-MAT20-T01",
  "codigoMat": "MAT-20",
  "enunciado": "N1. Convierte 3/5 a decimal y porcentaje.",
  "opciones": null,
  "respuesta": "0,6 y 60 %.",
  "pista": "H1: transforma el denominador en 100 o divide. H2: multiplica por 100."
 },
 {
  "id": "EJ-MAT20-T02",
  "codigoMat": "MAT-20",
  "enunciado": "N2. Calcula el 35 % de 240 alumnos.",
  "opciones": null,
  "respuesta": "84 alumnos.",
  "pista": "H1: 10 % de 240 = 24. H2: 30 % + 5 %."
 },
 {
  "id": "EJ-MAT20-T03",
  "codigoMat": "MAT-20",
  "enunciado": "N3. Un producto pasa de 50 € a 60 €. ¿Qué porcentaje aumenta respecto del precio inicial?",
  "opciones": null,
  "respuesta": "(60−50)/50 × 100 = 20 %; la base es 50 €, no 60 €.",
  "pista": "H1: diferencia de precios = 10 €. H2: divide por el valor inicial."
 },
 {
  "id": "EJ-MAT20-T04",
  "codigoMat": "MAT-20",
  "enunciado": "Expresa 40 % como fracción simplificada.",
  "opciones": null,
  "respuesta": "2/5",
  "pista": null
 },
 {
  "id": "EJ-MAT20-T05",
  "codigoMat": "MAT-20",
  "enunciado": "Calcula el 15 % de 80 €.",
  "opciones": null,
  "respuesta": "12 €",
  "pista": null
 },
 {
  "id": "EJ-MAT20-T06",
  "codigoMat": "MAT-20",
  "enunciado": "En una clase de 25 estudiantes, 8 van andando. ¿Qué porcentaje representan?",
  "opciones": null,
  "respuesta": "32 %.",
  "pista": null
 },
 {
  "id": "EJ-MAT21-T01",
  "codigoMat": "MAT-21",
  "enunciado": "N1. Una camiseta de 40 € tiene un descuento del 25 %. ¿Precio final?",
  "opciones": null,
  "respuesta": "30 €; 40 × 0,75.",
  "pista": "H1: calcula el 25 %. H2: resta el descuento al precio."
 },
 {
  "id": "EJ-MAT21-T02",
  "codigoMat": "MAT-21",
  "enunciado": "N2. Un libro de 50 € sube un 10 % y después baja un 10 %. ¿Precio final?",
  "opciones": null,
  "respuesta": "49,50 €; 50 × 1,10 × 0,90 = 49,50.",
  "pista": "H1: después de subir, la base es 55 €. H2: aplica el 10 % a 55."
 },
 {
  "id": "EJ-MAT21-T03",
  "codigoMat": "MAT-21",
  "enunciado": "N3. Un artículo cuesta 180 € antes de una rebaja del 10 % y un impuesto hipotético del 21 % aplicado después. ¿Precio final?",
  "opciones": null,
  "respuesta": "196,02 €; 180 × 0,90 × 1,21. El 21 % es un dato didáctico del enunciado, no un tipo universal.",
  "pista": "H1: tras rebaja quedan 162 €. H2: multiplica por 1,21."
 },
 {
  "id": "EJ-MAT21-T04",
  "codigoMat": "MAT-21",
  "enunciado": "Un artículo de 60 € tiene 25 % de descuento. ¿Precio final?",
  "opciones": null,
  "respuesta": "45 €",
  "pista": null
 },
 {
  "id": "EJ-MAT21-T05",
  "codigoMat": "MAT-21",
  "enunciado": "Un precio de 80 € aumenta un 10 %. ¿Precio final?",
  "opciones": null,
  "respuesta": "88 €",
  "pista": null
 },
 {
  "id": "EJ-MAT21-T06",
  "codigoMat": "MAT-21",
  "enunciado": "Un producto de 100 € baja un 20 % y luego sube un 20 %. ¿Vuelve a costar 100 €?",
  "opciones": null,
  "respuesta": "No, queda en 96 €..",
  "pista": null
 },
 {
  "id": "EJ-MAT22-T01",
  "codigoMat": "MAT-22",
  "enunciado": "N1. A escala 1:1.000, ¿cuántos metros reales representan 3 cm?",
  "opciones": null,
  "respuesta": "30 m.",
  "pista": "H1: 1 cm representa 1.000 cm. H2: convierte a metros."
 },
 {
  "id": "EJ-MAT22-T02",
  "codigoMat": "MAT-22",
  "enunciado": "N2. Una calle de 600 m aparece en un plano 1:10.000. ¿Cuántos cm mide?",
  "opciones": null,
  "respuesta": "6 cm; 600 m = 60.000 cm, 60.000 ÷ 10.000 = 6.",
  "pista": "H1: convierte 600 m a cm. H2: divide entre 10.000."
 },
 {
  "id": "EJ-MAT22-T03",
  "codigoMat": "MAT-22",
  "enunciado": "N3. Un plano 1:2.500 muestra un parque rectangular de 4 cm × 3 cm. Calcula sus dimensiones reales y área.",
  "opciones": null,
  "respuesta": "100 m × 75 m; área = 7.500 m².",
  "pista": "H1: cada cm equivale a 25 m. H2: multiplica los dos lados reales para hallar el área."
 },
 {
  "id": "EJ-MAT22-T04",
  "codigoMat": "MAT-22",
  "enunciado": "En escala 1:200, ¿cuántos metros representan 5 cm?",
  "opciones": null,
  "respuesta": "10 m",
  "pista": null
 },
 {
  "id": "EJ-MAT22-T05",
  "codigoMat": "MAT-22",
  "enunciado": "En escala 1:50, ¿cuántos centímetros del plano representan 3 m reales?",
  "opciones": null,
  "respuesta": "6 cm",
  "pista": null
 },
 {
  "id": "EJ-MAT22-T06",
  "codigoMat": "MAT-22",
  "enunciado": "En escala 1:100, una habitación de 4 m × 3 m se dibuja como 4 cm × 3 cm. ¿Área real?",
  "opciones": null,
  "respuesta": "12 m².",
  "pista": null
 },
 {
  "id": "EJ-MAT23-T01",
  "codigoMat": "MAT-23",
  "enunciado": "N1. ¿Qué cuesta menos por kg: 2 kg por 7 € o 3 kg por 9,60 €?",
  "opciones": null,
  "respuesta": "3 kg por 9,60 €: 3,20 €/kg frente a 3,50 €/kg.",
  "pista": "H1: divide precio entre kg. H2: compara €/kg."
 },
 {
  "id": "EJ-MAT23-T02",
  "codigoMat": "MAT-23",
  "enunciado": "N2. Presupuesto de 150 €. Se gastan 38,50 €, 47,20 € y 19,30 €. ¿Cuánto queda?",
  "opciones": null,
  "respuesta": "45 €; gasto total 105 €.",
  "pista": "H1: suma los tres gastos. H2: resta al presupuesto."
 },
 {
  "id": "EJ-MAT23-T03",
  "codigoMat": "MAT-23",
  "enunciado": "N3. Dos ofertas: 20 % de descuento sobre 60 € o rebaja fija de 15 €. ¿Cuál conviene más y cuánto se ahorra?",
  "opciones": null,
  "respuesta": "Rebaja fija: 15 € frente a 12 €; ahorra 3 € más, precio final 45 € frente a 48 €.",
  "pista": "H1: 10 % de 60 = 6 €. H2: calcula 20 % y compara con 15 €."
 },
 {
  "id": "EJ-MAT23-T04",
  "codigoMat": "MAT-23",
  "enunciado": "Un paquete de 400 g cuesta 1,60 €. ¿Precio por kilogramo?",
  "opciones": null,
  "respuesta": "4 €/kg",
  "pista": null
 },
 {
  "id": "EJ-MAT23-T05",
  "codigoMat": "MAT-23",
  "enunciado": "Tienes 30 €; compras 3 cuadernos a 4,50 € y una carpeta a 7 €. ¿Cuánto queda?",
  "opciones": null,
  "respuesta": "9,50 €",
  "pista": null
 },
 {
  "id": "EJ-MAT23-T06",
  "codigoMat": "MAT-23",
  "enunciado": "Oferta A: 2 L por 3,60 €; B: 1,5 L por 2,85 €. ¿Cuál tiene menor precio por litro?",
  "opciones": null,
  "respuesta": "A: 1,80 €/L frente a B: 1,90 €/L..",
  "pista": null
 },
 {
  "id": "EJ-MAT24-T01",
  "codigoMat": "MAT-24",
  "enunciado": "N1: elige instrumento para 2 L de agua.",
  "opciones": null,
  "respuesta": "Jarra graduada.",
  "pista": "Pista progresiva: Piensa qué propiedad se mide."
 },
 {
  "id": "EJ-MAT24-T02",
  "codigoMat": "MAT-24",
  "enunciado": "N2: clasifica 750 g, 4 m² y 25 °C por magnitud.",
  "opciones": null,
  "respuesta": "Masa, superficie y temperatura.",
  "pista": "Pista progresiva: Relaciona el símbolo con la unidad: g, m², °C."
 },
 {
  "id": "EJ-MAT24-T03",
  "codigoMat": "MAT-24",
  "enunciado": "N3: ¿tiene sentido medir la altura de una puerta en km? Propón una unidad y una estimación.",
  "opciones": null,
  "respuesta": "No es práctico; metros, aproximadamente 2 m.",
  "pista": "Pista progresiva: Estima con un objeto de referencia."
 },
 {
  "id": "EJ-MAT24-T04",
  "codigoMat": "MAT-24",
  "enunciado": "Convierte 2,5 m a cm.",
  "opciones": null,
  "respuesta": "250 cm",
  "pista": null
 },
 {
  "id": "EJ-MAT24-T05",
  "codigoMat": "MAT-24",
  "enunciado": "Convierte 1,75 L a mL.",
  "opciones": null,
  "respuesta": "1.750 mL",
  "pista": null
 },
 {
  "id": "EJ-MAT24-T06",
  "codigoMat": "MAT-24",
  "enunciado": "Una caja tiene masa 1,2 kg y otra 850 g. ¿Masa total en gramos?",
  "opciones": null,
  "respuesta": "2.050 g.",
  "pista": null
 },
 {
  "id": "EJ-MAT25-T01",
  "codigoMat": "MAT-25",
  "enunciado": "N1: convierte 460 cm a m.",
  "opciones": null,
  "respuesta": "4,6 m.",
  "pista": "Pista progresiva: De cm a m divide entre 100."
 },
 {
  "id": "EJ-MAT25-T02",
  "codigoMat": "MAT-25",
  "enunciado": "N2: una botella tiene 1,5 L; ¿cuántos mL son?",
  "opciones": null,
  "respuesta": "1.500 mL.",
  "pista": "Pista progresiva: De L a mL multiplica por 1.000."
 },
 {
  "id": "EJ-MAT25-T03",
  "codigoMat": "MAT-25",
  "enunciado": "N3: se compran 2,4 kg de arroz y se usan 750 g. ¿Cuánto queda en kg?",
  "opciones": null,
  "respuesta": "1,65 kg; 2.400−750 = 1.650 g.",
  "pista": "Pista progresiva: Convierte todo a gramos antes de restar."
 },
 {
  "id": "EJ-MAT25-T04",
  "codigoMat": "MAT-25",
  "enunciado": "Convierte 3,6 km en metros.",
  "opciones": null,
  "respuesta": "3.600 m",
  "pista": null
 },
 {
  "id": "EJ-MAT25-T05",
  "codigoMat": "MAT-25",
  "enunciado": "Suma 2,5 kg y 750 g; expresa en kg.",
  "opciones": null,
  "respuesta": "3,25 kg",
  "pista": null
 },
 {
  "id": "EJ-MAT25-T06",
  "codigoMat": "MAT-25",
  "enunciado": "Una botella de 1,5 L llena vasos de 250 mL. ¿Cuántos vasos completos?",
  "opciones": null,
  "respuesta": "6 vasos.",
  "pista": null
 },
 {
  "id": "EJ-MAT26-T01",
  "codigoMat": "MAT-26",
  "enunciado": "N1: estima la longitud de un lápiz: 15 cm o 15 m.",
  "opciones": null,
  "respuesta": "15 cm.",
  "pista": "Pista progresiva: Compara con una regla escolar."
 },
 {
  "id": "EJ-MAT26-T02",
  "codigoMat": "MAT-26",
  "enunciado": "N2: redondea 8,76 m a décimas de metro.",
  "opciones": null,
  "respuesta": "8,8 m.",
  "pista": "Pista progresiva: Mira la cifra de centésimas."
 },
 {
  "id": "EJ-MAT26-T03",
  "codigoMat": "MAT-26",
  "enunciado": "N3: dos mediciones de una mesa son 1,24 m y 1,26 m. Calcula la diferencia y explica una posible causa.",
  "opciones": null,
  "respuesta": "0,02 m = 2 cm; distinto punto de referencia o precisión al leer.",
  "pista": "Pista progresiva: Resta con la misma unidad y revisa cómo se midió."
 },
 {
  "id": "EJ-MAT26-T04",
  "codigoMat": "MAT-26",
  "enunciado": "Estimas 30 cm y mides 28 cm. ¿Error absoluto?",
  "opciones": null,
  "respuesta": "2 cm",
  "pista": null
 },
 {
  "id": "EJ-MAT26-T05",
  "codigoMat": "MAT-26",
  "enunciado": "Estimas 1,5 L y mides 1,35 L. ¿Error absoluto en mL?",
  "opciones": null,
  "respuesta": "150 mL",
  "pista": null
 },
 {
  "id": "EJ-MAT26-T06",
  "codigoMat": "MAT-26",
  "enunciado": "Dos reglas tienen divisiones de 1 cm y 1 mm. ¿Cuál permite lecturas más finas?",
  "opciones": null,
  "respuesta": "La graduada en milímetros; esto no garantiza por sí solo ausencia de errores.",
  "pista": null
 },
 {
  "id": "EJ-MAT27-T01",
  "codigoMat": "MAT-27",
  "enunciado": "N1: expresa 2 h 15 min en minutos.",
  "opciones": null,
  "respuesta": "135 min.",
  "pista": "Pista progresiva: 2×60+15."
 },
 {
  "id": "EJ-MAT27-T02",
  "codigoMat": "MAT-27",
  "enunciado": "N2: una película empieza a las 17:35 y dura 1 h 50 min. ¿Cuándo termina?",
  "opciones": null,
  "respuesta": "19:25.",
  "pista": "Pista progresiva: Suma primero una hora y después 50 minutos."
 },
 {
  "id": "EJ-MAT27-T03",
  "codigoMat": "MAT-27",
  "enunciado": "N3: una carrera tarda 2 min 45 s y otra 3 min 10 s. ¿Qué diferencia hay?",
  "opciones": null,
  "respuesta": "25 s; 3 min 10 s = 190 s y 2 min 45 s = 165 s.",
  "pista": "Pista progresiva: Convierte ambas duraciones a segundos."
 },
 {
  "id": "EJ-MAT27-T04",
  "codigoMat": "MAT-27",
  "enunciado": "Convierte 2 h 15 min en minutos.",
  "opciones": null,
  "respuesta": "135 min",
  "pista": null
 },
 {
  "id": "EJ-MAT27-T05",
  "codigoMat": "MAT-27",
  "enunciado": "Calcula 1 h 45 min + 50 min.",
  "opciones": null,
  "respuesta": "2 h 35 min",
  "pista": null
 },
 {
  "id": "EJ-MAT27-T06",
  "codigoMat": "MAT-27",
  "enunciado": "Una película empieza a las 17:35 y dura 1 h 50 min. ¿A qué hora termina?",
  "opciones": null,
  "respuesta": "19:25.",
  "pista": null
 },
 {
  "id": "EJ-MAT28-T01",
  "codigoMat": "MAT-28",
  "enunciado": "N1: clasifica 45°, 90° y 130°.",
  "opciones": null,
  "respuesta": "Agudo, recto y obtuso.",
  "pista": "Pista progresiva: Compara cada ángulo con 90°."
 },
 {
  "id": "EJ-MAT28-T02",
  "codigoMat": "MAT-28",
  "enunciado": "N2: calcula el complemento de 35°.",
  "opciones": null,
  "respuesta": "55°.",
  "pista": "Pista progresiva: Complementarios suman 90°."
 },
 {
  "id": "EJ-MAT28-T03",
  "codigoMat": "MAT-28",
  "enunciado": "N3: suma 42° 50′ y 18° 25′.",
  "opciones": null,
  "respuesta": "61° 15′; 50′+25′=75′=1°15′.",
  "pista": "Pista progresiva: Agrupa 60 minutos en 1 grado."
 },
 {
  "id": "EJ-MAT28-T04",
  "codigoMat": "MAT-28",
  "enunciado": "¿Cuántos grados faltan a 65° para llegar a 90°?",
  "opciones": null,
  "respuesta": "25°",
  "pista": null
 },
 {
  "id": "EJ-MAT28-T05",
  "codigoMat": "MAT-28",
  "enunciado": "Dos ángulos adyacentes forman uno llano; uno mide 125°. ¿El otro?",
  "opciones": null,
  "respuesta": "55°",
  "pista": null
 },
 {
  "id": "EJ-MAT28-T06",
  "codigoMat": "MAT-28",
  "enunciado": "En un triángulo hay ángulos de 50° y 60°. ¿Cuánto mide el tercero?",
  "opciones": null,
  "respuesta": "70°.",
  "pista": null
 },
 {
  "id": "EJ-MAT29-T01",
  "codigoMat": "MAT-29",
  "enunciado": "N1: cuadrado de lado 7 cm: perímetro y área.",
  "opciones": null,
  "respuesta": "28 cm y 49 cm².",
  "pista": "Pista progresiva: Suma cuatro lados; para área cuenta cuadrados."
 },
 {
  "id": "EJ-MAT29-T02",
  "codigoMat": "MAT-29",
  "enunciado": "N2: rectángulo 9 m × 4 m: perímetro y área.",
  "opciones": null,
  "respuesta": "26 m y 36 m².",
  "pista": "Pista progresiva: No confundas unidades lineales y cuadradas."
 },
 {
  "id": "EJ-MAT29-T03",
  "codigoMat": "MAT-29",
  "enunciado": "N3: parcela en L obtenida al quitar esquina 3×2 m a un rectángulo 10×8 m: área y perímetro.",
  "opciones": null,
  "respuesta": "Área 80−6=74 m²; perímetro 2(10+8)=36 m, si el recorte es de esquina.",
  "pista": "Pista progresiva: Dibuja la L y observa que el tramo retirado se reemplaza por otros dos de igual longitud total."
 },
 {
  "id": "EJ-MAT29-T04",
  "codigoMat": "MAT-29",
  "enunciado": "Calcula el perímetro de un rectángulo de 8 cm por 5 cm.",
  "opciones": null,
  "respuesta": "26 cm",
  "pista": null
 },
 {
  "id": "EJ-MAT29-T05",
  "codigoMat": "MAT-29",
  "enunciado": "Calcula el área de un triángulo de base 10 cm y altura 6 cm.",
  "opciones": null,
  "respuesta": "30 cm²",
  "pista": null
 },
 {
  "id": "EJ-MAT29-T06",
  "codigoMat": "MAT-29",
  "enunciado": "Un jardín rectangular de 12 m × 7 m necesita valla y césped. ¿Metros de valla y metros cuadrados de césped?",
  "opciones": null,
  "respuesta": "38 m de valla y 84 m² de césped.",
  "pista": null
 },
 {
  "id": "EJ-MAT30-T01",
  "codigoMat": "MAT-30",
  "enunciado": "N1: convierte 5 m² a cm².",
  "opciones": null,
  "respuesta": "50.000 cm².",
  "pista": "Pista progresiva: 1 m² = 10.000 cm²."
 },
 {
  "id": "EJ-MAT30-T02",
  "codigoMat": "MAT-30",
  "enunciado": "N2: un ciclista recorre 12 km en 40 min. Calcula su velocidad media en km/h.",
  "opciones": null,
  "respuesta": "18 km/h; 40 min=2/3 h y 12÷(2/3)=18.",
  "pista": "Pista progresiva: Convierte minutos a horas antes de dividir."
 },
 {
  "id": "EJ-MAT30-T03",
  "codigoMat": "MAT-30",
  "enunciado": "N3: un suelo de 3,5 m × 2 m se cubre con baldosas de 0,25 m². ¿Cuántas baldosas, sin pérdidas?",
  "opciones": null,
  "respuesta": "28 baldosas; área 7 m² y 7/0,25=28.",
  "pista": "Pista progresiva: Primero halla el área total; después divide por el área de cada baldosa."
 },
 {
  "id": "EJ-MAT30-T04",
  "codigoMat": "MAT-30",
  "enunciado": "Convierte 2 m² a cm².",
  "opciones": null,
  "respuesta": "20.000 cm²",
  "pista": null
 },
 {
  "id": "EJ-MAT30-T05",
  "codigoMat": "MAT-30",
  "enunciado": "Un ciclista recorre 36 km en 2 h. ¿Velocidad media?",
  "opciones": null,
  "respuesta": "18 km/h",
  "pista": null
 },
 {
  "id": "EJ-MAT30-T06",
  "codigoMat": "MAT-30",
  "enunciado": "Una tela cuesta 8 €/m². ¿Cuánto cuestan 2,5 m²?",
  "opciones": null,
  "respuesta": "20 €.",
  "pista": null
 },
 {
  "id": "EJ-MAT31-T01",
  "codigoMat": "MAT-31",
  "enunciado": "N1: ¿cuántos lados tiene un hexágono?",
  "opciones": null,
  "respuesta": "6 lados.",
  "pista": "Cuenta segmentos."
 },
 {
  "id": "EJ-MAT31-T02",
  "codigoMat": "MAT-31",
  "enunciado": "N2: explica dos propiedades de un paralelogramo.",
  "opciones": null,
  "respuesta": "Lados opuestos paralelos e iguales; ángulos opuestos iguales.",
  "pista": "Busca lados opuestos."
 },
 {
  "id": "EJ-MAT31-T03",
  "codigoMat": "MAT-31",
  "enunciado": "N3: ¿todo cuadrado es rombo? ¿todo rombo es cuadrado?",
  "opciones": null,
  "respuesta": "Todo cuadrado es rombo, pero no todo rombo es cuadrado.",
  "pista": "Compara las definiciones de cuadrado y rombo."
 },
 {
  "id": "EJ-MAT31-T04",
  "codigoMat": "MAT-31",
  "enunciado": "¿Cuántos lados tiene un hexágono?",
  "opciones": null,
  "respuesta": "6",
  "pista": null
 },
 {
  "id": "EJ-MAT31-T05",
  "codigoMat": "MAT-31",
  "enunciado": "¿Todo cuadrado es rectángulo? Justifica.",
  "opciones": null,
  "respuesta": "Sí: tiene cuatro ángulos rectos.",
  "pista": null
 },
 {
  "id": "EJ-MAT31-T06",
  "codigoMat": "MAT-31",
  "enunciado": "Un polígono tiene 8 lados iguales pero ángulos diferentes. ¿Es necesariamente regular?",
  "opciones": null,
  "respuesta": "No: regular exige también ángulos iguales..",
  "pista": null
 },
 {
  "id": "EJ-MAT32-T01",
  "codigoMat": "MAT-32",
  "enunciado": "N1: diámetro de radio 4 cm.",
  "opciones": null,
  "respuesta": "8 cm.",
  "pista": "Multiplica el radio por dos."
 },
 {
  "id": "EJ-MAT32-T02",
  "codigoMat": "MAT-32",
  "enunciado": "N2: longitud aproximada de circunferencia de diámetro 10 cm.",
  "opciones": null,
  "respuesta": "31,4 cm.",
  "pista": "Longitud ≈πd."
 },
 {
  "id": "EJ-MAT32-T03",
  "codigoMat": "MAT-32",
  "enunciado": "N3: área aproximada de círculo de radio 3 m.",
  "opciones": null,
  "respuesta": "28,26 m².",
  "pista": "Área ≈3,14×r×r."
 },
 {
  "id": "EJ-MAT32-T04",
  "codigoMat": "MAT-32",
  "enunciado": "Una circunferencia tiene radio 4 cm. ¿Diámetro?",
  "opciones": null,
  "respuesta": "8 cm",
  "pista": null
 },
 {
  "id": "EJ-MAT32-T05",
  "codigoMat": "MAT-32",
  "enunciado": "Si un diámetro mide 14 cm, ¿radio?",
  "opciones": null,
  "respuesta": "7 cm",
  "pista": null
 },
 {
  "id": "EJ-MAT32-T06",
  "codigoMat": "MAT-32",
  "enunciado": "Una rueda de diámetro 10 cm rueda sin deslizar y completa una vuelta. Estima distancia recorrida usando π≈3,14.",
  "opciones": null,
  "respuesta": "31,4 cm.",
  "pista": null
 },
 {
  "id": "EJ-MAT33-T01",
  "codigoMat": "MAT-33",
  "enunciado": "N1: caras de un cubo.",
  "opciones": null,
  "respuesta": "6.",
  "pista": "Cuenta las caras cuadradas."
 },
 {
  "id": "EJ-MAT33-T02",
  "codigoMat": "MAT-33",
  "enunciado": "N2: ¿qué cuerpo tiene una base circular y un vértice?",
  "opciones": null,
  "respuesta": "Cono.",
  "pista": "Observa base y punta."
 },
 {
  "id": "EJ-MAT33-T03",
  "codigoMat": "MAT-33",
  "enunciado": "N3: comprueba la relación V−A+C=2 para un cubo.",
  "opciones": null,
  "respuesta": "8−12+6=2.",
  "pista": "Sustituye vértices, aristas y caras."
 },
 {
  "id": "EJ-MAT33-T04",
  "codigoMat": "MAT-33",
  "enunciado": "¿Cuántas caras tiene un cubo?",
  "opciones": null,
  "respuesta": "6",
  "pista": null
 },
 {
  "id": "EJ-MAT33-T05",
  "codigoMat": "MAT-33",
  "enunciado": "Un prisma rectangular tiene ¿cuántas aristas?",
  "opciones": null,
  "respuesta": "12",
  "pista": null
 },
 {
  "id": "EJ-MAT33-T06",
  "codigoMat": "MAT-33",
  "enunciado": "¿Un desarrollo de seis cuadrados en una fila puede formar un cubo sin superposición? Explica.",
  "opciones": null,
  "respuesta": "No: una fila de seis cuadrados no es una red válida de cubo..",
  "pista": null
 },
 {
  "id": "EJ-MAT34-T01",
  "codigoMat": "MAT-34",
  "enunciado": "N1: ¿qué ángulo forman rectas perpendiculares?",
  "opciones": null,
  "respuesta": "90°.",
  "pista": "Piensa en una esquina recta."
 },
 {
  "id": "EJ-MAT34-T02",
  "codigoMat": "MAT-34",
  "enunciado": "N2: tercer ángulo de triángulo con 50° y 60°.",
  "opciones": null,
  "respuesta": "70°.",
  "pista": "Resta de 180°."
 },
 {
  "id": "EJ-MAT34-T03",
  "codigoMat": "MAT-34",
  "enunciado": "N3: ¿puede un triángulo tener dos ángulos obtusos? Justifica.",
  "opciones": null,
  "respuesta": "No; dos ángulos mayores de 90° sumarían más de 180°.",
  "pista": "Comprueba la suma de ángulos interiores."
 },
 {
  "id": "EJ-MAT34-T04",
  "codigoMat": "MAT-34",
  "enunciado": "¿Qué ángulo forman rectas perpendiculares?",
  "opciones": null,
  "respuesta": "90°",
  "pista": null
 },
 {
  "id": "EJ-MAT34-T05",
  "codigoMat": "MAT-34",
  "enunciado": "En un triángulo hay ángulos de 40° y 75°. ¿Tercero?",
  "opciones": null,
  "respuesta": "65°",
  "pista": null
 },
 {
  "id": "EJ-MAT34-T06",
  "codigoMat": "MAT-34",
  "enunciado": "¿Pueden dos rectas paralelas del plano cortarse? Razona.",
  "opciones": null,
  "respuesta": "No, por definición en geometría euclidiana plana..",
  "pista": null
 },
 {
  "id": "EJ-MAT35-T01",
  "codigoMat": "MAT-35",
  "enunciado": "N1: cuadrante de (2,3).",
  "opciones": null,
  "respuesta": "I.",
  "pista": "Ambas coordenadas positivas."
 },
 {
  "id": "EJ-MAT35-T02",
  "codigoMat": "MAT-35",
  "enunciado": "N2: ubica (−4,−2).",
  "opciones": null,
  "respuesta": "III.",
  "pista": "Ambas coordenadas negativas."
 },
 {
  "id": "EJ-MAT35-T03",
  "codigoMat": "MAT-35",
  "enunciado": "N3: desde (−2,1), mueve 5 al este y 3 al sur. ¿Destino?",
  "opciones": null,
  "respuesta": "(3,−2).",
  "pista": "Suma 5 a x y resta 3 a y."
 },
 {
  "id": "EJ-MAT35-T04",
  "codigoMat": "MAT-35",
  "enunciado": "Desde (1,2), avanza 3 a la derecha. ¿Punto final?",
  "opciones": null,
  "respuesta": "(4,2)",
  "pista": null
 },
 {
  "id": "EJ-MAT35-T05",
  "codigoMat": "MAT-35",
  "enunciado": "Desde (4,5), baja 2 y ve 1 a la izquierda. ¿Punto final?",
  "opciones": null,
  "respuesta": "(3,3)",
  "pista": null
 },
 {
  "id": "EJ-MAT35-T06",
  "codigoMat": "MAT-35",
  "enunciado": "¿Son iguales (2,5) y (5,2)? Explica.",
  "opciones": null,
  "respuesta": "No: el orden de las coordenadas importa..",
  "pista": null
 },
 {
  "id": "EJ-MAT36-T01",
  "codigoMat": "MAT-36",
  "enunciado": "N1: refleja (4,−1) respecto del eje horizontal.",
  "opciones": null,
  "respuesta": "(4,1).",
  "pista": "Cambia el signo de y."
 },
 {
  "id": "EJ-MAT36-T02",
  "codigoMat": "MAT-36",
  "enunciado": "N2: traslada (−2,3) dos unidades a la derecha y una abajo.",
  "opciones": null,
  "respuesta": "(0,2).",
  "pista": "Suma 2 a x y resta 1 a y."
 },
 {
  "id": "EJ-MAT36-T03",
  "codigoMat": "MAT-36",
  "enunciado": "N3: rectángulo 2×3 cm ampliado con factor 2: dimensiones y cambio de área.",
  "opciones": null,
  "respuesta": "4×6 cm; el área se multiplica por 4.",
  "pista": "Multiplica cada longitud por 2 y el área por 2²."
 },
 {
  "id": "EJ-MAT36-T04",
  "codigoMat": "MAT-36",
  "enunciado": "Traslada (2,3) tres unidades a la derecha.",
  "opciones": null,
  "respuesta": "(5,3)",
  "pista": null
 },
 {
  "id": "EJ-MAT36-T05",
  "codigoMat": "MAT-36",
  "enunciado": "Refleja (4,2) respecto al eje vertical x=0.",
  "opciones": null,
  "respuesta": "(-4,2)",
  "pista": null
 },
 {
  "id": "EJ-MAT36-T06",
  "codigoMat": "MAT-36",
  "enunciado": "Un cuadrado de lado 2 cm se amplía con factor 3. ¿Nuevo lado y nueva área?",
  "opciones": null,
  "respuesta": "Lado 6 cm y área 36 cm².",
  "pista": null
 },
 {
  "id": "EJ-MAT37-T01",
  "codigoMat": "MAT-37",
  "enunciado": "N1. Cubo de arista 4 cm: volumen.",
  "opciones": null,
  "respuesta": "64 cm³.",
  "pista": "Multiplica 4 tres veces."
 },
 {
  "id": "EJ-MAT37-T02",
  "codigoMat": "MAT-37",
  "enunciado": "N2. Caja de 0,5 m×0,4 m×0,3 m: volumen en m³.",
  "opciones": null,
  "respuesta": "0,06 m³.",
  "pista": "Comprueba que todas las medidas estén en metros."
 },
 {
  "id": "EJ-MAT37-T03",
  "codigoMat": "MAT-37",
  "enunciado": "N3. Prisma recto de base triangular de área 12 cm² y altura 8 cm: volumen.",
  "opciones": null,
  "respuesta": "96 cm³.",
  "pista": "Multiplica el área de la base por la altura."
 },
 {
  "id": "EJ-MAT38-T01",
  "codigoMat": "MAT-38",
  "enunciado": "N1. Convierte 2,4 m³ a litros.",
  "opciones": null,
  "respuesta": "2.400 L.",
  "pista": "Multiplica por 1.000."
 },
 {
  "id": "EJ-MAT38-T02",
  "codigoMat": "MAT-38",
  "enunciado": "N2. Acuario interior 60 cm×30 cm×40 cm: capacidad máxima en litros.",
  "opciones": null,
  "respuesta": "72 L; 72.000 cm³=72 dm³.",
  "pista": "Primero volumen en cm³, después divide entre 1.000."
 },
 {
  "id": "EJ-MAT38-T03",
  "codigoMat": "MAT-38",
  "enunciado": "N3. Un depósito de 500 L está al 40 %; se añaden 125 L. ¿Qué porcentaje de su capacidad alcanza?",
  "opciones": null,
  "respuesta": "65 %; 200+125=325 L y 325/500=0,65.",
  "pista": "Calcula los litros iniciales antes de sumar."
 },
 {
  "id": "EJ-MAT39-T01",
  "codigoMat": "MAT-39",
  "enunciado": "N1. Cubo de arista 3 cm: volumen y volumen con arista 6 cm.",
  "opciones": null,
  "respuesta": "27 cm³ y 216 cm³; factor 8.",
  "pista": "Calcula 3³ y 6³."
 },
 {
  "id": "EJ-MAT39-T02",
  "codigoMat": "MAT-39",
  "enunciado": "N2. Un prisma tiene 120 cm³; todas sus dimensiones se triplican. ¿Nuevo volumen?",
  "opciones": null,
  "respuesta": "3.240 cm³; factor 27.",
  "pista": "Multiplica por 3³, no por 3."
 },
 {
  "id": "EJ-MAT39-T03",
  "codigoMat": "MAT-39",
  "enunciado": "N3. Una maqueta a escala 1:10 tiene una caja de 4×3×2 cm. ¿Volumen real en litros?",
  "opciones": null,
  "respuesta": "24 L; medidas reales 40×30×20 cm, V=24.000 cm³=24 L.",
  "pista": "Convierte cada dimensión antes de hallar volumen."
 },
 {
  "id": "EJ-MAT40-T01",
  "codigoMat": "MAT-40",
  "enunciado": "Completa 5, 9, 13, __, __.",
  "opciones": null,
  "respuesta": "Solución razonada. 17 y 21",
  "pista": "Pista. Calcula la diferencia entre términos."
 },
 {
  "id": "EJ-MAT40-T02",
  "codigoMat": "MAT-40",
  "enunciado": "Una figura tiene 4 fichas y cada nueva figura añade 3. ¿Cuántas tiene la sexta?",
  "opciones": null,
  "respuesta": "Solución razonada. 19 fichas",
  "pista": "Pista. Desde la primera hay cinco incrementos."
 },
 {
  "id": "EJ-MAT40-T03",
  "codigoMat": "MAT-40",
  "enunciado": "¿Pertenece 50 a 2, 8, 14, ...? Justifica.",
  "opciones": null,
  "respuesta": "Solución razonada. Sí: 2 + 8 × 6 = 50, noveno término.",
  "pista": "Pista. Resta 2 y comprueba si es múltiplo de 6."
 },
 {
  "id": "EJ-MAT41-T01",
  "codigoMat": "MAT-41",
  "enunciado": "□ + 7 = 18.",
  "opciones": null,
  "respuesta": "Solución razonada. 11",
  "pista": "Pista. Resta 7 a 18."
 },
 {
  "id": "EJ-MAT41-T02",
  "codigoMat": "MAT-41",
  "enunciado": "3 × n = 27.",
  "opciones": null,
  "respuesta": "Solución razonada. n = 9",
  "pista": "Pista. Busca el factor que falta."
 },
 {
  "id": "EJ-MAT41-T03",
  "codigoMat": "MAT-41",
  "enunciado": "Escribe y resuelve: el doble de un número más 5 es 21.",
  "opciones": null,
  "respuesta": "Solución razonada. 2n + 5 = 21; n = 8",
  "pista": "Pista. Primero deshaz la suma de 5."
 },
 {
  "id": "EJ-MAT42-T01",
  "codigoMat": "MAT-42",
  "enunciado": "x − 8 = 15.",
  "opciones": null,
  "respuesta": "Solución razonada. x = 23",
  "pista": "Pista. Suma 8 a ambos lados."
 },
 {
  "id": "EJ-MAT42-T02",
  "codigoMat": "MAT-42",
  "enunciado": "5x + 2 = 32.",
  "opciones": null,
  "respuesta": "Solución razonada. x = 6",
  "pista": "Pista. Resta 2 y divide entre 5."
 },
 {
  "id": "EJ-MAT42-T03",
  "codigoMat": "MAT-42",
  "enunciado": "Tres entradas iguales y 4 € de gestión cuestan 25 €. ¿Precio de cada entrada?",
  "opciones": null,
  "respuesta": "Solución razonada. 3x + 4 = 25; x = 7 €",
  "pista": "Pista. Separa el coste fijo del variable."
 },
 {
  "id": "EJ-MAT43-T01",
  "codigoMat": "MAT-43",
  "enunciado": "Completa: 1 kg cuesta 4 €; 3 kg, ¿cuánto?",
  "opciones": null,
  "respuesta": "Solución razonada. 12 €",
  "pista": "Pista. Multiplica 3 por el precio unitario."
 },
 {
  "id": "EJ-MAT43-T02",
  "codigoMat": "MAT-43",
  "enunciado": "¿Es proporcional la tabla (1,5), (2,10), (3,15)?",
  "opciones": null,
  "respuesta": "Solución razonada. Sí; cociente 5 en todos los pares.",
  "pista": "Pista. Divide la segunda cantidad entre la primera."
 },
 {
  "id": "EJ-MAT43-T03",
  "codigoMat": "MAT-43",
  "enunciado": "Tarifa 6 € fijos + 2 €/hora: calcula 4 horas y explica si es proporcional.",
  "opciones": null,
  "respuesta": "Solución razonada. 14 €; no es proporcional porque con 0 horas cuesta 6 €.",
  "pista": "Pista. Comprueba qué ocurre con cero horas."
 },
 {
  "id": "EJ-MAT44-T01",
  "codigoMat": "MAT-44",
  "enunciado": "Ordena: mostrar resultado, sumar 3 a 4, iniciar.",
  "opciones": null,
  "respuesta": "Solución razonada. Iniciar → sumar 3 a 4 → mostrar 7.",
  "pista": "Pista. Primero calcula, luego presenta."
 },
 {
  "id": "EJ-MAT44-T02",
  "codigoMat": "MAT-44",
  "enunciado": "Un bucle repite cuatro veces «avanza 2». ¿Cuánto avanza?",
  "opciones": null,
  "respuesta": "Solución razonada. 8 unidades",
  "pista": "Pista. Multiplica pasos por repeticiones."
 },
 {
  "id": "EJ-MAT44-T03",
  "codigoMat": "MAT-44",
  "enunciado": "Diseña un algoritmo que indique si un número es par. Pruébalo con 8 y 9.",
  "opciones": null,
  "respuesta": "Solución razonada. Si resto al dividir entre 2 = 0, mostrar par; si no, impar. 8 par, 9 impar.",
  "pista": "Pista. La condición se basa en el resto de la división."
 },
 {
  "id": "EJ-MAT45-T01",
  "codigoMat": "MAT-45",
  "enunciado": "En una clase de 24, se encuesta a 8. Identifica población y muestra.",
  "opciones": null,
  "respuesta": "Solución. Población: 24; muestra: 8.",
  "pista": "Pista. Distingue el conjunto completo de quienes responden."
 },
 {
  "id": "EJ-MAT45-T02",
  "codigoMat": "MAT-45",
  "enunciado": "¿Por qué encuestar solo al equipo de fútbol sobre deportes favoritos puede sesgar?",
  "opciones": null,
  "respuesta": "Solución. Porque excluye preferencias de quienes no pertenecen al equipo.",
  "pista": "Pista. ¿Todos tuvieron igual oportunidad de participar?"
 },
 {
  "id": "EJ-MAT45-T03",
  "codigoMat": "MAT-45",
  "enunciado": "Propón una selección menos sesgada de 10 alumnos entre 30.",
  "opciones": null,
  "respuesta": "Solución. Numerar los 30 y extraer 10 números distintos al azar; explicar posibles límites.",
  "pista": "Pista. Evita escoger solo voluntarios."
 },
 {
  "id": "EJ-MAT45-T04",
  "codigoMat": "MAT-45",
  "enunciado": "Se quiere conocer el tiempo de lectura de todo sexto. ¿Qué muestra es más adecuada?",
  "opciones": [
   "Solo quienes van a biblioteca",
   "Alumnado elegido al azar de todas las clases de sexto",
   "Solo quienes leen más",
   "Los cinco primeros de la lista de biblioteca"
  ],
  "respuesta": "B) Alumnado elegido al azar de todas las clases de sexto",
  "pista": "Pista 1: Identifica población objetivo. Pista 2: Comprueba quién puede ser elegido. Pista 3: Descarta muestras limitadas a lectores habituales."
 },
 {
  "id": "EJ-MAT45-T05",
  "codigoMat": "MAT-45",
  "enunciado": "En una encuesta voluntaria por internet responden 18 de 90 alumnos. ¿Qué porcentaje respondió?",
  "opciones": [
   "18 %",
   "20 %",
   "72 %",
   "90 %"
  ],
  "respuesta": "B) 20 %",
  "pista": "Pista 1: Distingue respuestas de población. Pista 2: Divide 18 entre 90. Pista 3: Convierte 0,2 en porcentaje."
 },
 {
  "id": "EJ-MAT45-T06",
  "codigoMat": "MAT-45",
  "enunciado": "Se pregunta por deporte favorito solo al equipo de fútbol. ¿Cuál es la principal limitación?",
  "opciones": [
   "No hay datos",
   "La selección puede favorecer al fútbol",
   "La muestra es siempre aleatoria",
   "Todas las respuestas son falsas"
  ],
  "respuesta": "B) La selección puede favorecer al fútbol",
  "pista": "Pista 1: ¿Quiénes no fueron preguntados? Pista 2: Compara muestra y población. Pista 3: Busca sesgo de selección."
 },
 {
  "id": "EJ-MAT45-T07",
  "codigoMat": "MAT-45",
  "enunciado": "En sexto hay 3 clases de 20, 25 y 15 alumnos. Se quiere seleccionar una muestra proporcional de 12 estudiantes. ¿Qué reparto corresponde a cada clase?",
  "opciones": [
   "4, 4 y 4",
   "4, 5 y 3",
   "5, 4 y 3",
   "3, 5 y 4"
  ],
  "respuesta": "B) 4, 5 y 3",
  "pista": "Pista 1: Cuenta toda la población. Pista 2: Calcula la fracción de cada clase. Pista 3: Comprueba que la muestra suma 12."
 },
 {
  "id": "EJ-MAT45-T08",
  "codigoMat": "MAT-45",
  "enunciado": "Una encuesta pregunta por el transporte al colegio únicamente a los alumnos que llegan en bicicleta. ¿Qué conclusión es válida?",
  "opciones": [
   "La mayoría de toda la escuela va en bicicleta",
   "La encuesta describe a los ciclistas consultados, pero no a toda la escuela",
   "La encuesta es representativa porque todos respondieron",
   "Una muestra siempre representa a su población"
  ],
  "respuesta": "B) La encuesta describe a los ciclistas consultados, pero no a toda la escuela",
  "pista": null
 },
 {
  "id": "EJ-MAT46-T01",
  "codigoMat": "MAT-46",
  "enunciado": "Con frecuencias 4, 3 y 5, ¿cuántas respuestas hay?",
  "opciones": null,
  "respuesta": "Solución. 12.",
  "pista": "Pista. Suma todas las categorías."
 },
 {
  "id": "EJ-MAT46-T02",
  "codigoMat": "MAT-46",
  "enunciado": "De 20 respuestas, 6 eligen bicicleta. ¿Porcentaje?",
  "opciones": null,
  "respuesta": "Solución. 30 %.",
  "pista": "Pista. 6/20 × 100."
 },
 {
  "id": "EJ-MAT46-T03",
  "codigoMat": "MAT-46",
  "enunciado": "Una barra de valor 10 parece el doble que una de 8 por eje truncado. ¿Qué problema hay?",
  "opciones": null,
  "respuesta": "Solución. La escala puede exagerar diferencias; revisar origen, unidades y marcas.",
  "pista": "Pista. Comprueba el eje vertical."
 },
 {
  "id": "EJ-MAT46-T04",
  "codigoMat": "MAT-46",
  "enunciado": "En una tabla hay 12 votos para A, 8 para B y 10 para C. ¿Cuál es la frecuencia total?",
  "opciones": [
   "20",
   "22",
   "30",
   "32"
  ],
  "respuesta": "C) 30",
  "pista": "Pista 1: Busca todas las categorías. Pista 2: Suma sus frecuencias. Pista 3: Comprueba que no falta ninguna."
 },
 {
  "id": "EJ-MAT46-T05",
  "codigoMat": "MAT-46",
  "enunciado": "De 40 respuestas, 10 son «sí». ¿Qué porcentaje representa?",
  "opciones": [
   "10 %",
   "20 %",
   "25 %",
   "40 %"
  ],
  "respuesta": "C) 25 %",
  "pista": "Pista 1: Cuenta el total. Pista 2: Forma 10/40. Pista 3: Transforma 1/4 en porcentaje."
 },
 {
  "id": "EJ-MAT46-T06",
  "codigoMat": "MAT-46",
  "enunciado": "Un gráfico de barras muestra 6, 9 y 3 respuestas. ¿Cuántas más tiene la segunda que la tercera?",
  "opciones": [
   "3",
   "6",
   "9",
   "12"
  ],
  "respuesta": "B) 6",
  "pista": "Pista 1: Identifica las dos barras. Pista 2: Resta sus alturas. Pista 3: Verifica que comparas frecuencias, no porcentajes."
 },
 {
  "id": "EJ-MAT46-T07",
  "codigoMat": "MAT-46",
  "enunciado": "En una encuesta de 80 alumnos, el gráfico muestra 30 que van andando y 20 en bicicleta. ¿Qué porcentaje utiliza otros medios?",
  "opciones": [
   "25 %",
   "37,5 %",
   "62,5 %",
   "50 %"
  ],
  "respuesta": "B) 37,5 %",
  "pista": "Pista 1: Identifica el total. Pista 2: Resta las dos categorías conocidas. Pista 3: Convierte la frecuencia restante en porcentaje."
 },
 {
  "id": "EJ-MAT46-T08",
  "codigoMat": "MAT-46",
  "enunciado": "En una encuesta, manzana 8, pera 5 y plátano 7. ¿Qué porcentaje elige pera?",
  "opciones": [
   "5 %",
   "20 %",
   "25 %",
   "35 %"
  ],
  "respuesta": "C) 25 %",
  "pista": null
 },
 {
  "id": "EJ-MAT47-T01",
  "codigoMat": "MAT-47",
  "enunciado": "Calcula la media de 4, 6 y 8.",
  "opciones": null,
  "respuesta": "Solución. 6.",
  "pista": "Pista. Suma y divide entre 3."
 },
 {
  "id": "EJ-MAT47-T02",
  "codigoMat": "MAT-47",
  "enunciado": "Mediana y moda de 1, 2, 2, 5, 9.",
  "opciones": null,
  "respuesta": "Solución. Mediana 2; moda 2.",
  "pista": "Pista. Ordena antes de elegir el centro."
 },
 {
  "id": "EJ-MAT47-T03",
  "codigoMat": "MAT-47",
  "enunciado": "Datos 2, 3, 3, 4, 18: compara media y mediana.",
  "opciones": null,
  "respuesta": "Solución. Media 6; mediana 3; el 18 eleva la media.",
  "pista": "Pista. Calcula ambas y observa el extremo."
 },
 {
  "id": "EJ-MAT47-T04",
  "codigoMat": "MAT-47",
  "enunciado": "Para 4, 6, 6, 8, 11, ¿cuál es la moda?",
  "opciones": [
   "4",
   "6",
   "7",
   "11"
  ],
  "respuesta": "B) 6",
  "pista": "Pista 1: Cuenta repeticiones. Pista 2: Busca el dato más frecuente. Pista 3: No confundas moda con media."
 },
 {
  "id": "EJ-MAT47-T05",
  "codigoMat": "MAT-47",
  "enunciado": "Para 2, 4, 6, 8, ¿cuál es la mediana?",
  "opciones": [
   "4",
   "5",
   "6",
   "8"
  ],
  "respuesta": "B) 5",
  "pista": "Pista 1: Ordena los datos. Pista 2: Hay dos centrales. Pista 3: Calcula su promedio."
 },
 {
  "id": "EJ-MAT47-T06",
  "codigoMat": "MAT-47",
  "enunciado": "Las notas son 5, 7 y 9. ¿Cuál es la media?",
  "opciones": [
   "6",
   "7",
   "8",
   "9"
  ],
  "respuesta": "B) 7",
  "pista": "Pista 1: Suma los valores. Pista 2: Cuenta los datos. Pista 3: Divide 21 entre 3."
 },
 {
  "id": "EJ-MAT47-T07",
  "codigoMat": "MAT-47",
  "enunciado": "Las notas ordenadas son 2, 3, 3, 5, 7, 10. ¿Cuánto supera la media a la mediana?",
  "opciones": [
   "0",
   "1",
   "2",
   "5"
  ],
  "respuesta": "B) 1",
  "pista": "Pista 1: Calcula la suma y divide entre seis. Pista 2: La mediana usa los dos valores centrales. Pista 3: Resta mediana a media."
 },
 {
  "id": "EJ-MAT47-T08",
  "codigoMat": "MAT-47",
  "enunciado": "Para 2, 3, 3, 4, 8, ¿cuál es la mediana?",
  "opciones": [
   "4",
   "3",
   "6",
   "8"
  ],
  "respuesta": "B) 3",
  "pista": null
 },
 {
  "id": "EJ-MAT48-T01",
  "codigoMat": "MAT-48",
  "enunciado": "¿Cuál tiene mayor rango: 3,4,5 o 1,4,7?",
  "opciones": null,
  "respuesta": "Solución. El segundo: 6 frente a 2.",
  "pista": "Pista. Máximo menos mínimo."
 },
 {
  "id": "EJ-MAT48-T02",
  "codigoMat": "MAT-48",
  "enunciado": "¿Basta una encuesta a 3 personas para describir todo un barrio?",
  "opciones": null,
  "respuesta": "Solución. No; muestra muy pequeña y quizá sesgada.",
  "pista": "Pista. Piensa en representatividad."
 },
 {
  "id": "EJ-MAT48-T03",
  "codigoMat": "MAT-48",
  "enunciado": "Dos grupos tienen media 10 y rangos 2 y 14. ¿Qué se puede afirmar?",
  "opciones": null,
  "respuesta": "Solución. Comparten media, pero el segundo presenta mayor amplitud; no se deduce toda la distribución.",
  "pista": "Pista. No confundas rango con todos los detalles."
 },
 {
  "id": "EJ-MAT48-T04",
  "codigoMat": "MAT-48",
  "enunciado": "En un dado equilibrado, ¿cuál es P(obtener un número par)?",
  "opciones": [
   "1/6",
   "1/3",
   "1/2",
   "2/3"
  ],
  "respuesta": "C) 1/2",
  "pista": "Pista 1: Enumera caras. Pista 2: Cuenta pares. Pista 3: Divide favorables entre posibles."
 },
 {
  "id": "EJ-MAT48-T05",
  "codigoMat": "MAT-48",
  "enunciado": "En una caja hay 2 fichas verdes y 6 amarillas iguales. ¿Cuál es P(verde)?",
  "opciones": [
   "1/2",
   "1/4",
   "1/6",
   "3/4"
  ],
  "respuesta": "B) 1/4",
  "pista": "Pista 1: Cuenta todas las fichas. Pista 2: Cuenta verdes. Pista 3: Simplifica 2/8."
 },
 {
  "id": "EJ-MAT48-T06",
  "codigoMat": "MAT-48",
  "enunciado": "Una ruleta equilibrada tiene cuatro sectores iguales numerados 1-4. ¿Cuál es P(5)?",
  "opciones": [
   "0",
   "1/4",
   "1/2",
   "1"
  ],
  "respuesta": "A) 0",
  "pista": "Pista 1: Mira los resultados posibles. Pista 2: ¿Existe un sector 5? Pista 3: Un suceso imposible tiene probabilidad cero."
 },
 {
  "id": "EJ-MAT48-T07",
  "codigoMat": "MAT-48",
  "enunciado": "Una bolsa contiene 3 bolas rojas, 2 azules y 1 verde. Se extrae una bola, se devuelve y se extrae otra. ¿Cuál es la probabilidad de obtener dos azules?",
  "opciones": [
   "1/3",
   "1/6",
   "1/9",
   "2/9"
  ],
  "respuesta": "C) 1/9",
  "pista": "Pista 1: Calcula la probabilidad de azul una vez. Pista 2: La devolución mantiene la misma probabilidad. Pista 3: Multiplica ambas probabilidades."
 },
 {
  "id": "EJ-MAT48-T08",
  "codigoMat": "MAT-48",
  "enunciado": "Una bolsa tiene 3 bolas rojas y 1 azul, iguales salvo por el color. ¿Cuál es la probabilidad de sacar azul?",
  "opciones": [
   "1/2",
   "1/3",
   "1/4",
   "3/4"
  ],
  "respuesta": "C) 1/4",
  "pista": null
 },
 {
  "id": "EJ-MAT49-T01",
  "codigoMat": "MAT-49",
  "enunciado": "En una bolsa con 2 bolas rojas y 3 azules iguales, P(roja).",
  "opciones": null,
  "respuesta": "Solución. 2/5.",
  "pista": "Pista. Favorables / total."
 },
 {
  "id": "EJ-MAT49-T02",
  "codigoMat": "MAT-49",
  "enunciado": "Con dado justo, P(número mayor que 4).",
  "opciones": null,
  "respuesta": "Solución. 2/6 = 1/3.",
  "pista": "Pista. Cuenta 5 y 6."
 },
 {
  "id": "EJ-MAT49-T03",
  "codigoMat": "MAT-49",
  "enunciado": "En 20 lanzamientos salen 14 caras. ¿Prueba que la moneda es injusta?",
  "opciones": null,
  "respuesta": "Solución. No necesariamente; es una muestra limitada y puede haber fluctuación.",
  "pista": "Pista. Distingue frecuencia y probabilidad."
 },
 {
  "id": "EJ-MAT49-T04",
  "codigoMat": "MAT-49",
  "enunciado": "Se lanza dos veces una moneda equilibrada. ¿Cuál es P(dos caras)?",
  "opciones": [
   "1/2",
   "1/3",
   "1/4",
   "1"
  ],
  "respuesta": "C) 1/4",
  "pista": "Pista 1: Enumera secuencias. Pista 2: Cuenta cuatro resultados. Pista 3: Solo uno tiene dos caras."
 },
 {
  "id": "EJ-MAT49-T05",
  "codigoMat": "MAT-49",
  "enunciado": "Se tira un dado equilibrado dos veces. Tras obtener 6, ¿cuál es P(6 en la siguiente tirada)?",
  "opciones": [
   "0",
   "1/12",
   "1/6",
   "1/2"
  ],
  "respuesta": "C) 1/6",
  "pista": "Pista 1: Considera solo la nueva tirada. Pista 2: El dado no recuerda. Pista 3: Cuenta 1 de 6."
 },
 {
  "id": "EJ-MAT49-T06",
  "codigoMat": "MAT-49",
  "enunciado": "En 50 lanzamientos de moneda se obtienen 30 caras. ¿Cuál es la frecuencia relativa observada de caras?",
  "opciones": [
   "30 %",
   "50 %",
   "60 %",
   "80 %"
  ],
  "respuesta": "C) 60 %",
  "pista": "Pista 1: Distingue frecuencia observada. Pista 2: Divide 30 entre 50. Pista 3: Convierte a porcentaje."
 },
 {
  "id": "EJ-MAT49-T07",
  "codigoMat": "MAT-49",
  "enunciado": "Se lanza una moneda equilibrada dos veces. Sabiendo que salió cara la primera vez, ¿qué probabilidad hay de obtener exactamente una cara en los dos lanzamientos?",
  "opciones": [
   "0",
   "1/4",
   "1/2",
   "3/4"
  ],
  "respuesta": "C) 1/2",
  "pista": "Pista 1: El primer resultado ya se conoce. Pista 2: ¿Qué debe salir en el segundo lanzamiento? Pista 3: La moneda sigue equilibrada."
 },
 {
  "id": "EJ-MAT49-T08",
  "codigoMat": "MAT-49",
  "enunciado": "Tras obtener cara tres veces con una moneda equilibrada, ¿cuál es la probabilidad de cara en el siguiente lanzamiento?",
  "opciones": [
   "0",
   "1/4",
   "1/2",
   "1"
  ],
  "respuesta": "C) 1/2",
  "pista": null
 },
 {
  "id": "EJ-MAT50-T01",
  "codigoMat": "MAT-50",
  "enunciado": "2 sabores y 4 toppings: ¿cuántas parejas?",
  "opciones": null,
  "respuesta": "Solución. 8.",
  "pista": "Pista. Dibuja dos ramas y cuatro opciones."
 },
 {
  "id": "EJ-MAT50-T02",
  "codigoMat": "MAT-50",
  "enunciado": "Con 3 rutas y 2 horarios, ¿cuántos planes?",
  "opciones": null,
  "respuesta": "Solución. 6.",
  "pista": "Pista. Multiplica elecciones independientes."
 },
 {
  "id": "EJ-MAT50-T03",
  "codigoMat": "MAT-50",
  "enunciado": "Dos monedas: enumera resultados y P(exactamente una cara).",
  "opciones": null,
  "respuesta": "Solución. CC, CX, XC, XX; 2/4 = 1/2.",
  "pista": "Pista. Enumera ordenadamente los cuatro resultados."
 },
 {
  "id": "EJ-MAT50-T04",
  "codigoMat": "MAT-50",
  "enunciado": "Hay 3 camisetas y 2 pantalones. ¿Cuántos conjuntos distintos hay?",
  "opciones": [
   "5",
   "6",
   "8",
   "9"
  ],
  "respuesta": "B) 6",
  "pista": "Pista 1: Elige una camiseta. Pista 2: Combínala con ambos pantalones. Pista 3: Repite para las tres."
 },
 {
  "id": "EJ-MAT50-T05",
  "codigoMat": "MAT-50",
  "enunciado": "Con las cifras 1, 2 y 3, sin repetir, ¿cuántos números de dos cifras se forman?",
  "opciones": [
   "3",
   "6",
   "8",
   "9"
  ],
  "respuesta": "B) 6",
  "pista": "Pista 1: Elige decenas. Pista 2: Quedan dos unidades. Pista 3: El orden importa."
 },
 {
  "id": "EJ-MAT50-T06",
  "codigoMat": "MAT-50",
  "enunciado": "Hay 2 entrantes y 4 platos principales. Si se elimina una pareja concreta, ¿cuántos menús quedan?",
  "opciones": [
   "6",
   "7",
   "8",
   "9"
  ],
  "respuesta": "B) 7",
  "pista": "Pista 1: Cuenta todas las parejas. Pista 2: Multiplica 2 por 4. Pista 3: Resta una sola combinación."
 },
 {
  "id": "EJ-MAT50-T07",
  "codigoMat": "MAT-50",
  "enunciado": "Se forman códigos de 3 cifras distintas usando 1, 2, 3 y 4. ¿Cuántos empiezan por 1 o terminan por 4?",
  "opciones": [
   "8",
   "10",
   "12",
   "14"
  ],
  "respuesta": "B) 10",
  "pista": "Pista 1: Cuenta códigos que empiezan por 1. Pista 2: Cuenta los que terminan por 4. Pista 3: Resta los contados dos veces."
 },
 {
  "id": "EJ-MAT50-T08",
  "codigoMat": "MAT-50",
  "enunciado": "Hay 2 bebidas y 3 bocadillos. Si una combinación concreta está prohibida, ¿cuántos menús distintos quedan?",
  "opciones": [
   "6",
   "5",
   "4",
   "3"
  ],
  "respuesta": "B) 5",
  "pista": null
 },
 {
  "id": "EJ-MAT51-T01",
  "codigoMat": "MAT-51",
  "enunciado": "Hay 19 personas y coches de 5 plazas. ¿Cuántos coches?",
  "opciones": null,
  "respuesta": "Solución. 4 coches.",
  "pista": "Pista. Una división con resto exige un coche más."
 },
 {
  "id": "EJ-MAT51-T02",
  "codigoMat": "MAT-51",
  "enunciado": "Una receta para 4 usa 300 g; para 12, ¿cuánto?",
  "opciones": null,
  "respuesta": "Solución. 900 g.",
  "pista": "Pista. El factor es 3."
 },
 {
  "id": "EJ-MAT51-T03",
  "codigoMat": "MAT-51",
  "enunciado": "Una excursión cuesta 120 € de autobús y 7 € por alumno. Con 20 alumnos, ¿coste total?",
  "opciones": null,
  "respuesta": "Solución. 120 + 7 × 20 = 260 €.",
  "pista": "Pista. Separa coste fijo y variable."
 },
 {
  "id": "EJ-MAT52-T01",
  "codigoMat": "MAT-52",
  "enunciado": "Calcula 15 × 12 de dos maneras.",
  "opciones": null,
  "respuesta": "Solución. 180: 15×(10+2)=150+30; o 12×(10+5)=120+60.",
  "pista": "Pista. Descompón un factor."
 },
 {
  "id": "EJ-MAT52-T02",
  "codigoMat": "MAT-52",
  "enunciado": "¿Por qué 3/4 de 60 es 45?",
  "opciones": null,
  "respuesta": "Solución. 60 ÷ 4 × 3 = 45; se toman tres de cuatro partes iguales.",
  "pista": "Pista. Usa un dibujo de cuatro partes."
 },
 {
  "id": "EJ-MAT52-T03",
  "codigoMat": "MAT-52",
  "enunciado": "Refuta: «si duplico el lado de un cuadrado, duplico su área».",
  "opciones": null,
  "respuesta": "Solución. Falso: lado 2 área 4; lado 4 área 16; se cuadruplica.",
  "pista": "Pista. Compara dos ejemplos."
 },
 {
  "id": "EJ-MAT53-T01",
  "codigoMat": "MAT-53",
  "enunciado": "Calcula área de un patio de 6 m × 4 m.",
  "opciones": null,
  "respuesta": "Solución. 24 m².",
  "pista": "Pista. Multiplica dimensiones."
 },
 {
  "id": "EJ-MAT53-T02",
  "codigoMat": "MAT-53",
  "enunciado": "De 24 m² se reservan 6 m² de paso. ¿Área útil?",
  "opciones": null,
  "respuesta": "Solución. 18 m².",
  "pista": "Pista. Resta zona no cultivable."
 },
 {
  "id": "EJ-MAT53-T03",
  "codigoMat": "MAT-53",
  "enunciado": "Cada maceta ocupa 1,5 m² en 18 m². ¿Máximo ideal y qué limitación indicarías?",
  "opciones": null,
  "respuesta": "Solución. 12 macetas; la disposición y pasillos pueden reducirlo.",
  "pista": "Pista. Divide y cuestiona el supuesto."
 },
 {
  "id": "EJ-MAT54-T01",
  "codigoMat": "MAT-54",
  "enunciado": "3 botellas de 1,5 L: ¿cuántos litros?",
  "opciones": null,
  "respuesta": "Solución. 4,5 L.",
  "pista": "Pista. Multiplica 3 por 1,5."
 },
 {
  "id": "EJ-MAT54-T02",
  "codigoMat": "MAT-54",
  "enunciado": "Precio 40 €, descuento 15 %. ¿Pago?",
  "opciones": null,
  "respuesta": "Solución. 34 €.",
  "pista": "Pista. 15 % de 40 = 6."
 },
 {
  "id": "EJ-MAT54-T03",
  "codigoMat": "MAT-54",
  "enunciado": "Una clase recauda 120 €; gasta 25 % en materiales y 18 € en transporte. ¿Saldo?",
  "opciones": null,
  "respuesta": "Solución. 120 − 30 − 18 = 72 €.",
  "pista": "Pista. Calcula el porcentaje antes de restar."
 }
];

export function ejerciciosDeTema(codigoMat: string): Ejercicio[] {
  return EJERCICIOS.filter((e) => e.codigoMat === codigoMat);
}

/** 108 ejercicios de refuerzo del banco bruto NO_VALIDADO, para repaso S5. */
export const EJERCICIOS_REFUERZO: Ejercicio[] = [
 {
  "id": "EJ-MAT01-R01",
  "codigoMat": "MAT-01",
  "enunciado": "En 47 305, ¿cuánto vale el 7?",
  "opciones": null,
  "respuesta": "7 000.",
  "pista": "Pista 1: Localiza el 7 en la columna de millares, no en la de unidades. Pista 2: Escribe 47 305 como 40 000 + 7 000 + 300 + 5 y señala el sumando del 7."
 },
 {
  "id": "EJ-MAT01-R02",
  "codigoMat": "MAT-01",
  "enunciado": "En 83 642, ¿qué valor tiene el 3?",
  "opciones": null,
  "respuesta": "3 000; identifica la posición de millares.",
  "pista": null
 },
 {
  "id": "EJ-MAT02-R01",
  "codigoMat": "MAT-02",
  "enunciado": "Redondea 6 748 a la centena.",
  "opciones": null,
  "respuesta": "6 700.",
  "pista": "Pista 1: Para redondear a centenas, observa la cifra de las decenas. Pista 2: En 6 748 la decena es 4: decide si mantienes 7 centenas o subes a 8."
 },
 {
  "id": "EJ-MAT02-R02",
  "codigoMat": "MAT-02",
  "enunciado": "Redondea 9 856 a la centena.",
  "opciones": null,
  "respuesta": "9 900; la cifra de decenas es 5.",
  "pista": null
 },
 {
  "id": "EJ-MAT03-R01",
  "codigoMat": "MAT-03",
  "enunciado": "Escribe XLIV en cifras arábigas.",
  "opciones": null,
  "respuesta": "44.",
  "pista": "Pista 1: En números romanos, un símbolo menor antes de uno mayor se resta. Pista 2: Divide XLIV en XL e IV; calcula cada pareja por separado."
 },
 {
  "id": "EJ-MAT03-R02",
  "codigoMat": "MAT-03",
  "enunciado": "Convierte XCIX a cifras arábigas.",
  "opciones": null,
  "respuesta": "99 = 90 + 9.",
  "pista": null
 },
 {
  "id": "EJ-MAT04-R01",
  "codigoMat": "MAT-04",
  "enunciado": "La temperatura pasa de -3 °C a 4 °C. ¿Cuánto aumenta?",
  "opciones": null,
  "respuesta": "7 °C.",
  "pista": "Pista 1: Dibuja una recta desde -3 hasta 4 y cuenta los saltos hacia la derecha. Pista 2: Primero llega de -3 a 0; después de 0 a 4. Suma ambos tramos."
 },
 {
  "id": "EJ-MAT04-R02",
  "codigoMat": "MAT-04",
  "enunciado": "La temperatura pasa de -5 °C a 2 °C. ¿Cuánto sube?",
  "opciones": null,
  "respuesta": "7 °C; cuenta el tramo -5 a 0 y 0 a 2.",
  "pista": null
 },
 {
  "id": "EJ-MAT05-R01",
  "codigoMat": "MAT-05",
  "enunciado": "Calcula 12,50 - 3,75.",
  "opciones": null,
  "respuesta": "8,75.",
  "pista": "Pista 1: Coloca 12,50 y 3,75 con las comas alineadas. Pista 2: Resta centésimas, décimas y unidades con los préstamos necesarios."
 },
 {
  "id": "EJ-MAT05-R02",
  "codigoMat": "MAT-05",
  "enunciado": "Calcula 15,20 - 6,85.",
  "opciones": null,
  "respuesta": "8,35; alinea las comas.",
  "pista": null
 },
 {
  "id": "EJ-MAT06-R01",
  "codigoMat": "MAT-06",
  "enunciado": "Calcula 24 × 15 descomponiendo 15.",
  "opciones": null,
  "respuesta": "24 × (10 + 5) = 240 + 120 = 360.",
  "pista": "Pista 1: Descompón 15 en 10 + 5. Pista 2: Calcula 24 × 10 y 24 × 5; después suma los productos parciales."
 },
 {
  "id": "EJ-MAT06-R02",
  "codigoMat": "MAT-06",
  "enunciado": "Calcula 18 × 24.",
  "opciones": null,
  "respuesta": "432; descompón 24 en 20 + 4.",
  "pista": null
 },
 {
  "id": "EJ-MAT07-R01",
  "codigoMat": "MAT-07",
  "enunciado": "37 lápices en cajas de 6. ¿Cuántas cajas completas y cuántos sobran?",
  "opciones": null,
  "respuesta": "6 cajas completas y 1 lápiz.",
  "pista": "Pista 1: Distingue cajas completas de lápices sueltos. Pista 2: Busca el mayor múltiplo de 6 que no supere 37 y calcula la diferencia."
 },
 {
  "id": "EJ-MAT07-R02",
  "codigoMat": "MAT-07",
  "enunciado": "Coloca 41 lápices en cajas de 6. ¿Cuántas cajas completas llenas y cuántos lápices sobran?",
  "opciones": null,
  "respuesta": "6 cajas completas y sobran 5; no contar el resto como caja llena.",
  "pista": null
 },
 {
  "id": "EJ-MAT08-R01",
  "codigoMat": "MAT-08",
  "enunciado": "Estima 198 × 5 y calcula exactamente.",
  "opciones": null,
  "respuesta": "Aproximación 200 × 5 = 1 000; exacto 990.",
  "pista": "Pista 1: 198 está muy cerca de 200: úsalo para estimar. Pista 2: Calcula 200 × 5 y resta 2 × 5 para recuperar el valor exacto."
 },
 {
  "id": "EJ-MAT08-R02",
  "codigoMat": "MAT-08",
  "enunciado": "Estima 302 × 4 redondeando 302 a la centena y después calcula el producto exacto. ¿Es razonable?",
  "opciones": null,
  "respuesta": "Estimación 1 200; exacto 1 208; diferencia 8.",
  "pista": null
 },
 {
  "id": "EJ-MAT09-R01",
  "codigoMat": "MAT-09",
  "enunciado": "¿Es 6 divisor de 42? Justifica.",
  "opciones": null,
  "respuesta": "Sí, porque 42 = 6 × 7.",
  "pista": "Pista 1: Un divisor divide sin dejar resto. Pista 2: Comprueba si 42 ÷ 6 da un número entero; justifica con una multiplicación."
 },
 {
  "id": "EJ-MAT09-R02",
  "codigoMat": "MAT-09",
  "enunciado": "¿Es 247 divisible entre 13?",
  "opciones": null,
  "respuesta": "Sí; 13 × 19 = 247.",
  "pista": null
 },
 {
  "id": "EJ-MAT10-R01",
  "codigoMat": "MAT-10",
  "enunciado": "Descompón 18 y 24 y halla su m.c.m.",
  "opciones": null,
  "respuesta": "18 = 2 × 3²; 24 = 2³ × 3; m.c.m. = 72.",
  "pista": "Pista 1: Descompón 18 y 24 en factores primos. Pista 2: Para el m.c.m. toma cada primo con el exponente mayor que aparezca."
 },
 {
  "id": "EJ-MAT10-R02",
  "codigoMat": "MAT-10",
  "enunciado": "Descompón 20 y 30 en factores primos y calcula su m.c.m.",
  "opciones": null,
  "respuesta": "20=2²×5; 30=2×3×5; m.c.m.=60.",
  "pista": null
 },
 {
  "id": "EJ-MAT11-R01",
  "codigoMat": "MAT-11",
  "enunciado": "Calcula 8 + 3 × 4.",
  "opciones": null,
  "respuesta": "20.",
  "pista": "Pista 1: Se resuelven multiplicaciones antes que sumas. Pista 2: Calcula primero 3 × 4; después añade 8."
 },
 {
  "id": "EJ-MAT11-R02",
  "codigoMat": "MAT-11",
  "enunciado": "Calcula 12 - 2 × (3 + 1) y explica el orden.",
  "opciones": null,
  "respuesta": "4; primero paréntesis, luego multiplicación y finalmente resta.",
  "pista": null
 },
 {
  "id": "EJ-MAT12-R01",
  "codigoMat": "MAT-12",
  "enunciado": "¿Qué parte son 3 de 8 piezas iguales?",
  "opciones": null,
  "respuesta": "3/8.",
  "pista": "Pista 1: El denominador cuenta las partes iguales del total. Pista 2: Si 3 piezas de 8 están seleccionadas, escribe seleccionadas/total."
 },
 {
  "id": "EJ-MAT12-R02",
  "codigoMat": "MAT-12",
  "enunciado": "De 10 porciones iguales de una pizza se comen 4. Escribe la fracción consumida y explica numerador y denominador.",
  "opciones": null,
  "respuesta": "4/10 (equivalente 2/5); 4 partes tomadas de 10 iguales.",
  "pista": null
 },
 {
  "id": "EJ-MAT13-R01",
  "codigoMat": "MAT-13",
  "enunciado": "Completa 2/3 = ?/12.",
  "opciones": null,
  "respuesta": "8/12.",
  "pista": "Pista 1: Una fracción equivalente se obtiene multiplicando arriba y abajo por el mismo número. Pista 2: Pregunta por qué número se multiplica 3 para llegar a 12; aplícalo al 2."
 },
 {
  "id": "EJ-MAT13-R02",
  "codigoMat": "MAT-13",
  "enunciado": "Completa 3/5 = ?/20 y explica por qué ambas fracciones son equivalentes.",
  "opciones": null,
  "respuesta": "12/20; multiplicar numerador y denominador por 4.",
  "pista": null
 },
 {
  "id": "EJ-MAT14-R01",
  "codigoMat": "MAT-14",
  "enunciado": "Ordena 1/2 y 3/8.",
  "opciones": null,
  "respuesta": "1/2 > 3/8.",
  "pista": "Pista 1: Representa ambas fracciones con partes del mismo tamaño. Pista 2: Convierte 1/2 en octavos y compara los numeradores."
 },
 {
  "id": "EJ-MAT14-R02",
  "codigoMat": "MAT-14",
  "enunciado": "Compara 5/8 y 2/3 con un procedimiento válido.",
  "opciones": null,
  "respuesta": "5/8 < 2/3, pues 15/24 < 16/24.",
  "pista": null
 },
 {
  "id": "EJ-MAT15-R01",
  "codigoMat": "MAT-15",
  "enunciado": "De una botella de 20 partes iguales se beben 2/5 y después 1/4 de su capacidad inicial. ¿Qué fracción se ha bebido?",
  "opciones": null,
  "respuesta": "13/20; 8/20 + 5/20 = 13/20.",
  "pista": "Pista 1: Representa ambos consumos sobre el mismo total inicial. Pista 2: Convierte 2/5 y 1/4 a veinteavos y suma."
 },
 {
  "id": "EJ-MAT15-R02",
  "codigoMat": "MAT-15",
  "enunciado": "De 1 L se bebe 1/2 L y después 1/4 L. ¿Qué fracción de litro queda?",
  "opciones": null,
  "respuesta": "1/4 L; se consumen 3/4 L.",
  "pista": null
 },
 {
  "id": "EJ-MAT16-R01",
  "codigoMat": "MAT-16",
  "enunciado": "Hay 2 L de zumo. ¿Cuántos vasos de 1/2 L se pueden llenar?",
  "opciones": null,
  "respuesta": "4 vasos; 2 ÷ (1/2) = 4.",
  "pista": "Pista 1: Representa cada litro como dos medios litros. Pista 2: Cuenta cuántas mitades caben en 2 litros; comprueba 4 × 1/2 = 2."
 },
 {
  "id": "EJ-MAT16-R02",
  "codigoMat": "MAT-16",
  "enunciado": "Con 5 L de agua, ¿cuántas botellas de 1/4 L puedes llenar?",
  "opciones": null,
  "respuesta": "20 botellas; 5 ÷ 1/4 = 20. Comprobar 20 × 1/4 = 5 L.",
  "pista": null
 },
 {
  "id": "EJ-MAT17-R01",
  "codigoMat": "MAT-17",
  "enunciado": "Ordena 0,7 y 0,65.",
  "opciones": null,
  "respuesta": "0,7 > 0,65.",
  "pista": "Pista 1: Compara las décimas de ambos números; puedes escribir ceros a la derecha sin cambiar su valor. Pista 2: Escribe 0,7 como 0,70 y compara las centésimas con 0,65."
 },
 {
  "id": "EJ-MAT17-R02",
  "codigoMat": "MAT-17",
  "enunciado": "Ordena 0,09; 0,1 y 0,12 y explica las centésimas.",
  "opciones": null,
  "respuesta": "0,09 < 0,1 < 0,12; 0,1 = 0,10.",
  "pista": null
 },
 {
  "id": "EJ-MAT18-R01",
  "codigoMat": "MAT-18",
  "enunciado": "Convierte 1/4 a decimal.",
  "opciones": null,
  "respuesta": "0,25.",
  "pista": "Pista 1: Interpreta 1/4 como una división de 1 entre 4. Pista 2: Busca una fracción equivalente con denominador 100 y escribe su expresión decimal."
 },
 {
  "id": "EJ-MAT18-R02",
  "codigoMat": "MAT-18",
  "enunciado": "Convierte 7/20 a decimal.",
  "opciones": null,
  "respuesta": "0,35; 7 ÷ 20.",
  "pista": null
 },
 {
  "id": "EJ-MAT19-R01",
  "codigoMat": "MAT-19",
  "enunciado": "Un taxi cobra 3 € de inicio y 2 € por kilómetro. ¿Cuánto cuesta un viaje de 5 km?",
  "opciones": null,
  "respuesta": "13 €; 3 + 2 × 5.",
  "pista": "Pista 1: Separa el coste fijo del que depende de los kilómetros. Pista 2: Multiplica 2 por 5 y suma una sola vez los 3 € fijos."
 },
 {
  "id": "EJ-MAT19-R02",
  "codigoMat": "MAT-19",
  "enunciado": "Un servicio cobra 5 € fijos y 3 € por hora. ¿Cuánto cuestan 4 horas?",
  "opciones": null,
  "respuesta": "17 €; 5 + 3 × 4. Distingue coste fijo y variable.",
  "pista": null
 },
 {
  "id": "EJ-MAT20-R01",
  "codigoMat": "MAT-20",
  "enunciado": "En una clase de 20 estudiantes, 5 van andando. ¿Qué fracción y porcentaje representan?",
  "opciones": null,
  "respuesta": "5/20 = 1/4 = 25 %.",
  "pista": "Pista 1: Escribe los que van andando sobre el total. Pista 2: Simplifica 5/20 y conviértelo a porcentaje."
 },
 {
  "id": "EJ-MAT20-R02",
  "codigoMat": "MAT-20",
  "enunciado": "De 40 estudiantes, 14 utilizan bicicleta. Expresa la fracción simplificada y el porcentaje.",
  "opciones": null,
  "respuesta": "14/40 = 7/20 = 35 %. Identifica correctamente parte y total.",
  "pista": null
 },
 {
  "id": "EJ-MAT21-R01",
  "codigoMat": "MAT-21",
  "enunciado": "Un artículo cuesta 100 €. Baja un 10 % y después sube un 10 % sobre el precio rebajado. ¿Vuelve a 100 €?",
  "opciones": null,
  "respuesta": "No; 100 → 90 → 99 €.",
  "pista": "Pista 1: Cada porcentaje se aplica al precio del momento. Pista 2: Calcula el 10 % de 100 y luego el 10 % de 90."
 },
 {
  "id": "EJ-MAT21-R02",
  "codigoMat": "MAT-21",
  "enunciado": "Una mochila de 80 € baja un 25 % y luego sube un 10 % sobre el precio rebajado. ¿Precio final?",
  "opciones": null,
  "respuesta": "66 €; 80 × 0,75 = 60; 60 × 1,10 = 66. No sumar porcentajes.",
  "pista": null
 },
 {
  "id": "EJ-MAT22-R01",
  "codigoMat": "MAT-22",
  "enunciado": "En un plano 1:1.000, un sendero mide 3 cm. ¿Cuántos metros reales representa?",
  "opciones": null,
  "respuesta": "30 m; 3 × 1.000 = 3.000 cm = 30 m.",
  "pista": "Pista 1: La escala indica cuántos centímetros reales representa 1 cm. Pista 2: Multiplica 3 por 1.000 y convierte centímetros a metros."
 },
 {
  "id": "EJ-MAT22-R02",
  "codigoMat": "MAT-22",
  "enunciado": "En un mapa 1:5.000, un camino mide 6 cm. ¿Qué longitud real tiene en metros?",
  "opciones": null,
  "respuesta": "300 m; 6 × 5.000 = 30.000 cm = 300 m.",
  "pista": null
 },
 {
  "id": "EJ-MAT23-R01",
  "codigoMat": "MAT-23",
  "enunciado": "Una botella de 2 L cuesta 4 €. Otra de 1 L cuesta 2,20 €. ¿Cuál sale más barata por litro?",
  "opciones": null,
  "respuesta": "La de 2 L: 2 €/L frente a 2,20 €/L.",
  "pista": "Pista 1: Para comparar tamaños distintos, calcula el precio de una unidad de litro. Pista 2: Divide cada precio entre sus litros y compara €/L."
 },
 {
  "id": "EJ-MAT23-R02",
  "codigoMat": "MAT-23",
  "enunciado": "Compara 3 L por 5,40 € y 2 L por 3,80 €. ¿Qué envase tiene menor precio por litro?",
  "opciones": null,
  "respuesta": "El de 3 L: 1,80 €/L frente a 1,90 €/L. Compara precios unitarios.",
  "pista": null
 },
 {
  "id": "EJ-MAT24-R01",
  "codigoMat": "MAT-24",
  "enunciado": "¿Qué unidad conviene para medir una mesa: cm, L o kg?",
  "opciones": null,
  "respuesta": "cm.",
  "pista": "Pista 1: Piensa qué magnitud de la mesa se quiere medir: longitud, masa o capacidad. Pista 2: Para medir el largo de una mesa necesitas una unidad de longitud, no de volumen ni de masa."
 },
 {
  "id": "EJ-MAT24-R02",
  "codigoMat": "MAT-24",
  "enunciado": "Elige unidad e instrumento para medir el largo de una mesa.",
  "opciones": null,
  "respuesta": "Metros o centímetros y cinta métrica/regla; justificar precisión.",
  "pista": null
 },
 {
  "id": "EJ-MAT25-R01",
  "codigoMat": "MAT-25",
  "enunciado": "Convierte 250 cm a metros.",
  "opciones": null,
  "respuesta": "2,5 m.",
  "pista": "Pista 1: Recuerda que 100 centímetros equivalen a un metro. Pista 2: Divide los centímetros entre 100 para expresarlos en metros."
 },
 {
  "id": "EJ-MAT25-R02",
  "codigoMat": "MAT-25",
  "enunciado": "Convierte 480 cm a metros y justifica el sentido de la conversión.",
  "opciones": null,
  "respuesta": "4,8 m; dividir entre 100.",
  "pista": null
 },
 {
  "id": "EJ-MAT26-R01",
  "codigoMat": "MAT-26",
  "enunciado": "Dos reglas dan 1,24 m y 1,26 m. ¿Cuál es mayor y cuánto difieren?",
  "opciones": null,
  "respuesta": "1,26 m; diferencia 0,02 m = 2 cm.",
  "pista": "Pista 1: Alinea las cifras decimales hasta centésimas. Pista 2: Resta 1,26 − 1,24 y convierte la diferencia a centímetros."
 },
 {
  "id": "EJ-MAT26-R02",
  "codigoMat": "MAT-26",
  "enunciado": "Compara 2,35 m y 2,32 m: ¿qué diferencia hay en centímetros?",
  "opciones": null,
  "respuesta": "3 cm; 0,03 m.",
  "pista": null
 },
 {
  "id": "EJ-MAT27-R01",
  "codigoMat": "MAT-27",
  "enunciado": "Suma 1 h 45 min + 30 min.",
  "opciones": null,
  "respuesta": "2 h 15 min.",
  "pista": "Pista 1: Agrupa los minutos y observa si alcanzan una hora completa. Pista 2: Suma 45 y 30 minutos; cambia cada 60 minutos por una hora."
 },
 {
  "id": "EJ-MAT27-R02",
  "codigoMat": "MAT-27",
  "enunciado": "Una película empieza a las 17:45 y dura 1 h 35 min. ¿Cuándo acaba?",
  "opciones": null,
  "respuesta": "19:20; suma 1 h y luego 35 min.",
  "pista": null
 },
 {
  "id": "EJ-MAT28-R01",
  "codigoMat": "MAT-28",
  "enunciado": "Un triángulo tiene ángulos de 40° y 70°. ¿Cuánto mide el tercero?",
  "opciones": null,
  "respuesta": "70°; 180 − 40 − 70.",
  "pista": "Pista 1: Recuerda la suma de los tres ángulos interiores. Pista 2: Suma 40 + 70 y resta de 180."
 },
 {
  "id": "EJ-MAT28-R02",
  "codigoMat": "MAT-28",
  "enunciado": "En un triángulo dos ángulos miden 35° y 85°. ¿Cuánto mide el tercero?",
  "opciones": null,
  "respuesta": "60°; 180° − 35° − 85° = 60°. Comprobar suma 180°.",
  "pista": null
 },
 {
  "id": "EJ-MAT29-R01",
  "codigoMat": "MAT-29",
  "enunciado": "Un rectángulo de 6 m × 4 m tiene recortado un cuadrado de 2 m × 2 m. ¿Qué área queda?",
  "opciones": null,
  "respuesta": "20 m²; 24 − 4 = 20.",
  "pista": "Pista 1: Dibuja la figura completa y marca la parte eliminada. Pista 2: Calcula el área del rectángulo y réstale el cuadrado."
 },
 {
  "id": "EJ-MAT29-R02",
  "codigoMat": "MAT-29",
  "enunciado": "Una superficie rectangular de 12 m × 5 m pierde una esquina de 2 m × 3 m. ¿Qué área queda?",
  "opciones": null,
  "respuesta": "54 m²; 12 × 5 − 2 × 3 = 60 − 6.",
  "pista": null
 },
 {
  "id": "EJ-MAT30-R01",
  "codigoMat": "MAT-30",
  "enunciado": "Una superficie de 4 m × 2 m se cubre con baldosas de 0,5 m². ¿Cuántas hacen falta sin recortes?",
  "opciones": null,
  "respuesta": "16; área 8 m² ÷ 0,5 m².",
  "pista": "Pista 1: Calcula primero el área total del suelo. Pista 2: Divide el área total entre el área de una baldosa."
 },
 {
  "id": "EJ-MAT30-R02",
  "codigoMat": "MAT-30",
  "enunciado": "Un suelo de 6 m × 3 m se cubre con piezas de 0,75 m². ¿Cuántas se necesitan, sin desperdicio?",
  "opciones": null,
  "respuesta": "24 piezas; 18 ÷ 0,75 = 24. Explicar unidades de área.",
  "pista": null
 },
 {
  "id": "EJ-MAT31-R01",
  "codigoMat": "MAT-31",
  "enunciado": "¿Un cuadrado es un rectángulo? Justifica.",
  "opciones": null,
  "respuesta": "Sí: tiene cuatro ángulos rectos.",
  "pista": "Pista 1: Un rectángulo es un cuadrilátero con cuatro ángulos rectos. Pista 2: Comprueba los cuatro ángulos del cuadrado; ¿cumple la definición de rectángulo?"
 },
 {
  "id": "EJ-MAT31-R02",
  "codigoMat": "MAT-31",
  "enunciado": "¿Es todo cuadrado un rectángulo? ¿Es todo rectángulo un cuadrado? Justifica con propiedades.",
  "opciones": null,
  "respuesta": "Sí a la primera: cuatro ángulos rectos. No a la segunda: no todos tienen cuatro lados iguales.",
  "pista": null
 },
 {
  "id": "EJ-MAT32-R01",
  "codigoMat": "MAT-32",
  "enunciado": "Una circunferencia tiene diámetro de 8 cm. ¿Cuál es su radio?",
  "opciones": null,
  "respuesta": "4 cm; el radio es la mitad del diámetro.",
  "pista": "Pista 1: Identifica el segmento que pasa por el centro y une dos puntos de la circunferencia. Pista 2: El diámetro contiene dos radios: divide 8 entre 2."
 },
 {
  "id": "EJ-MAT32-R02",
  "codigoMat": "MAT-32",
  "enunciado": "Una circunferencia tiene radio de 7 cm. ¿Cuánto mide su diámetro?",
  "opciones": null,
  "respuesta": "14 cm; el diámetro es dos veces el radio.",
  "pista": null
 },
 {
  "id": "EJ-MAT33-R01",
  "codigoMat": "MAT-33",
  "enunciado": "Dibuja seis cuadrados iguales en forma de cruz: cuatro en fila, uno encima del segundo y otro debajo del segundo. ¿Puede plegarse como cubo?",
  "opciones": null,
  "respuesta": "Sí; es un desarrollo válido de seis caras sin solapamiento.",
  "pista": "Pista 1: Un cubo tiene seis caras cuadradas iguales. Pista 2: Comprueba que al plegar las cuatro caras laterales, las otras dos cierran arriba y abajo."
 },
 {
  "id": "EJ-MAT33-R02",
  "codigoMat": "MAT-33",
  "enunciado": "¿Bastan cinco cuadrados para un desarrollo completo de un cubo? Razona.",
  "opciones": null,
  "respuesta": "No; faltaría una de sus seis caras.",
  "pista": null
 },
 {
  "id": "EJ-MAT34-R01",
  "codigoMat": "MAT-34",
  "enunciado": "Dibuja un segmento AB de 4 cm. Marca su punto medio y traza la perpendicular por él. ¿Qué has construido?",
  "opciones": null,
  "respuesta": "Mediatriz; pasa por el punto medio a 2 cm de A y B y forma 90°.",
  "pista": "Pista 1: Busca el punto que está a igual distancia de A y B. Pista 2: Marca los 2 cm desde A y traza una recta perpendicular; comprueba 90°."
 },
 {
  "id": "EJ-MAT34-R02",
  "codigoMat": "MAT-34",
  "enunciado": "Traza la mediatriz de un segmento de 8 cm. ¿A qué distancia queda el punto medio de cada extremo y qué ángulo forma?",
  "opciones": null,
  "respuesta": "4 cm de cada extremo; ángulo recto de 90°. Debe observarse la construcción.",
  "pista": null
 },
 {
  "id": "EJ-MAT35-R01",
  "codigoMat": "MAT-35",
  "enunciado": "Localiza (2,5): ¿qué coordenada es horizontal?",
  "opciones": null,
  "respuesta": "2.",
  "pista": "Pista 1: En un par (x,y), la primera coordenada señala el eje horizontal. Pista 2: Separa el primer y el segundo número de (2,5) y asocia cada uno a su eje."
 },
 {
  "id": "EJ-MAT35-R02",
  "codigoMat": "MAT-35",
  "enunciado": "En un plano, desde (2,3) avanza 4 a la derecha y 2 arriba.",
  "opciones": null,
  "respuesta": "(6,5); primero x, después y.",
  "pista": null
 },
 {
  "id": "EJ-MAT36-R01",
  "codigoMat": "MAT-36",
  "enunciado": "Un punto está a 3 cuadros a la izquierda del eje vertical. ¿Dónde queda su simétrico?",
  "opciones": null,
  "respuesta": "A 3 cuadros a la derecha, misma altura.",
  "pista": "Pista 1: En una simetría axial, punto e imagen quedan a la misma distancia del eje. Pista 2: Cuenta tres cuadros perpendicularmente al eje hacia el lado opuesto, conservando la altura."
 },
 {
  "id": "EJ-MAT36-R02",
  "codigoMat": "MAT-36",
  "enunciado": "Refleja el punto (3,2) respecto al eje vertical de coordenadas (eje y, x = 0).",
  "opciones": null,
  "respuesta": "(-3,2); cambia el signo de x.",
  "pista": null
 },
 {
  "id": "EJ-MAT37-R01",
  "codigoMat": "MAT-37",
  "enunciado": "Volumen de prisma 2 × 3 × 4 cm.",
  "opciones": null,
  "respuesta": "24 cm³.",
  "pista": "Pista 1: El volumen cuenta cubos unitarios dentro del sólido. Pista 2: Multiplica largo × ancho × alto usando medidas en la misma unidad."
 },
 {
  "id": "EJ-MAT37-R02",
  "codigoMat": "MAT-37",
  "enunciado": "Calcula el volumen de un prisma de 4 cm × 3 cm × 5 cm.",
  "opciones": null,
  "respuesta": "60 cm³; multiplica tres dimensiones.",
  "pista": null
 },
 {
  "id": "EJ-MAT38-R01",
  "codigoMat": "MAT-38",
  "enunciado": "Convierte 2 000 cm³ a litros.",
  "opciones": null,
  "respuesta": "2 L.",
  "pista": "Pista 1: Un litro equivale a un decímetro cúbico. Pista 2: Convierte primero el volumen a dm³ y después a litros, sin mezclar capacidad útil con volumen total."
 },
 {
  "id": "EJ-MAT38-R02",
  "codigoMat": "MAT-38",
  "enunciado": "Convierte 2,5 L a mililitros.",
  "opciones": null,
  "respuesta": "2 500 mL; 1 L = 1 000 mL.",
  "pista": null
 },
 {
  "id": "EJ-MAT39-R01",
  "codigoMat": "MAT-39",
  "enunciado": "Una caja de 5 cm de largo se dibuja a escala 1:5. ¿Cuánto mide en el dibujo?",
  "opciones": null,
  "respuesta": "1 cm; 5 ÷ 5 = 1.",
  "pista": "Pista 1: Una escala 1:5 reduce las longitudes cinco veces. Pista 2: Divide la longitud real entre 5, manteniendo las unidades."
 },
 {
  "id": "EJ-MAT39-R02",
  "codigoMat": "MAT-39",
  "enunciado": "Un modelo de 9 cm × 6 cm × 3 cm se dibuja a escala 1:3. ¿Cuáles son sus dimensiones en el dibujo?",
  "opciones": null,
  "respuesta": "3 cm × 2 cm × 1 cm; dividir cada longitud entre 3, sin elevar el factor al cubo.",
  "pista": null
 },
 {
  "id": "EJ-MAT40-R01",
  "codigoMat": "MAT-40",
  "enunciado": "Continúa 3, 7, 11, 15, ...",
  "opciones": null,
  "respuesta": "19.",
  "pista": "Pista 1: Busca qué cambia y qué se mantiene en la secuencia. Pista 2: Calcula diferencias entre términos consecutivos y prueba la regla en el siguiente."
 },
 {
  "id": "EJ-MAT40-R02",
  "codigoMat": "MAT-40",
  "enunciado": "Continúa 5, 9, 13, 17, ... dos términos y explica si la diferencia es constante.",
  "opciones": null,
  "respuesta": "21, 25; sumar 4 cada vez.",
  "pista": null
 },
 {
  "id": "EJ-MAT41-R01",
  "codigoMat": "MAT-41",
  "enunciado": "Resuelve x + 7 = 18 y comprueba.",
  "opciones": null,
  "respuesta": "x = 11; 11 + 7 = 18.",
  "pista": "Pista 1: Piensa qué número sumado a 7 produce 18. Pista 2: Resta 7 a ambos miembros y sustituye el resultado."
 },
 {
  "id": "EJ-MAT41-R02",
  "codigoMat": "MAT-41",
  "enunciado": "Resuelve x + 6 = 19 y comprueba la igualdad.",
  "opciones": null,
  "respuesta": "x = 13; 13 + 6 = 19. Mostrar operación inversa.",
  "pista": null
 },
 {
  "id": "EJ-MAT42-R01",
  "codigoMat": "MAT-42",
  "enunciado": "Resuelve 3x + 5 = 20.",
  "opciones": null,
  "respuesta": "x = 5.",
  "pista": "Pista 1: Para aislar x, conserva la igualdad en ambos miembros. Pista 2: Resta 5 a ambos lados y divide después entre 3; sustituye para comprobar."
 },
 {
  "id": "EJ-MAT42-R02",
  "codigoMat": "MAT-42",
  "enunciado": "Resuelve 4x = 36 y comprueba.",
  "opciones": null,
  "respuesta": "x = 9; 4 × 9 = 36.",
  "pista": null
 },
 {
  "id": "EJ-MAT43-R01",
  "codigoMat": "MAT-43",
  "enunciado": "Si y = 2x + 1, halla y cuando x = 4.",
  "opciones": null,
  "respuesta": "9.",
  "pista": "Pista 1: Distingue x, que puede cambiar, de los números fijos 2 y 1. Pista 2: Sustituye x por 4 en 2x + 1 y respeta primero la multiplicación."
 },
 {
  "id": "EJ-MAT43-R02",
  "codigoMat": "MAT-43",
  "enunciado": "Completa la tabla de y = 2x + 1 para x = 0, 2, 5.",
  "opciones": null,
  "respuesta": "y = 1, 5, 11; sustituye cada x.",
  "pista": null
 },
 {
  "id": "EJ-MAT44-R01",
  "codigoMat": "MAT-44",
  "enunciado": "Diseña pasos para calcular cuántas pulseras de 6 € puedes comprar con 20 € y 2 € de envío fijo.",
  "opciones": null,
  "respuesta": "3 pulseras; (20 − 2) ÷ 6 = 3. Algoritmo: restar envío, dividir, tomar parte entera y verificar coste.",
  "pista": "Pista 1: El envío se paga una sola vez; reserva primero ese dinero. Pista 2: Divide el resto por 6, toma solo unidades enteras y comprueba el total."
 },
 {
  "id": "EJ-MAT44-R02",
  "codigoMat": "MAT-44",
  "enunciado": "Con 35 €, pulseras de 8 € y envío fijo de 3 €, ¿cuántas caben? Explica el algoritmo.",
  "opciones": null,
  "respuesta": "4 pulseras; (35 − 3) ÷ 8 = 4; 4 × 8 + 3 = 35.",
  "pista": null
 },
 {
  "id": "EJ-MAT45-R01",
  "codigoMat": "MAT-45",
  "enunciado": "Encuestas solo a participantes del club de fútbol. ¿Representa a toda la escuela?",
  "opciones": null,
  "respuesta": "No necesariamente; selección sesgada.",
  "pista": "Pista 1: Piensa quiénes no pudieron responder a esa encuesta. Pista 2: Compara el grupo del club de fútbol con toda la escuela y detecta el sesgo de selección."
 },
 {
  "id": "EJ-MAT45-R02",
  "codigoMat": "MAT-45",
  "enunciado": "Para conocer cómo llega al colegio todo el alumnado, ¿sería representativo preguntar solo a quienes van en bicicleta? Propón una muestra mejor.",
  "opciones": null,
  "respuesta": "No; muestra sesgada. Seleccionar estudiantes de distintas clases y medios de transporte.",
  "pista": null
 },
 {
  "id": "EJ-MAT46-R01",
  "codigoMat": "MAT-46",
  "enunciado": "De 20 alumnos, 8 eligen fútbol. Frecuencia relativa.",
  "opciones": null,
  "respuesta": "8/20 = 0,4 = 40 %.",
  "pista": "Pista 1: La frecuencia absoluta es 8; la relativa compara 8 con el total 20. Pista 2: Divide 8 entre 20 y, si lo piden, expresa el cociente en porcentaje."
 },
 {
  "id": "EJ-MAT46-R02",
  "codigoMat": "MAT-46",
  "enunciado": "En 20 encuestas: A=8, B=7, C=5. ¿Frecuencia relativa de A?",
  "opciones": null,
  "respuesta": "8/20 = 0,4 = 40 %.",
  "pista": null
 },
 {
  "id": "EJ-MAT47-R01",
  "codigoMat": "MAT-47",
  "enunciado": "Compara media y mediana de 2,3,3,4,8. ¿Qué dato eleva más la media?",
  "opciones": null,
  "respuesta": "Media 4; mediana 3; el 8 eleva la media.",
  "pista": "Pista 1: Ordena los datos e identifica el central. Pista 2: Suma 20 y divide entre 5; compara con la mediana y observa el 8."
 },
 {
  "id": "EJ-MAT47-R02",
  "codigoMat": "MAT-47",
  "enunciado": "Para 2, 2, 3, 3, 15, calcula media y mediana y explica cuál es más sensible al valor extremo.",
  "opciones": null,
  "respuesta": "Media 5; mediana 3; el 15 eleva la media. Suma 25 entre 5.",
  "pista": null
 },
 {
  "id": "EJ-MAT48-R01",
  "codigoMat": "MAT-48",
  "enunciado": "Compara 4,4,4,4 y 1,3,5,7. ¿Qué conjunto tiene mayor rango?",
  "opciones": null,
  "respuesta": "El segundo: rango 7 − 1 = 6; el primero tiene rango 0.",
  "pista": "Pista 1: El rango compara el valor mayor y el menor. Pista 2: Calcula máximo menos mínimo en ambos conjuntos."
 },
 {
  "id": "EJ-MAT48-R02",
  "codigoMat": "MAT-48",
  "enunciado": "Compara los rangos de 6,6,6,6 y 3,5,7,9. ¿Qué conjunto presenta más dispersión según el rango?",
  "opciones": null,
  "respuesta": "El segundo; rango 9 − 3 = 6 frente a 0.",
  "pista": null
 },
 {
  "id": "EJ-MAT49-R01",
  "codigoMat": "MAT-49",
  "enunciado": "Tras tres caras de moneda equilibrada, P(cara siguiente).",
  "opciones": null,
  "respuesta": "1/2.",
  "pista": "Pista 1: Cada lanzamiento de una moneda equilibrada es independiente de los anteriores. Pista 2: Las tres caras previas no cambian los dos resultados equiprobables del siguiente lanzamiento."
 },
 {
  "id": "EJ-MAT49-R02",
  "codigoMat": "MAT-49",
  "enunciado": "Tras cuatro resultados «cara» con una moneda equilibrada, ¿cuál es la probabilidad de «cara» en el siguiente lanzamiento?",
  "opciones": null,
  "respuesta": "1/2; lanzamientos independientes, la racha no altera la probabilidad.",
  "pista": null
 },
 {
  "id": "EJ-MAT50-R01",
  "codigoMat": "MAT-50",
  "enunciado": "3 camisetas y 2 pantalones: conjuntos.",
  "opciones": null,
  "respuesta": "6.",
  "pista": "Pista 1: Cada camiseta puede combinarse con cada pantalón. Pista 2: Dibuja un árbol con tres ramas de camisetas y dos opciones en cada rama."
 },
 {
  "id": "EJ-MAT50-R02",
  "codigoMat": "MAT-50",
  "enunciado": "Con 4 camisetas y 3 pantalones, ¿cuántos conjuntos distintos se pueden formar?",
  "opciones": null,
  "respuesta": "12; 4×3, sin omitir ni repetir combinaciones.",
  "pista": null
 },
 {
  "id": "EJ-MAT51-R01",
  "codigoMat": "MAT-51",
  "enunciado": "Hay 24 alumnos y grupos de 4. ¿Cuántos grupos? Explica la pregunta.",
  "opciones": null,
  "respuesta": "6 grupos; 24 ÷ 4.",
  "pista": "Pista 1: Identifica qué se pide: número de grupos, no número de alumnos. Pista 2: Divide 24 alumnos entre 4 alumnos por grupo y explica la unidad del cociente."
 },
 {
  "id": "EJ-MAT51-R02",
  "codigoMat": "MAT-51",
  "enunciado": "Un billete cuesta 7 €. ¿Cuánto cuestan 5 y cuánto sobra de 40 €?",
  "opciones": null,
  "respuesta": "35 € y sobran 5 €; identifica ambas preguntas.",
  "pista": null
 },
 {
  "id": "EJ-MAT52-R01",
  "codigoMat": "MAT-52",
  "enunciado": "Un cuadrado de lado 2 cm tiene área 4 cm². Si duplicas el lado a 4 cm, ¿se duplica el área?",
  "opciones": null,
  "respuesta": "No; pasa a 16 cm², cuatro veces mayor.",
  "pista": "Pista 1: El área de un cuadrado depende del lado multiplicado por sí mismo. Pista 2: Compara 2² con 4² y decide si el factor es 2 o 4."
 },
 {
  "id": "EJ-MAT52-R02",
  "codigoMat": "MAT-52",
  "enunciado": "Un cuadrado de lado 5 cm aumenta su lado al triple. ¿Su área también se triplica? Justifica.",
  "opciones": null,
  "respuesta": "No; área inicial 25 cm², final 225 cm²: se multiplica por 9. Contraejemplo válido.",
  "pista": null
 },
 {
  "id": "EJ-MAT53-R01",
  "codigoMat": "MAT-53",
  "enunciado": "Una jardinera mide 3 m × 2 m. ¿Cuánta superficie plantable si toda se utiliza?",
  "opciones": null,
  "respuesta": "6 m²; supuesto: toda la superficie es útil.",
  "pista": "Pista 1: La superficie plantable depende del supuesto de que se usa todo el rectángulo. Pista 2: Multiplica 3 m por 2 m y expresa m²; indica que no se descuentan pasillos ni bordes."
 },
 {
  "id": "EJ-MAT53-R02",
  "codigoMat": "MAT-53",
  "enunciado": "Una jardinera mide 4 m × 1,5 m. Calcula la superficie plantable suponiendo que toda la base se utiliza; indica el supuesto.",
  "opciones": null,
  "respuesta": "6 m²; se supone toda la base rectangular aprovechable, sin bordes ni zonas excluidas.",
  "pista": null
 },
 {
  "id": "EJ-MAT54-R01",
  "codigoMat": "MAT-54",
  "enunciado": "De 120 €, reserva 25 % y gasta 18 €. ¿Cuánto queda?",
  "opciones": null,
  "respuesta": "72 €.",
  "pista": "Pista 1: Separa dos acciones: reservar el 25 % y gastar 18 € del total inicial. Pista 2: Calcula el 25 % de 120 €, resta esa reserva y luego los 18 €; verifica qué dinero queda disponible."
 },
 {
  "id": "EJ-MAT54-R02",
  "codigoMat": "MAT-54",
  "enunciado": "Tienes 100 €; gastas primero el 20 % y luego 15 € del resto. ¿Cuánto queda?",
  "opciones": null,
  "respuesta": "65 €; 100 - 20 - 15, con descuento aplicado antes del gasto.",
  "pista": null
 }
];

export function ejercicioPorId(id: string): Ejercicio | undefined {
  return EJERCICIOS.find((e) => e.id === id) ?? EJERCICIOS_REFUERZO.find((e) => e.id === id);
}
