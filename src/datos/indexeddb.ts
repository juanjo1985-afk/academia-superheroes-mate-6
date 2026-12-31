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
  lecturaVoz: boolean;
  modoSimple: boolean;
}
export const AJUSTES_DEFECTO: AjustesGlobales = {
  movimientoReducido: false,
  contrasteAlto: false,
  textoGrande: false,
  sonido: false,
  lecturaVoz: true,
  modoSimple: false,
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

/**
 * S9: importación atómica. Lee, comprueba máximo/alias/sustitución y escribe
 * en la misma transacción IndexedDB; cualquier error aborta y no queda
 * escritura parcial (rollback transaccional).
 */
export async function importarPerfilTransaccional(
  perfil: PerfilAlumno,
  sustituirId: string | null,
  maxPerfiles: number,
  normalizar: (alias: string) => string,
): Promise<Resultado<PerfilAlumno>> {
  let bd: IDBDatabase | undefined;
  try {
    bd = await abrirBd();
    return await new Promise<Resultado<PerfilAlumno>>((resolve) => {
      const tx = bd!.transaction([PERFILES], 'readwrite');
      const almacen = tx.objectStore(PERFILES);
      let fallo = '';
      const lectura = almacen.getAll() as IDBRequest<unknown[]>;
      lectura.onsuccess = () => {
        const existentes = lectura.result
          .map(migrarPerfil)
          .filter((p): p is PerfilAlumno => p !== null);
        const conflicto = existentes.find(
          (p) => p.id !== sustituirId && normalizar(p.alias) === normalizar(perfil.alias),
        );
        if (sustituirId && !existentes.some((p) => p.id === sustituirId)) {
          fallo = 'El perfil que se iba a sustituir ya no existe. No se ha importado nada.';
        } else if (conflicto) {
          fallo = 'Ese alias ya existe en este dispositivo. No se ha importado nada.';
        } else if (!sustituirId && existentes.length >= maxPerfiles) {
          fallo = `Ya hay ${maxPerfiles} perfiles, el máximo. No se ha importado nada.`;
        } else if (existentes.some((p) => p.id === perfil.id && p.id !== sustituirId)) {
          fallo = 'El identificador del perfil ya existe. No se ha importado nada.';
        }
        if (fallo) {
          tx.abort();
          return;
        }
        if (sustituirId && sustituirId !== perfil.id) almacen.delete(sustituirId);
        almacen.put(perfil);
      };
      lectura.onerror = () => {
        fallo = 'No se pudieron leer los perfiles. No se ha importado nada.';
        tx.abort();
      };
      tx.oncomplete = () => resolve({ ok: true, valor: perfil });
      tx.onabort = () => resolve({
        ok: false,
        codigo: fallo ? 'PERFIL_DUPLICADO' : 'ALMACEN_NO_DISPONIBLE',
        mensaje: fallo || 'La importación se ha cancelado sin guardar cambios.',
      });
      tx.onerror = () => resolve({
        ok: false,
        codigo: 'ALMACEN_NO_DISPONIBLE',
        mensaje: 'No se pudo completar la importación; no se ha guardado ningún cambio.',
      });
    });
  } catch {
    return { ok: false, codigo: 'ALMACEN_NO_DISPONIBLE', mensaje: 'No se pudo completar la importación; no se ha guardado ningún cambio.' };
  } finally {
    bd?.close();
  }
}
