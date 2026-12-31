import type { Ejercicio } from './ejercicios';
import type { PerfilAlumno } from './modelo';
import { CREDITOS_POR_ACIERTO, CREDITOS_POR_ACIERTO_REPETIDO } from './progreso';
import { heroeActivo } from './heroes';
import { explicacionDeTema } from './explicaciones';

export const MAX_INTENTOS = 3;

export function normalizarRespuesta(texto: string): string {
  return texto
    .trim()
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^[a-d]\)\s*/, '')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/[.;:]$/, '');
}

const PALABRAS_NUMERO: Record<string, number> = {
  cero: 0, uno: 1, una: 1, un: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5,
  seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12,
  trece: 13, catorce: 14, quince: 15, veinte: 20, treinta: 30, cuarenta: 40,
  cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90, cien: 100,
  medio: 0.5, mitad: 0.5, tercio: 1 / 3, cuarto: 0.25,
};

function valorToken(token: string): number | null {
  const t = normalizarRespuesta(token).replace(/\s+/g, '');
  if (t in PALABRAS_NUMERO) return PALABRAS_NUMERO[t]!;
  const porcentaje = t.match(/^(-?\d+(?:[.,]\d+)?)%$/);
  if (porcentaje) return Number(porcentaje[1]!.replace(',', '.')) / 100;
  const mixta = t.match(/^(-?\d+)(?:y)?(\d+)\/(\d+)$/);
  if (mixta && Number(mixta[3]) !== 0) {
    const signo = Number(mixta[1]) < 0 ? -1 : 1;
    return Number(mixta[1]) + signo * (Number(mixta[2]) / Number(mixta[3]));
  }
  const fraccion = t.match(/^(-?\d+)\/(\d+)$/);
  if (fraccion && Number(fraccion[2]) !== 0) return Number(fraccion[1]) / Number(fraccion[2]);
  const limpio = t
    .replace(/\s(?=\d{3}(\D|$))/g, '')
    .replace(/\.(?=\d{3}(\D|$))/g, '')
    .replace(',', '.');
  if (!/^-?\d+(?:\.\d+)?$/.test(limpio)) return null;
  const valor = Number(limpio);
  return Number.isFinite(valor) ? valor : null;
}

/** Extrae valores en orden, aceptando fracciones, porcentajes y palabras. */
export function valoresNumericos(texto: string): number[] {
  let limpio = ` ${normalizarRespuesta(texto)} `;
  limpio = limpio
    .replace(/\bun medio\b/g, ' 0,5 ')
    .replace(/\buna mitad\b/g, ' 0,5 ')
    .replace(/\btres cuartos\b/g, ' 0,75 ')
    .replace(/\bun cuarto\b/g, ' 0,25 ')
    .replace(/\bun tercio\b/g, ' 0,3333333333 ');
  const patron = /-?\d+\s+\d+\s*\/\s*\d+|-?\d+\s*\/\s*\d+|-?\d+(?:[.,]\d+)?\s*%|-?\d{1,3}(?: \d{3})+(?:,\d+)?|-?\d{1,3}(?:\.\d{3})+(?:,\d+)?|-?\d+(?:[.,]\d+)?|\b(?:cero|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien)\b/g;
  return [...limpio.matchAll(patron)]
    .map((m) => valorToken(m[0]))
    .filter((v): v is number => v !== null);
}

function cerca(a: number, b: number): boolean {
  return Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 1e-9);
}

function secuenciasIguales(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((v, i) => cerca(v, b[i]!));
}

function multiconjuntosIguales(a: number[], b: number[]): boolean {
  return secuenciasIguales([...a].sort((x, y) => x - y), [...b].sort((x, y) => x - y));
}

const VACIAS = new Set(['el','la','los','las','un','una','unos','unas','de','del','a','al','en','y','o','que','es','son','se','por','para','con','sin','su','sus','lo','como','mas','menos','solucion','respuesta','razonada','explicacion','porque','pues','entonces','resultado','aproximadamente','aprox']);

function tokensClave(texto: string): string[] {
  return normalizarRespuesta(texto)
    .replace(/[^a-z0-9ñ\s/-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !VACIAS.has(t) && valorToken(t) === null);
}

function booleano(texto: string): boolean | null {
  const t = normalizarRespuesta(texto);
  if (/^(si|verdadero|correcto|es correcto|se cumple)\b/.test(t)) return true;
  if (/^(no|falso|incorrecto|no es correcto|no se cumple)\b/.test(t)) return false;
  return null;
}

/**
 * Corrección tolerante P0: acepta equivalentes matemáticos y de formato
 * (fracción/decimal/porcentaje/palabras, unidades omitidas, x = valor,
 * multipartes y conjuntos), sin exigir la redacción literal de la clave.
 * En respuestas abiertas exige las ideas clave; sigue NO_VALIDADO.
 */
export function esCorrecta(ejercicio: Ejercicio, respuestaAlumno: string): boolean {
  if (!respuestaAlumno.trim()) return false;
  const alumno = normalizarRespuesta(respuestaAlumno);
  const clave = normalizarRespuesta(ejercicio.respuesta);
  if (alumno === clave) return true;

  const boolAlumno = booleano(alumno);
  const boolClave = booleano(clave);
  if (boolAlumno !== null && boolClave !== null && boolAlumno !== boolClave) return false;

  const valoresAlumno = valoresNumericos(respuestaAlumno);
  const valoresClave = valoresNumericos(ejercicio.respuesta);
  if (valoresClave.length > 0) {
    if (valoresAlumno.length === 0) return false;
    const exigeOrden = /ordena|orden|de menor|de mayor|creciente|decreciente|secuencia|patron/.test(normalizarRespuesta(ejercicio.enunciado));
    const numericoOk = exigeOrden
      ? secuenciasIguales(valoresAlumno, valoresClave)
      : secuenciasIguales(valoresAlumno, valoresClave) || multiconjuntosIguales(valoresAlumno, valoresClave);
    if (!numericoOk) return false;
    // Si la clave además afirma sí/no, esa parte también debe coincidir.
    if (boolClave !== null) return boolAlumno === boolClave;
    return true;
  }

  if (boolClave !== null && boolAlumno !== null) return boolAlumno === boolClave;

  const claveTokens = [...new Set(tokensClave(ejercicio.respuesta))];
  const alumnoTokens = new Set(tokensClave(respuestaAlumno));
  if (claveTokens.length === 0) return alumno === clave;
  const presentes = claveTokens.filter((t) => alumnoTokens.has(t)).length;
  // Abiertas: todas las ideas si son pocas; al menos 70 % si la clave es larga.
  return claveTokens.length <= 3
    ? presentes === claveTokens.length
    : presentes / claveTokens.length >= 0.7;
}

/** Nébula activa añade una pista extra al principio. */
export function ayudasConHeroe(perfil: PerfilAlumno, ejercicio: Ejercicio): string[] {
  const base = ayudasProgresivas(ejercicio);
  if (heroeActivo(perfil)?.id !== 'nebula') return base;
  return [`Pista extra de Nébula para «${ejercicio.enunciado}»: di qué dato conoces, qué te piden y qué idea de ${ejercicio.codigoMat} los conecta.`, ...base];
}

function datosDelEnunciado(ejercicio: Ejercicio): string {
  const numeros = ejercicio.enunciado.match(/-?\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?\s*%?/g) ?? [];
  const unicos = [...new Set(numeros.map((n) => n.trim()))].slice(0, 6);
  return unicos.length ? unicos.join(', ') : 'las palabras clave del enunciado';
}

function formatoEsperado(ejercicio: Ejercicio): string {
  if (ejercicio.opciones) return 'elige la opción que cumple la condición, no la que solo se parece';
  if (/%/.test(ejercicio.respuesta)) return 'puedes responder como porcentaje, decimal o fracción equivalente';
  if (/\//.test(ejercicio.respuesta)) return 'puedes responder con una fracción equivalente o su decimal';
  if (/;/.test(ejercicio.respuesta)) return 'responde cada parte pedida, separada por punto y coma';
  if (valoresNumericos(ejercicio.respuesta).length > 1) return 'incluye todos los valores pedidos, en el orden del enunciado';
  if (valoresNumericos(ejercicio.respuesta).length === 1) return 'da el valor con su unidad si el enunciado la pide; un equivalente también vale';
  return 'responde con la idea clave y una razón breve, no hace falta copiar una frase exacta';
}

/**
 * Tres ayudas específicas por ejercicio: orientación con sus datos,
 * estrategia del tema/pista propia y ejemplo guiado del tema aplicado
 * a este enunciado. Ninguna es la plantilla genérica anterior.
 */
export function ayudasProgresivas(ejercicio: Ejercicio): string[] {
  const explicacion = explicacionDeTema(ejercicio.codigoMat);
  const pista = ejercicio.pista?.trim().replace(/^pista progresiva:\s*/i, '');
  const datos = datosDelEnunciado(ejercicio);
  return [
    `Orientación (${ejercicio.codigoMat}): en «${ejercicio.enunciado}» localiza ${datos}. Idea del tema: ${explicacion.idea}`,
    pista
      ? `Estrategia para este ejercicio: ${pista} Aplícala paso a paso a ${datos} y vigila este error: ${explicacion.errorFrecuente}`
      : `Estrategia para este ejercicio: usa la idea de ${ejercicio.codigoMat} con ${datos}. Error a evitar: ${explicacion.errorFrecuente}`,
    `Ejemplo guiado: ${explicacion.ejemplo} Ahora haz lo mismo con «${ejercicio.enunciado}»; ${formatoEsperado(ejercicio)}. Comprobación: ${explicacion.comprobacion}`,
  ];
}

/** 1-2 frases al revelar la solución (PDF equipo, ítem 9), NO_VALIDADO. */
export function explicacionBreveSolucion(ejercicio: Ejercicio): string {
  const e = explicacionDeTema(ejercicio.codigoMat);
  return `Por qué: ${e.idea} Comprobación: ${e.comprobacion}`;
}

export interface ResultadoSesion {
  total: number;
  aciertos: number;
  aciertosPrimerIntento: number;
  completado: boolean;
  dominado: boolean;
  dominadoNuevo: boolean;
  estrellaNueva: boolean;
  creditosGanados: number;
  bonusQuantor: boolean;
}

export function mayoria(total: number): number {
  return Math.floor(total / 2) + 1;
}

/** Cierra la sesión: completa si acierta la mayoría y da 1 estrella una sola vez. */
export function cerrarSesion(
  perfil: PerfilAlumno,
  codigoMat: string,
  total: number,
  aciertos: number,
  intentos: number,
  ahora = new Date(),
  aciertosPrimerIntento = aciertos,
): { perfil: PerfilAlumno; resultado: ResultadoSesion } {
  const completado = aciertos >= mayoria(total);
  // P1: completado != dominado. Dominio = completar con >=80 % a primer intento.
  const dominadoAhora = completado && total > 0 && aciertosPrimerIntento >= Math.ceil(total * 0.8);
  const copia = structuredClone(perfil);
  const anterior = copia.progresoTemas[codigoMat];
  const yaCompletado = anterior?.estado === 'completado';
  const estrellaNueva = completado && !anterior?.estrellaGanada;
  copia.progresoTemas[codigoMat] = {
    codigoMat,
    estado: completado || yaCompletado ? 'completado' : 'en-curso',
    intentos: (anterior?.intentos ?? 0) + intentos,
    aciertos: (anterior?.aciertos ?? 0) + aciertos,
    estrellaGanada: Boolean(anterior?.estrellaGanada || estrellaNueva),
    actualizadoEn: ahora.toISOString(),
    aciertosPrimerIntento: Math.max(anterior?.aciertosPrimerIntento ?? 0, aciertosPrimerIntento),
    preguntasPrimerIntento: Math.max(anterior?.preguntasPrimerIntento ?? 0, total),
    dominado: Boolean(anterior?.dominado || dominadoAhora),
    dominadoEn: anterior?.dominadoEn ?? (dominadoAhora ? ahora.toISOString() : null),
  };
  if (estrellaNueva) {
    copia.economia.estrellasSaldo += 1;
    copia.economia.estrellasHistoricas += 1;
    copia.historial.push({
      id: crypto.randomUUID(),
      tipo: 'estrella-tema',
      fecha: ahora.toISOString(),
      detalle: `1 estrella por completar ${codigoMat}`,
    });
  }
  const bonusQuantor = heroeActivo(copia)?.id === 'quantor';
  const baseCreditos = aciertos * (yaCompletado ? CREDITOS_POR_ACIERTO_REPETIDO : CREDITOS_POR_ACIERTO);
  const creditosGanados = bonusQuantor ? Math.round(baseCreditos * 1.5) : baseCreditos;
  copia.economia.creditosEnergia += creditosGanados;
  if (creditosGanados > 0) {
    copia.historial.push({
      id: crypto.randomUUID(),
      tipo: 'creditos-tema',
      fecha: ahora.toISOString(),
      detalle: `${creditosGanados} de energía por ${codigoMat}${yaCompletado ? ' (repetición)' : ''}${bonusQuantor ? ' (Quantor +50 %)' : ''}`,
    });
  }
  copia.actualizadoEn = ahora.toISOString();
  return { perfil: copia, resultado: { total, aciertos, aciertosPrimerIntento, completado, dominado: Boolean(copia.progresoTemas[codigoMat]?.dominado), dominadoNuevo: dominadoAhora && !anterior?.dominado, estrellaNueva, creditosGanados, bonusQuantor } };
}

/** P1 PP-13: mezcla determinista de opciones para que la correcta no viva en B/C. */
export function opcionesPresentadas(ejercicio: Ejercicio, semilla = ''): string[] {
  const opciones = [...(ejercicio.opciones ?? [])];
  let h = 2166136261;
  for (const c of `${ejercicio.id}|${semilla}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  for (let i = opciones.length - 1; i > 0; i -= 1) {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    const j = Math.abs(h) % (i + 1);
    [opciones[i], opciones[j]] = [opciones[j]!, opciones[i]!];
  }
  return opciones;
}
/** P1 PP-14: formato esperado en lenguaje infantil, sin revelar la respuesta. */
export function formatoRespuesta(ejercicio: Ejercicio): string {
  if (ejercicio.opciones) return 'Elige una opción. Puedes descartar primero las que no cumplen la condición.';
  const partes = ejercicio.respuesta.split(';').filter((x) => x.trim()).length;
  if (partes > 1) return `Responde las ${partes} partes pedidas, separadas por punto y coma. Un equivalente también vale.`;
  if (/%/.test(ejercicio.respuesta)) return 'Responde con un porcentaje, un decimal o una fracción equivalente.';
  if (/\//.test(ejercicio.respuesta)) return 'Responde con una fracción equivalente o con su decimal.';
  if (valoresNumericos(ejercicio.respuesta).length > 0) return 'Escribe el valor; añade la unidad si el enunciado la pide. Un equivalente también vale.';
  return 'Responde con la idea clave y una razón breve. No hace falta copiar una frase exacta.';
}
/** P1 PP-15: tipo de apoyo visual esquemático según el enunciado (no sustituye datos). */
export function tipoApoyoVisual(ejercicio: Ejercicio): 'fraccion' | 'recta' | 'grafico' | 'geometria' | 'tabla' | null {
  const t = normalizarRespuesta(ejercicio.enunciado);
  if (/fraccion|barra|colorea|parte de|\d+\s*\/\s*\d+/.test(t)) return 'fraccion';
  if (/grafico|diagrama|histograma|eje|puntos/.test(t)) return 'grafico';
  if (/tabla|frecuencia|media|mediana|moda|probabilidad|dado|moneda|urna/.test(t)) return 'tabla';
  if (/angulo|triangulo|cuadrado|rectangulo|circulo|perimetro|area|volumen|poligono|diagonal|mediatriz|bisectriz|plano|coordenada|escala|desarrollo|cubo|prisma/.test(t)) return 'geometria';
  if (/ordena|recta|entero|temperatura|deuda|nivel|posicion/.test(t)) return 'recta';
  return null;
}
