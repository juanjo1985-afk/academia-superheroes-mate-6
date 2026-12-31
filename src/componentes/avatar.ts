import { IMAGENES, type ClaveImagen } from '../activos/imagenes';
import type { AvatarPerfil, TonoPiel } from '../dominio/modelo';
import { PEINADOS, TRAJES } from '../dominio/perfiles';

function clave(texto: string): ClaveImagen {
  return texto as ClaveImagen;
}
export function capasAvatar(avatar: AvatarPerfil): string[] {
  return [
    IMAGENES[clave(`base-${avatar.base}-tono-${avatar.tonoPiel}`)],
    IMAGENES[clave(`traje-${avatar.base}-${avatar.traje}`)],
    IMAGENES[clave(`pelo-${avatar.base}-${avatar.peinado}`)],
  ];
}
export const TONOS_PIEL: Array<{ valor: TonoPiel; etiqueta: string; muestra: string }> = [
  { valor: 1, etiqueta: 'Claro', muestra: '#f6d7b8' },
  { valor: 2, etiqueta: 'Medio claro', muestra: '#e8b98d' },
  { valor: 3, etiqueta: 'Medio', muestra: '#b97a4e' },
  { valor: 4, etiqueta: 'Oscuro', muestra: '#6f4226' },
];
export function descripcionAvatar(avatar: AvatarPerfil): string {
  const base = avatar.base === 'heroe' ? 'Héroe' : 'Heroína';
  const pelo = PEINADOS[avatar.base].find((p) => p.id === avatar.peinado)?.nombre ?? avatar.peinado;
  const traje = TRAJES[avatar.base].find((t) => t.id === avatar.traje)?.nombre ?? avatar.traje;
  return `${base}, peinado ${pelo.toLocaleLowerCase('es')}, tono de piel ${(TONOS_PIEL.find((t) => t.valor === avatar.tonoPiel)?.etiqueta ?? '').toLocaleLowerCase('es')}, traje ${traje.toLocaleLowerCase('es')}`;
}
export function avatarHtml(avatar: AvatarPerfil, alias: string, clase = ''): string {
  const capas = capasAvatar(avatar)
    .map((src) => `<img src="${src}" alt="" aria-hidden="true" draggable="false" />`)
    .join('');
  return `<span class="avatar ${clase}" role="img" aria-label="Avatar de ${alias}: ${descripcionAvatar(avatar)}">${capas}</span>`;
}
