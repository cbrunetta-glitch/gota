// Gera os ícones PNG do app (PWA / tela inicial) a partir da gota da marca.
// Rode com: node scripts/gerar-icones.mjs

import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')

// Ícone quadrado: fundo suave + gota centralizada (com zona de segurança para
// ícones "maskable").
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eaf4fb"/>
      <stop offset="100%" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5cb6e6"/>
      <stop offset="55%" stop-color="#2b86c5"/>
      <stop offset="100%" stop-color="#0f4c81"/>
    </linearGradient>
    <clipPath id="c">
      <path d="M32 4 C32 4 10 34 10 50 a22 22 0 0 0 44 0 C54 34 32 4 32 4 Z"/>
    </clipPath>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <g transform="translate(136,106) scale(3.75)">
    <path d="M32 4 C32 4 10 34 10 50 a22 22 0 0 0 44 0 C54 34 32 4 32 4 Z" fill="url(#g)"/>
    <g clip-path="url(#c)">
      <path d="M4 54 C 18 45, 26 61, 34 53 S 50 45, 62 53 L 62 82 L 4 82 Z" fill="#0f4c81" fill-opacity="0.45"/>
      <path d="M4 52 C 18 43, 26 59, 34 51 S 50 43, 62 51" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path d="M41 25 c 0 0 -6 8 -6 12 a6 6 0 0 0 12 0 c 0 -4 -6 -12 -6 -12 Z" fill="#ffffff" fill-opacity="0.85"/>
  </g>
</svg>`

const base = Buffer.from(svg)
const alvos = [
  ['icon-512.png', 512],
  ['icon-192.png', 192],
  ['apple-touch-icon.png', 180],
]

for (const [nome, tamanho] of alvos) {
  await sharp(base).resize(tamanho, tamanho).png().toFile(join(publicDir, nome))
  console.log('gerado:', nome)
}
