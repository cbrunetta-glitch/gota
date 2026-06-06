// Utilidades de geolocalização e distância para o mapa e os alertas por raio.

import type { Coordenada } from '../types'

const RAIO_TERRA_M = 6_371_000

function emRadianos(graus: number): number {
  return (graus * Math.PI) / 180
}

/** Distância em metros entre duas coordenadas (fórmula de Haversine). */
export function distanciaMetros(a: Coordenada, b: Coordenada): number {
  const dLat = emRadianos(b.lat - a.lat)
  const dLng = emRadianos(b.lng - a.lng)
  const lat1 = emRadianos(a.lat)
  const lat2 = emRadianos(b.lat)

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2

  return 2 * RAIO_TERRA_M * Math.asin(Math.sqrt(h))
}

/** Verdadeiro se `ponto` está dentro de `raioMetros` a partir de `centro`. */
export function dentroDoRaio(
  ponto: Coordenada,
  centro: Coordenada,
  raioMetros: number,
): boolean {
  return distanciaMetros(ponto, centro) <= raioMetros
}

/** Distância em texto amigável (ex.: "320 m", "1,4 km"). */
export function formatarDistancia(metros: number): string {
  if (metros < 1000) return `${Math.round(metros)} m`
  return `${(metros / 1000).toLocaleString('pt-BR', {
    maximumFractionDigits: 1,
  })} km`
}

/**
 * Tenta obter a localização do navegador. Resolve com a coordenada ou com
 * `null` (sem permissão / indisponível) — quem chama decide o fallback manual.
 */
export function obterLocalizacao(): Promise<Coordenada | null> {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) {
      resolve(null)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve(null),
      { timeout: 5000, enableHighAccuracy: true },
    )
  })
}
