import type { IdZona, PerfilAlumno, Resultado } from './modelo';

export interface TemaZona { codigo: string; titulo: string; }
export interface Zona {
  id: IdZona;
  nombre: string;
  desde: string;
  hasta: string;
  /** Coste P0 solvente: completar temas da más estrellas de las que cuesta avanzar, sin farmear. */
  costeEstrellas: number;
  icono: string;
  claseColor: string;
  temas: TemaZona[];
}

/** Contenido bruto NO_VALIDADO; títulos migrados del inventario MAT. */
export const ZONAS: Zona[] = [
  {
    "id": "zona-1",
    "nombre": "Centro de Poder Numérico",
    "desde": "MAT-01",
    "hasta": "MAT-11",
    "costeEstrellas": 0,
    "icono": "⚡",
    "claseColor": "zona-color-1",
    "temas": [
      {
        "codigo": "MAT-01",
        "titulo": "Sistema decimal y valor posicional"
      },
      {
        "codigo": "MAT-02",
        "titulo": "Redondeo, aproximación y estimación"
      },
      {
        "codigo": "MAT-03",
        "titulo": "Números romanos"
      },
      {
        "codigo": "MAT-04",
        "titulo": "Enteros y variaciones"
      },
      {
        "codigo": "MAT-05",
        "titulo": "Suma y resta de naturales y decimales"
      },
      {
        "codigo": "MAT-06",
        "titulo": "Multiplicación y propiedades"
      },
      {
        "codigo": "MAT-07",
        "titulo": "División, cociente y resto"
      },
      {
        "codigo": "MAT-08",
        "titulo": "Cálculo mental y estimación"
      },
      {
        "codigo": "MAT-09",
        "titulo": "Múltiplos y divisores"
      },
      {
        "codigo": "MAT-10",
        "titulo": "Primos, m.c.m. y m.c.d."
      },
      {
        "codigo": "MAT-11",
        "titulo": "Jerarquía de operaciones"
      }
    ]
  },
  {
    "id": "zona-2",
    "nombre": "Laboratorio de Fracciones",
    "desde": "MAT-12",
    "hasta": "MAT-18",
    "costeEstrellas": 2,
    "icono": "🧪",
    "claseColor": "zona-color-2",
    "temas": [
      {
        "codigo": "MAT-12",
        "titulo": "Fracciones: significado y representación"
      },
      {
        "codigo": "MAT-13",
        "titulo": "Fracciones equivalentes y simplificación"
      },
      {
        "codigo": "MAT-14",
        "titulo": "Comparación y orden de fracciones"
      },
      {
        "codigo": "MAT-15",
        "titulo": "Suma y resta de fracciones"
      },
      {
        "codigo": "MAT-16",
        "titulo": "Multiplicación y división de fracciones (progresión guiada)"
      },
      {
        "codigo": "MAT-17",
        "titulo": "Decimales hasta milésimas y operaciones"
      },
      {
        "codigo": "MAT-18",
        "titulo": "Equivalencias entre fracción y decimal"
      }
    ]
  },
  {
    "id": "zona-3",
    "nombre": "Centro de Recursos",
    "desde": "MAT-19",
    "hasta": "MAT-23",
    "costeEstrellas": 3,
    "icono": "🧭",
    "claseColor": "zona-color-3",
    "temas": [
      {
        "codigo": "MAT-19",
        "titulo": "Razones y proporcionalidad directa"
      },
      {
        "codigo": "MAT-20",
        "titulo": "Porcentajes y equivalencias"
      },
      {
        "codigo": "MAT-21",
        "titulo": "Aumentos, descuentos y porcentajes encadenados"
      },
      {
        "codigo": "MAT-22",
        "titulo": "Escalas, planos y relaciones entre magnitudes"
      },
      {
        "codigo": "MAT-23",
        "titulo": "Educación financiera y consumo responsable"
      }
    ]
  },
  {
    "id": "zona-4",
    "nombre": "Estación de Medidas",
    "desde": "MAT-24",
    "hasta": "MAT-30",
    "costeEstrellas": 4,
    "icono": "📏",
    "claseColor": "zona-color-4",
    "temas": [
      {
        "codigo": "MAT-24",
        "titulo": "Magnitudes, unidades e instrumentos"
      },
      {
        "codigo": "MAT-25",
        "titulo": "Sistema métrico: longitud, masa y capacidad"
      },
      {
        "codigo": "MAT-26",
        "titulo": "Estimación, precisión y error de medida"
      },
      {
        "codigo": "MAT-27",
        "titulo": "Tiempo y sistema sexagesimal"
      },
      {
        "codigo": "MAT-28",
        "titulo": "Ángulos y medida sexagesimal"
      },
      {
        "codigo": "MAT-29",
        "titulo": "Perímetros y áreas de figuras planas"
      },
      {
        "codigo": "MAT-30",
        "titulo": "Superficie, equivalencias y magnitudes compuestas"
      }
    ]
  },
  {
    "id": "zona-5",
    "nombre": "Laboratorio Geométrico",
    "desde": "MAT-31",
    "hasta": "MAT-39",
    "costeEstrellas": 5,
    "icono": "📐",
    "claseColor": "zona-color-5",
    "temas": [
      {
        "codigo": "MAT-31",
        "titulo": "Figuras planas y clasificación geométrica"
      },
      {
        "codigo": "MAT-32",
        "titulo": "Circunferencia, círculo y elementos"
      },
      {
        "codigo": "MAT-33",
        "titulo": "Cuerpos geométricos y desarrollos planos"
      },
      {
        "codigo": "MAT-34",
        "titulo": "Rectas, ángulos y construcciones geométricas"
      },
      {
        "codigo": "MAT-35",
        "titulo": "Orientación, coordenadas y planos"
      },
      {
        "codigo": "MAT-36",
        "titulo": "Simetrías, traslaciones, giros y semejanza"
      },
      {
        "codigo": "MAT-37",
        "titulo": "Volumen de prismas y ortoedros"
      },
      {
        "codigo": "MAT-38",
        "titulo": "Relación entre volumen y capacidad"
      },
      {
        "codigo": "MAT-39",
        "titulo": "Escalas tridimensionales y modelización espacial"
      }
    ]
  },
  {
    "id": "zona-6",
    "nombre": "Cámara del Desafío Supremo",
    "desde": "MAT-40",
    "hasta": "MAT-54",
    "costeEstrellas": 6,
    "icono": "🏆",
    "claseColor": "zona-color-6",
    "temas": [
      {
        "codigo": "MAT-40",
        "titulo": "Patrones y regularidades"
      },
      {
        "codigo": "MAT-41",
        "titulo": "Igualdades, incógnitas y expresiones"
      },
      {
        "codigo": "MAT-42",
        "titulo": "Ecuaciones sencillas y problemas"
      },
      {
        "codigo": "MAT-43",
        "titulo": "Tablas, gráficas y relaciones"
      },
      {
        "codigo": "MAT-44",
        "titulo": "Algoritmos y pensamiento computacional"
      },
      {
        "codigo": "MAT-45",
        "titulo": "Recogida de datos, población y muestra"
      },
      {
        "codigo": "MAT-46",
        "titulo": "Tablas de frecuencias y gráficos"
      },
      {
        "codigo": "MAT-47",
        "titulo": "Media, mediana, moda y rango"
      },
      {
        "codigo": "MAT-48",
        "titulo": "Interpretación crítica y variabilidad"
      },
      {
        "codigo": "MAT-49",
        "titulo": "Probabilidad de sucesos"
      },
      {
        "codigo": "MAT-50",
        "titulo": "Recuento sistemático, experimentos y decisiones"
      },
      {
        "codigo": "MAT-51",
        "titulo": "Comprender, representar y planificar problemas"
      },
      {
        "codigo": "MAT-52",
        "titulo": "Estrategias, razonamiento y argumentación"
      },
      {
        "codigo": "MAT-53",
        "titulo": "Modelización y proyectos matemáticos"
      },
      {
        "codigo": "MAT-54",
        "titulo": "Síntesis competencial y transición a ESO"
      }
    ]
  }
];

export function zonaPorId(id: IdZona): Zona {
  return ZONAS.find((z) => z.id === id) ?? ZONAS[0]!;
}

export function zonaAbierta(perfil: PerfilAlumno, id: IdZona): boolean {
  return id === 'zona-1' || perfil.zonasAbiertas.includes(id);
}

export interface ProgresoZona { completados: number; total: number; porcentaje: number; }
export function progresoZona(perfil: PerfilAlumno, zona: Zona): ProgresoZona {
  const completados = zona.temas.filter((t) => perfil.progresoTemas[t.codigo]?.estado === 'completado').length;
  const total = zona.temas.length;
  return { completados, total, porcentaje: total === 0 ? 0 : Math.round((completados / total) * 100) };
}

export type EstadoTema = 'completado' | 'disponible' | 'bloqueado';
export function estadoTema(perfil: PerfilAlumno, zona: Zona, indice: number): EstadoTema {
  const tema = zona.temas[indice];
  if (!tema) return 'bloqueado';
  if (perfil.progresoTemas[tema.codigo]?.estado === 'completado') return 'completado';
  if (!zonaAbierta(perfil, zona.id)) return 'bloqueado';
  const anterioresCompletos = zona.temas.slice(0, indice).every((t) => perfil.progresoTemas[t.codigo]?.estado === 'completado');
  return anterioresCompletos ? 'disponible' : 'bloqueado';
}

export function siguienteTema(perfil: PerfilAlumno, zona: Zona): TemaZona | null {
  const indice = zona.temas.findIndex((_, i) => estadoTema(perfil, zona, i) === 'disponible');
  return indice >= 0 ? zona.temas[indice]! : null;
}

/**
 * Abre una zona gastando estrellas. Idempotente: si ya estaba abierta,
 * devuelve el perfil sin gastar de nuevo.
 */
export function abrirZona(perfil: PerfilAlumno, id: IdZona, ahora = new Date()): Resultado<PerfilAlumno> {
  const zona = zonaPorId(id);
  if (zonaAbierta(perfil, id)) return { ok: true, valor: perfil };
  if (perfil.economia.estrellasSaldo < zona.costeEstrellas) {
    const faltan = zona.costeEstrellas - perfil.economia.estrellasSaldo;
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: `Te faltan ${faltan} estrella${faltan === 1 ? '' : 's'} para abrir ${zona.nombre}.` };
  }
  const operacion = `abrir-${id}`;
  const copia = structuredClone(perfil);
  if (!copia.economia.operacionesAplicadas.includes(operacion)) {
    copia.economia.estrellasSaldo -= zona.costeEstrellas;
    copia.economia.operacionesAplicadas.push(operacion);
  }
  copia.zonasAbiertas = [...new Set<IdZona>([...copia.zonasAbiertas, id])];
  copia.actualizadoEn = ahora.toISOString();
  copia.historial.push({ id: crypto.randomUUID(), tipo: 'zona-abierta', fecha: ahora.toISOString(), detalle: `${zona.nombre} abierta por ${zona.costeEstrellas} estrellas` });
  return { ok: true, valor: copia };
}
