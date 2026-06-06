// Ícones do mapa. O Leaflet não casa bem com componentes React, então geramos
// marcadores como divIcon com SVG inline — uma gota colorida pelo estado.

import L from 'leaflet'
import type { Estado } from '../../types'
import { VISUAL_ESTADO } from '../../lib/estadoVisual'
import { gotaSvg } from '../../lib/logoSvg'

function svgGota(cor: string): string {
  // Gota com contorno branco para destacar sobre qualquer tile do mapa.
  return `
    <svg width="30" height="40" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0 C12 0 2 12 2 19 a10 10 0 0 0 20 0 C22 12 12 0 12 0 Z"
            fill="${cor}" stroke="white" stroke-width="2"/>
      <circle cx="12" cy="19" r="4" fill="white" fill-opacity="0.9"/>
    </svg>`
}

const cache = new Map<Estado, L.DivIcon>()

export function iconePorEstado(estado: Estado): L.DivIcon {
  const existente = cache.get(estado)
  if (existente) return existente
  const icone = L.divIcon({
    className: 'gota-marcador',
    html: svgGota(VISUAL_ESTADO[estado].hex),
    iconSize: [30, 40],
    iconAnchor: [15, 38],
    popupAnchor: [0, -34],
  })
  cache.set(estado, icone)
  return icone
}

/** Ícone da marca (gota com gradiente + onda) para o seletor de localização. */
export const iconeSelecao = L.divIcon({
  className: 'gota-marcador',
  html: gotaSvg(34, 42, { contorno: true }),
  iconSize: [34, 42],
  iconAnchor: [17, 40],
})
