import {
  crearPerfilSintetico,
  type AvatarPerfil,
  type BaseAvatar,
  type PerfilAlumno,
  type Resultado,
} from './modelo';

export const MAX_PERFILES = 5;

export const PEINADOS: Record<BaseAvatar, Array<{ id: string; nombre: string }>> = {
  heroe: [
    { id: 'corto', nombre: 'Corto despeinado' },
    { id: 'rizado', nombre: 'Rizado' },
    { id: 'flequillo', nombre: 'Flequillo con mechones azules' },
    { id: 'cresta', nombre: 'Cresta' },
  ],
  heroina: [
    { id: 'corto', nombre: 'Corto con mechones turquesa' },
    { id: 'trenza', nombre: 'Trenza lateral' },
    { id: 'melena', nombre: 'Melena ondulada' },
    { id: 'coleta', nombre: 'Coleta alta con mechones azules' },
  ],
};

export const TRAJES: Record<BaseAvatar, Array<{ id: string; nombre: string }>> = {
  heroe: [
    { id: 'naranja', nombre: 'Naranja' },
    { id: 'verde', nombre: 'Verde' },
    { id: 'rojo', nombre: 'Rojo' },
    { id: 'azul', nombre: 'Azul y dorado' },
  ],
  heroina: [
    { id: 'rosa', nombre: 'Rosa' },
    { id: 'verde', nombre: 'Verde' },
    { id: 'rojo', nombre: 'Rojo' },
    { id: 'azul', nombre: 'Azul y dorado' },
  ],
};

export function totalCombinacionesAvatar(): number {
  return 2 * 4 * 4 * 4;
}

export function normalizarAlias(alias: string): string {
  return alias
    .trim()
    .replace(/\s+/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');
}

export function validarAlias(
  alias: string,
  perfiles: PerfilAlumno[],
  excluirId?: string,
): Resultado<string> {
  const limpio = alias.trim().replace(/\s+/g, ' ');
  if (limpio.length < 2 || limpio.length > 16) {
    return { ok: false, codigo: 'DATOS_INVALIDOS', mensaje: 'El alias debe tener entre 2 y 16 caracteres.' };
  }
  if (!/^[\p{L}\p{N}][\p{L}\p{N} '-]*$/u.test(limpio)) {
    return {
      ok: false,
      codigo: 'DATOS_INVALIDOS',
      mensaje: 'Usa solo letras, números, espacios, guiones o apóstrofos. No pongas datos reales.',
    };
  }
  const normalizado = normalizarAlias(limpio);
  if (perfiles.some((p) => p.id !== excluirId && normalizarAlias(p.alias) === normalizado)) {
    return { ok: false, codigo: 'PERFIL_DUPLICADO', mensaje: 'Ese alias ya existe en este dispositivo.' };
  }
  return { ok: true, valor: limpio };
}

export function validarAvatar(avatar: AvatarPerfil): boolean {
  return (
    PEINADOS[avatar.base].some((p) => p.id === avatar.peinado) &&
    TRAJES[avatar.base].some((t) => t.id === avatar.traje) &&
    [1, 2, 3, 4].includes(avatar.tonoPiel)
  );
}

export function crearPerfil(alias: string, avatar: AvatarPerfil, ahora = new Date()): PerfilAlumno {
  const perfil = crearPerfilSintetico(ahora);
  perfil.id = crypto.randomUUID();
  perfil.alias = alias;
  perfil.avatar = structuredClone(avatar);
  perfil.historial = [
    { id: crypto.randomUUID(), tipo: 'perfil-creado', fecha: ahora.toISOString(), detalle: 'Perfil creado en S1' },
  ];
  return perfil;
}

export function reiniciarProgreso(perfil: PerfilAlumno, ahora = new Date()): PerfilAlumno {
  const nuevo = crearPerfilSintetico(ahora);
  nuevo.id = perfil.id;
  nuevo.alias = perfil.alias;
  nuevo.avatar = structuredClone(perfil.avatar);
  nuevo.creadoEn = perfil.creadoEn;
  nuevo.preferencias = structuredClone(perfil.preferencias);
  nuevo.historial = [
    { id: crypto.randomUUID(), tipo: 'progreso-reiniciado', fecha: ahora.toISOString(), detalle: 'Reinicio autorizado por adulto' },
  ];
  return nuevo;
}
