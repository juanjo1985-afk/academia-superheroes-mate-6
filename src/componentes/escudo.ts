export function escudoSvg(): string {
  return `
    <svg class="escudo" viewBox="0 0 120 120" role="img" aria-labelledby="escudo-titulo escudo-desc">
      <title id="escudo-titulo">Escudo de la Academia</title>
      <desc id="escudo-desc">Hexágono azul con una A dorada y un rayo de energía.</desc>
      <polygon points="60,6 104,31 104,82 60,114 16,82 16,31" fill="#123a7a" stroke="#f5b921" stroke-width="6" />
      <path d="M38 84 L60 34 L82 84 M47 66 H73" fill="none" stroke="#ffd65c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M66 18 L50 48 H63 L54 76 L82 42 H68 Z" fill="#38d6ff" opacity="0.9" />
    </svg>`;
}
