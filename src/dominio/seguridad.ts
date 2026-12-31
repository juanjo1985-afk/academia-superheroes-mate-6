export const ITERACIONES_PBKDF2 = 210_000;
export const MAX_INTENTOS_PIN = 5;
export const BLOQUEO_MS = 5 * 60_000;
export const SESION_ADULTO_MS = 10 * 60_000;

export interface Verificador {
  algoritmo: 'PBKDF2-SHA256';
  iteraciones: number;
  sal: string;
  hash: string;
}

export interface ConfigAdulto {
  pin: Verificador;
  recuperacion: Verificador;
  intentosFallidos: number;
  bloqueadoHasta: string | null;
  creadoEn: string;
  actualizadoEn: string;
}

function aBase64(bytes: Uint8Array): string {
  let texto = '';
  bytes.forEach((b) => (texto += String.fromCharCode(b)));
  return btoa(texto);
}
function deBase64(texto: string): Uint8Array<ArrayBuffer> {
  return new Uint8Array([...atob(texto)].map((c) => c.charCodeAt(0)));
}

export async function crearVerificador(secreto: string): Promise<Verificador> {
  const sal: Uint8Array<ArrayBuffer> = crypto.getRandomValues(new Uint8Array(16));
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: ITERACIONES_PBKDF2 },
    clave,
    256,
  );
  return {
    algoritmo: 'PBKDF2-SHA256',
    iteraciones: ITERACIONES_PBKDF2,
    sal: aBase64(sal),
    hash: aBase64(new Uint8Array(bits)),
  };
}

export async function comprobarVerificador(secreto: string, verificador: Verificador): Promise<boolean> {
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: deBase64(verificador.sal), iterations: verificador.iteraciones },
    clave,
    256,
  );
  const calculado = new Uint8Array(bits);
  const esperado = deBase64(verificador.hash);
  if (calculado.length !== esperado.length) return false;
  let diferencia = 0;
  calculado.forEach((b, i) => (diferencia |= b ^ (esperado[i] ?? 0)));
  return diferencia === 0;
}

/** PIN de adulto nuevo: 6 a 8 dígitos (decisión de Juanjo, sprint Seguridad+P2/P3). */
export function pinAdultoValido(pin: string): boolean {
  return /^\d{6,8}$/.test(pin);
}
/** Verificación: acepta el PIN antiguo de 4 dígitos para migrar sin bloquear a nadie. */
export function pinVerificableAdulto(pin: string): boolean {
  return /^\d{4,8}$/.test(pin);
}
/** PIN opcional del alumno: sigue en 4 dígitos por fricción baja; residual documentado. */
export function pinAlumnoValido(pin: string): boolean {
  return /^\d{4}$/.test(pin);
}
/** Compatibilidad: crear PIN de adulto. */
export function pinValido(pin: string): boolean {
  return pinAdultoValido(pin);
}

const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function generarClaveRecuperacion(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(20));
  const caracteres = [...bytes].map((b) => ALFABETO[b % ALFABETO.length]).join('');
  return caracteres.match(/.{1,4}/g)?.join('-') ?? caracteres;
}
export function normalizarClave(clave: string): string {
  return clave.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function estadoBloqueo(config: ConfigAdulto, ahora = new Date()): { bloqueado: boolean; segundos: number } {
  if (!config.bloqueadoHasta) return { bloqueado: false, segundos: 0 };
  const restante = new Date(config.bloqueadoHasta).getTime() - ahora.getTime();
  return { bloqueado: restante > 0, segundos: Math.max(0, Math.ceil(restante / 1000)) };
}

export function registrarFallo(config: ConfigAdulto, ahora = new Date()): ConfigAdulto {
  const intentos = config.intentosFallidos + 1;
  return {
    ...config,
    intentosFallidos: intentos >= MAX_INTENTOS_PIN ? 0 : intentos,
    bloqueadoHasta: intentos >= MAX_INTENTOS_PIN ? new Date(ahora.getTime() + BLOQUEO_MS).toISOString() : config.bloqueadoHasta,
    actualizadoEn: ahora.toISOString(),
  };
}
export function registrarAcierto(config: ConfigAdulto, ahora = new Date()): ConfigAdulto {
  return { ...config, intentosFallidos: 0, bloqueadoHasta: null, actualizadoEn: ahora.toISOString() };
}
