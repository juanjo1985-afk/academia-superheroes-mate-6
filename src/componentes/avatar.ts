import { IMAGENES, type ClaveImagen } from '../activos/imagenes';
import type { AvatarPerfil } from '../dominio/modelo';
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
export function descripcionAvatar(avatar: AvatarPerfil): string {
  const base = avatar.base === 'heroe' ? 'Héroe' : 'Heroína';
  const pelo = PEINADOS[avatar.base].find((p) => p.id === avatar.peinado)?.nombre ?? avatar.peinado;
  const traje = TRAJES[avatar.base].find((t) => t.id === avatar.traje)?.nombre ?? avatar.traje;
  return `${base}, peinado ${pelo.toLocaleLowerCase('es')}, tono de piel ${avatar.tonoPiel}, traje ${traje.toLocaleLowerCase('es')}`;
}
export function avatarHtml(avatar: AvatarPerfil, alias: string, clase = ''): string {
  const capas = capasAvatar(avatar)
    .map((src) => `<img src="${src}" alt="" aria-hidden="true" draggable="false" />`)
    .join('');
  return `<span class="avatar ${clase}" role="img" aria-label="Avatar de ${alias}: ${descripcionAvatar(avatar)}">${capas}</span>`;
}
