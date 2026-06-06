// SVG do ícone da marca "gota": gota com gradiente (azul claro no topo →
// azul-marinho na base) e a onda branca da identidade visual. Definido como
// string para ser reaproveitado tanto no React quanto nos marcadores do Leaflet
// (que precisam de HTML cru).

let seq = 0

interface Opcoes {
  /** Cor sólida — quando definida, ignora o gradiente (ex.: marcador neutro). */
  cor?: string
  /** Contorno branco ao redor da gota (útil sobre o mapa). */
  contorno?: boolean
}

/** Caminho da gota no viewBox 0 0 64 80. */
const CAMINHO_GOTA = 'M32 4 C32 4 10 34 10 50 a22 22 0 0 0 44 0 C54 34 32 4 32 4 Z'

export function gotaSvg(largura: number, altura: number, opcoes: Opcoes = {}): string {
  seq += 1
  const idGrad = `gotaGrad${seq}`
  const idClip = `gotaClip${seq}`
  const preenchimento = opcoes.cor ? opcoes.cor : `url(#${idGrad})`
  const contorno = opcoes.contorno
    ? 'stroke="#ffffff" stroke-width="3"'
    : ''

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 64 80" role="img" aria-label="Logo Gota">
  <defs>
    <linearGradient id="${idGrad}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5cb6e6"/>
      <stop offset="55%" stop-color="#2b86c5"/>
      <stop offset="100%" stop-color="#0f4c81"/>
    </linearGradient>
    <clipPath id="${idClip}">
      <path d="${CAMINHO_GOTA}"/>
    </clipPath>
  </defs>
  <path d="${CAMINHO_GOTA}" fill="${preenchimento}" ${contorno}/>
  <g clip-path="url(#${idClip})">
    <path d="M4 54 C 18 45, 26 61, 34 53 S 50 45, 62 53 L 62 82 L 4 82 Z" fill="#0f4c81" fill-opacity="0.45"/>
    <path d="M4 52 C 18 43, 26 59, 34 51 S 50 43, 62 51" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  </g>
  <path d="M41 25 c 0 0 -6 8 -6 12 a6 6 0 0 0 12 0 c 0 -4 -6 -12 -6 -12 Z" fill="#ffffff" fill-opacity="0.85"/>
</svg>`.trim()
}
