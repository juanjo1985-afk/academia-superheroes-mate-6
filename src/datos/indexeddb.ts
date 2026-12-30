import type { PerfilAlumno, Resultado } from '../dominio/modelo';

export const NOMBRE_BD = 'academia-superheroes-mate-6';
export const VERSION_BD = 1;
const ALMACEN_PERFILES = 'perfiles';
const ALMACEN_META = 'meta';

function abrirBd(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const peticion = indexedDB.open(NOMBRE_BD, VERSION_BD);
    peticion.onupgradeneeded = () => {
      const bd = peticion.result;
      if (!bd.objectStoreNames.contains(ALMACEN_PERFILES)) {
        bd.createObjectStore(ALMACEN_PERFILES, { keyPath: 'id' });
      }
      if (!bd.objectStoreNames.contains(ALMACEN_META)) {
        bd.createObjectStore(ALMACEN_META, { keyPath: 'clave' });
      }
      // Migraciones futuras: añadir pasos por oldVersion sin borrar perfiles.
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

export async function guardarPerfil(perfil: PerfilAlumno): Promise<Resultado<PerfilAlumno>> {
  try {
    const bd = await abrirBd();
    const tx = bd.transaction([ALMACEN_PERFILES, ALMACEN_META], 'readwrite');
    tx.objectStore(ALMACEN_PERFILES).put(perfil);
    tx.objectStore(ALMACEN_META).put({
      clave: 'ultimoPerfilSinteticoS0',
      valor: perfil.id,
      actualizadoEn: new Date().toISOString(),
    });
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Transacción rechazada.'));
      tx.onabort = () => reject(tx.error ?? new Error('Transacción abortada.'));
    });
    bd.close();
    return { ok: true, valor: perfil };
  } catch {
    return {
      ok: false,
      codigo: 'ALMACEN_NO_DISPONIBLE',
      mensaje: 'IndexedDB no está disponible en este navegador o contexto.',
    };
  }
}

export async function leerPerfil(id: string): Promise<Resultado<PerfilAlumno | null>> {
  try {
    const bd = await abrirBd();
    const tx = bd.transaction(ALMACEN_PERFILES, 'readonly');
    const perfil = await esperar(tx.objectStore(ALMACEN_PERFILES).get(id) as IDBRequest<PerfilAlumno | undefined>);
    bd.close();
    return { ok: true, valor: perfil ?? null };
  } catch {
    return {
      ok: false,
      codigo: 'ALMACEN_NO_DISPONIBLE',
      mensaje: 'IndexedDB no está disponible en este navegador o contexto.',
    };
  }
}
