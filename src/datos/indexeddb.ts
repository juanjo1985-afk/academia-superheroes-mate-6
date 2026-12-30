import { migrarPerfil, type PerfilAlumno, type Resultado } from '../dominio/modelo';
import type { ConfigAdulto } from '../dominio/seguridad';

export const NOMBRE_BD = 'academia-superheroes-mate-6';
export const VERSION_BD = 2;
const PERFILES = 'perfiles';
const META = 'meta';

export interface AjustesGlobales {
  movimientoReducido: boolean;
  contrasteAlto: boolean;
  textoGrande: boolean;
  sonido: boolean;
}
export const AJUSTES_DEFECTO: AjustesGlobales = {
  movimientoReducido: false,
  contrasteAlto: false,
  textoGrande: false,
  sonido: false,
};

function abrirBd(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const peticion = indexedDB.open(NOMBRE_BD, VERSION_BD);
    peticion.onupgradeneeded = () => {
      const bd = peticion.result;
      if (!bd.objectStoreNames.contains(PERFILES)) bd.createObjectStore(PERFILES, { keyPath: 'id' });
      if (!bd.objectStoreNames.contains(META)) bd.createObjectStore(META, { keyPath: 'clave' });
    };
    peticion.onsuccess = () => resolve(peticion.result);
    peticion.onerror = () => reject(peticion.error ?? new Error('No se pudo abrir IndexedDB.'));
  });
}
function esperar<T>(peticion: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    peticion.onsuccess = () => resolve(peticion.result);
    peticion.onerror = () => reject(peticion.error ?? new Error('Error de IndexedDB.'));
  });
}
async function transaccion<T>(
  almacenes: string[],
  modo: IDBTransactionMode,
  operacion: (tx: IDBTransaction) => Promise<T> | T,
): Promise<Resultado<T>> {
  let bd: IDBDatabase | undefined;
  try {
    bd = await abrirBd();
    const tx = bd.transaction(almacenes, modo);
    const valor = await operacion(tx);
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Transacción rechazada.'));
      tx.onabort = () => reject(tx.error ?? new Error('Transacción abortada.'));
    });
    return { ok: true, valor };
  } catch {
    return { ok: false, codigo: 'ALMACEN_NO_DISPONIBLE', mensaje: 'No se pudieron guardar los datos en este dispositivo.' };
  } finally {
    bd?.close();
  }
}

export async function listarPerfiles(): Promise<Resultado<PerfilAlumno[]>> {
  return transaccion([PERFILES], 'readonly', async (tx) => {
    const crudos = await esperar(tx.objectStore(PERFILES).getAll() as IDBRequest<unknown[]>);
    return crudos
      .map(migrarPerfil)
      .filter((p): p is PerfilAlumno => p !== null)
      .sort((a, b) => a.creadoEn.localeCompare(b.creadoEn));
  });
}
export async function guardarPerfil(perfil: PerfilAlumno): Promise<Resultado<PerfilAlumno>> {
  return transaccion([PERFILES], 'readwrite', (tx) => {
    tx.objectStore(PERFILES).put(perfil);
    return perfil;
  });
}
export async function leerPerfil(id: string): Promise<Resultado<PerfilAlumno | null>> {
  return transaccion([PERFILES], 'readonly', async (tx) => {
    const crudo = await esperar(tx.objectStore(PERFILES).get(id) as IDBRequest<unknown>);
    return crudo ? migrarPerfil(crudo) : null;
  });
}
export async function borrarPerfil(id: string): Promise<Resultado<true>> {
  return transaccion([PERFILES], 'readwrite', (tx) => {
    tx.objectStore(PERFILES).delete(id);
    return true as const;
  });
}
async function leerMeta<T>(clave: string): Promise<Resultado<T | null>> {
  return transaccion([META], 'readonly', async (tx) => {
    const fila = await esperar(tx.objectStore(META).get(clave) as IDBRequest<{ valor: T } | undefined>);
    return fila?.valor ?? null;
  });
}
async function guardarMeta<T>(clave: string, valor: T): Promise<Resultado<T>> {
  return transaccion([META], 'readwrite', (tx) => {
    tx.objectStore(META).put({ clave, valor, actualizadoEn: new Date().toISOString() });
    return valor;
  });
}
export const leerConfigAdulto = () => leerMeta<ConfigAdulto>('configAdultoS1');
export const guardarConfigAdulto = (config: ConfigAdulto) => guardarMeta('configAdultoS1', config);
export const leerAjustes = async (): Promise<AjustesGlobales> => {
  const resultado = await leerMeta<AjustesGlobales>('ajustesGlobalesS1');
  return resultado.ok && resultado.valor ? { ...AJUSTES_DEFECTO, ...resultado.valor } : { ...AJUSTES_DEFECTO };
};
export const guardarAjustes = (ajustes: AjustesGlobales) => guardarMeta('ajustesGlobalesS1', ajustes);
export async function guardarPrimerPerfilYConfig(
  perfil: PerfilAlumno,
  config: ConfigAdulto,
): Promise<Resultado<true>> {
  return transaccion([PERFILES, META], 'readwrite', (tx) => {
    tx.objectStore(PERFILES).put(perfil);
    tx.objectStore(META).put({ clave: 'configAdultoS1', valor: config, actualizadoEn: new Date().toISOString() });
    return true as const;
  });
}
