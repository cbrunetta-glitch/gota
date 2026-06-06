// Funcionalidade 1 — Mapa colaborativo. Cada ponto vira um marcador colorido
// pelo seu estado atual; tocar abre um popup com detalhes e link ao histórico.
// Filtros por estado/período/fonte e agrupamento (clustering) de marcadores.

import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import MarkerClusterGroupRaw from 'react-leaflet-cluster'
import { Link } from 'react-router-dom'

// O pacote é CommonJS (exports.default); dependendo do interop do bundler, o
// import default pode vir embrulhado. Desembrulhamos para obter o componente.
const MarkerClusterGroup = (
  (MarkerClusterGroupRaw as unknown as { default?: unknown }).default ??
  MarkerClusterGroupRaw
) as typeof MarkerClusterGroupRaw
import { useGotaStore } from '../store/useGotaStore'
import { FILTROS_PADRAO, filtrarPontos, type FiltrosMapa } from '../lib/pontos'
import { iconePorEstado } from '../features/mapa/icones'
import { FiltrosMapaBarra } from '../features/mapa/FiltrosMapa'
import { SemaforoAgua } from '../components/SemaforoAgua'
import { AvisoSimulado } from '../components/AvisoSimulado'
import { ROTULO_FONTE } from '../lib/estadoVisual'
import { formatarDataHora } from '../lib/formato'

// Centro aproximado de Fortaleza/CE.
const CENTRO: [number, number] = [-3.7589, -38.5266]

export function MapaPage() {
  const pontos = useGotaStore((s) => s.pontos)
  const [filtros, setFiltros] = useState<FiltrosMapa>(FILTROS_PADRAO)

  const visiveis = useMemo(() => filtrarPontos(pontos, filtros), [pontos, filtros])

  return (
    <div className="flex flex-col">
      <FiltrosMapaBarra filtros={filtros} onMudar={setFiltros} />
      <p className="px-4 text-xs text-slate-500">
        {visiveis.length} ponto(s) no mapa
      </p>

      <div className="mt-2 h-[calc(100vh-15rem)] w-full">
        <MapContainer center={CENTRO} zoom={12} scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MarkerClusterGroup chunkedLoading>
            {visiveis.map(({ ponto, atual }) => (
              <Marker
                key={ponto.id}
                position={[ponto.local.lat, ponto.local.lng]}
                icon={iconePorEstado(atual.estado)}
              >
                <Popup>
                  <div className="space-y-1.5">
                    <p className="font-bold text-slate-800">
                      {ponto.nome ?? 'Ponto sem nome'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {ROTULO_FONTE[ponto.fonte]} • {formatarDataHora(atual.criadoEm)}
                    </p>
                    <SemaforoAgua estado={atual.estado} tamanho="sm" compacto />
                    <ul className="text-xs text-slate-600">
                      <li>pH: {atual.leitura.ph}</li>
                      <li>Turbidez: {atual.leitura.turbidez} NTU</li>
                      <li>Cloro: {atual.leitura.cloroResidual} mg/L</li>
                    </ul>
                    <Link
                      to={`/ponto/${ponto.id}`}
                      className="inline-block font-semibold text-marca underline"
                    >
                      Ver histórico
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MarkerClusterGroup>
        </MapContainer>
      </div>

      <div className="p-4">
        <AvisoSimulado />
      </div>
    </div>
  )
}
