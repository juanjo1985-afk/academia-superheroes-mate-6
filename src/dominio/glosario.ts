import type { IdZona } from './modelo';
import { ZONAS } from './zonas';

export interface TerminoGlosario {
  termino: string;
  definicion: string;
  codigoMat: string;
  tituloTema: string;
  zonaId: IdZona;
  nombreZona: string;
  /** Glosario derivado del inventario de temas, sin validación docente. */
  estado: 'NO_VALIDADO';
}

/**
 * Definiciones breves por tema, derivadas del inventario MAT-01..MAT-54.
 * Contenido NO_VALIDADO: pendiente de revisión docente, igual que el banco.
 * Formato de cada entrada: «Término: definición».
 */
const DEFINICIONES: Record<string, string[]> = {
  'MAT-01': [
    'Valor posicional: valor que tiene una cifra según el lugar que ocupa en el número.',
    'Sistema decimal: forma de escribir números con diez cifras, agrupando de diez en diez.',
  ],
  'MAT-02': [
    'Redondeo: sustituir un número por otro cercano con menos cifras, siguiendo una regla.',
    'Estimación: cálculo aproximado que sirve para anticipar o comprobar un resultado.',
  ],
  'MAT-03': [
    'Número romano: número escrito con letras I, V, X, L, C, D y M según reglas fijas.',
    'Sistema aditivo-sustractivo: una letra menor delante de otra mayor se resta; detrás, se suma.',
  ],
  'MAT-04': [
    'Número entero: número sin decimales que puede ser positivo, negativo o cero.',
    'Variación: cambio entre dos valores; puede ser un aumento o una disminución.',
  ],
  'MAT-05': [
    'Sumando: cada uno de los números que se suman.',
    'Diferencia: resultado de restar un número de otro.',
  ],
  'MAT-06': [
    'Factor: cada uno de los números que se multiplican.',
    'Producto: resultado de una multiplicación.',
  ],
  'MAT-07': [
    'Cociente: resultado de una división.',
    'Resto: lo que sobra en una división cuando no es exacta.',
  ],
  'MAT-08': [
    'Cálculo mental: operar sin escribir todos los pasos, usando estrategias conocidas.',
    'Orden de magnitud: tamaño aproximado de un resultado, útil para detectar errores.',
  ],
  'MAT-09': [
    'Múltiplo: número que se obtiene multiplicando otro por un número natural.',
    'Divisor: número que divide a otro de forma exacta, con resto cero.',
  ],
  'MAT-10': [
    'Número primo: número mayor que 1 cuyos únicos divisores son 1 y él mismo.',
    'm.c.m. y m.c.d.: mínimo común múltiplo y máximo común divisor de varios números.',
  ],
  'MAT-11': [
    'Jerarquía de operaciones: orden en que se resuelven paréntesis, multiplicaciones, divisiones, sumas y restas.',
    'Paréntesis: signos que indican qué parte de una expresión se calcula primero.',
  ],
  'MAT-12': [
    'Fracción: parte de un todo dividido en partes iguales, escrita con numerador y denominador.',
    'Numerador y denominador: el numerador cuenta las partes tomadas; el denominador, las partes iguales del todo.',
  ],
  'MAT-13': [
    'Fracciones equivalentes: fracciones distintas que representan la misma cantidad.',
    'Simplificar: dividir numerador y denominador entre un divisor común hasta que no se pueda más.',
  ],
  'MAT-14': [
    'Fracción propia e impropia: propia si el numerador es menor que el denominador; impropia si es mayor o igual.',
    'Denominador común: mismo denominador usado para comparar o operar fracciones.',
  ],
  'MAT-15': [
    'Suma de fracciones: con el mismo denominador se suman los numeradores; si no, se busca denominador común.',
    'Número mixto: cantidad escrita con una parte entera y una fracción propia.',
  ],
  'MAT-16': [
    'Producto de fracciones: se multiplican numeradores entre sí y denominadores entre sí.',
    'Fracción inversa: fracción que resulta de intercambiar numerador y denominador.',
  ],
  'MAT-17': [
    'Décima, centésima y milésima: partes de la unidad al dividirla entre 10, 100 y 1.000.',
    'Número decimal: número con parte entera y parte decimal separadas por una coma.',
  ],
  'MAT-18': [
    'Equivalencia fracción-decimal: una fracción y un decimal que representan la misma cantidad.',
    'Decimal exacto y periódico: exacto si termina; periódico si una o varias cifras se repiten sin fin.',
  ],
  'MAT-19': [
    'Razón: comparación entre dos cantidades mediante una división.',
    'Proporcionalidad directa: relación en la que al multiplicar una magnitud, la otra se multiplica igual.',
  ],
  'MAT-20': [
    'Porcentaje: cantidad de cada cien, escrita con el símbolo %.',
    'Tanto por uno: porcentaje expresado como fracción de denominador 1 o como decimal.',
  ],
  'MAT-21': [
    'Descuento: rebaja aplicada a un precio, normalmente como porcentaje.',
    'Porcentajes encadenados: aplicar un porcentaje sobre el resultado de otro anterior.',
  ],
  'MAT-22': [
    'Escala: relación entre la medida en un plano o mapa y la medida real.',
    'Magnitud: propiedad que se puede medir, como longitud, masa o tiempo.',
  ],
  'MAT-23': [
    'Presupuesto: plan que compara ingresos y gastos previstos.',
    'Precio por unidad: coste de una sola unidad, útil para comparar ofertas.',
  ],
  'MAT-24': [
    'Unidad de medida: cantidad de referencia con la que se mide una magnitud.',
    'Instrumento de medida: herramienta usada para medir, como regla, balanza o jarra graduada.',
  ],
  'MAT-25': [
    'Sistema métrico decimal: unidades de longitud, masa y capacidad relacionadas de diez en diez.',
    'Litro y kilogramo: unidades principales de capacidad y masa.',
  ],
  'MAT-26': [
    'Precisión: cercanía de una medida al valor real o finura del instrumento.',
    'Error de medida: diferencia entre el valor medido y el valor real o estimado.',
  ],
  'MAT-27': [
    'Sistema sexagesimal: sistema en el que cada unidad vale 60 de la anterior, como horas y minutos.',
    'Duración: tiempo que pasa entre un instante inicial y uno final.',
  ],
  'MAT-28': [
    'Grado sexagesimal: unidad de medida de ángulos; un giro completo tiene 360°.',
    'Ángulo agudo, recto y obtuso: menor que 90°, igual a 90° y mayor que 90° y menor que 180°.',
  ],
  'MAT-29': [
    'Perímetro: longitud total del borde de una figura plana.',
    'Área: medida de la superficie que ocupa una figura, en unidades cuadradas.',
  ],
  'MAT-30': [
    'Superficie: extensión de una figura plana, medida en m², cm² y unidades similares.',
    'Magnitud compuesta: magnitud formada por otras, como la velocidad o el precio por kilo.',
  ],
  'MAT-31': [
    'Polígono: figura plana cerrada formada por segmentos rectos.',
    'Cuadrilátero: polígono de cuatro lados, como cuadrado, rectángulo o rombo.',
  ],
  'MAT-32': [
    'Circunferencia y círculo: la circunferencia es el borde; el círculo incluye el interior.',
    'Radio y diámetro: el radio va del centro al borde; el diámetro cruza el centro y vale dos radios.',
  ],
  'MAT-33': [
    'Cuerpo geométrico: figura con volumen, como prisma, pirámide, cilindro o esfera.',
    'Desarrollo plano: dibujo plano que al doblarse forma un cuerpo geométrico.',
  ],
  'MAT-34': [
    'Rectas paralelas y secantes: paralelas si nunca se cortan; secantes si se cortan en un punto.',
    'Mediatriz y bisectriz: la mediatriz parte un segmento en dos mitades; la bisectriz parte un ángulo en dos iguales.',
  ],
  'MAT-35': [
    'Coordenadas: pareja de números que sitúa un punto en un plano o cuadrícula.',
    'Orientación: posición o dirección de algo respecto a referencias como norte o un plano.',
  ],
  'MAT-36': [
    'Simetría: correspondencia exacta entre dos mitades respecto a un eje.',
    'Traslación, giro y semejanza: mover sin deformar, rotar alrededor de un punto y conservar la forma cambiando el tamaño.',
  ],
  'MAT-37': [
    'Volumen: espacio que ocupa un cuerpo, medido en unidades cúbicas.',
    'Prisma y ortoedro: cuerpo con dos bases iguales; el ortoedro tiene todas sus caras rectangulares.',
  ],
  'MAT-38': [
    'Capacidad: cantidad de líquido que cabe en un recipiente, medida en litros.',
    'Equivalencia volumen-capacidad: 1 litro equivale a 1 decímetro cúbico.',
  ],
  'MAT-39': [
    'Maqueta: representación a escala reducida de un objeto o espacio real.',
    'Modelización espacial: usar figuras y medidas para representar una situación real y resolverla.',
  ],
  'MAT-40': [
    'Patrón: regularidad que se repite o sigue una regla en una secuencia.',
    'Término de una secuencia: cada uno de los elementos ordenados que la forman.',
  ],
  'MAT-41': [
    'Incógnita: valor desconocido que se busca en una igualdad o problema.',
    'Expresión algebraica: combinación de números, letras y operaciones.',
  ],
  'MAT-42': [
    'Ecuación: igualdad con una incógnita cuyo valor se quiere hallar.',
    'Solución de una ecuación: valor que hace cierta la igualdad al sustituir la incógnita.',
  ],
  'MAT-43': [
    'Gráfica: dibujo que muestra cómo se relacionan dos magnitudes o datos.',
    'Tabla de valores: lista ordenada de parejas de valores relacionados.',
  ],
  'MAT-44': [
    'Algoritmo: serie ordenada de pasos que resuelve un problema o tarea.',
    'Pensamiento computacional: descomponer un problema, buscar patrones y diseñar pasos claros para resolverlo.',
  ],
  'MAT-45': [
    'Población y muestra: la población es el conjunto completo; la muestra, una parte elegida para estudiarlo.',
    'Muestra representativa: muestra elegida sin sesgo para que se parezca a la población.',
  ],
  'MAT-46': [
    'Frecuencia: número de veces que aparece un dato o valor.',
    'Diagrama de barras y de sectores: gráficos que representan frecuencias con barras o con partes de un círculo.',
  ],
  'MAT-47': [
    'Media: suma de los datos dividida entre el número de datos.',
    'Mediana, moda y rango: valor central ordenado, dato más frecuente y diferencia entre máximo y mínimo.',
  ],
  'MAT-48': [
    'Variabilidad: cuánto se dispersan los datos alrededor de un valor típico.',
    'Interpretación crítica: revisar si una conclusión se sostiene con los datos y la muestra usados.',
  ],
  'MAT-49': [
    'Probabilidad: medida de lo posible que es un suceso, entre 0 y 1 o en porcentaje.',
    'Suceso seguro, posible e imposible: ocurre siempre, puede ocurrir o no puede ocurrir.',
  ],
  'MAT-50': [
    'Recuento sistemático: contar todas las posibilidades con un orden que no olvide ni repita ninguna.',
    'Diagrama de árbol: dibujo ramificado que muestra todas las combinaciones posibles.',
  ],
  'MAT-51': [
    'Plan de resolución: pasos pensados antes de calcular: datos, pregunta, operación y comprobación.',
    'Dato necesario y dato sobrante: información que hace falta para resolver e información que no se usa.',
  ],
  'MAT-52': [
    'Contraejemplo: caso que demuestra que una afirmación general es falsa.',
    'Argumentación: explicación con razones y ejemplos que justifica una conclusión.',
  ],
  'MAT-53': [
    'Supuesto: condición que se acepta como cierta para poder resolver un problema real.',
    'Proyecto matemático: trabajo que usa matemáticas para responder una pregunta de la vida real.',
  ],
  'MAT-54': [
    'Síntesis: reunión de ideas y procedimientos aprendidos para resolver situaciones nuevas.',
    'Transición a ESO: paso a la etapa siguiente reutilizando lo aprendido en Primaria.',
  ],
};

export const GLOSARIO: TerminoGlosario[] = ZONAS.flatMap((zona) =>
  zona.temas.flatMap((tema) =>
    (DEFINICIONES[tema.codigo] ?? []).map((entrada) => {
      const separador = entrada.indexOf(': ');
      return {
        termino: entrada.slice(0, separador),
        definicion: entrada.slice(separador + 2),
        codigoMat: tema.codigo,
        tituloTema: tema.titulo,
        zonaId: zona.id,
        nombreZona: zona.nombre,
        estado: 'NO_VALIDADO' as const,
      };
    }),
  ),
);

export function terminosDeTema(codigoMat: string): TerminoGlosario[] {
  return GLOSARIO.filter((t) => t.codigoMat === codigoMat);
}

function normalizar(texto: string): string {
  return texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export interface FiltroGlosario {
  consulta?: string;
  zonaId?: IdZona | 'todas';
  codigoMat?: string | 'todos';
}

/** Busca sin distinguir mayúsculas ni acentos en término, definición, tema y zona. */
export function buscarGlosario(filtro: FiltroGlosario = {}): TerminoGlosario[] {
  const consulta = normalizar(filtro.consulta ?? '');
  return GLOSARIO.filter((t) => {
    if (filtro.zonaId && filtro.zonaId !== 'todas' && t.zonaId !== filtro.zonaId) return false;
    if (filtro.codigoMat && filtro.codigoMat !== 'todos' && t.codigoMat !== filtro.codigoMat) return false;
    if (!consulta) return true;
    const texto = normalizar(`${t.termino} ${t.definicion} ${t.codigoMat} ${t.tituloTema} ${t.nombreZona}`);
    return consulta.split(/\s+/).every((palabra) => texto.includes(palabra));
  });
}
