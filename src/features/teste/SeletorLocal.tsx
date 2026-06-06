// Mini-mapa para escolher/ajustar manualmente o local do teste (fallback quando
// a geolocalização não está disponível ou o usuário quer corrigir o ponto).

import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import type { Coordenada } from '../../types'
import { iconeSelecao } from '../mapa/icones'

function CliqueParaMover({
  onMover,
}: {
  onMover: (c: Coordenada) => void
}) {
  useMapEvents({
    click(e) {
      onMover({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })
  return null
}

export function SeletorLocal({
  local,
  onMover,
}: {
  local: Coordenada
  onMover: (c: Coordenada) => void
}) {
  return (
    <div className="h-56 overflow-hidden rounded-xl border border-slate-200">
      <MapContainer
        center={[local.lat, local.lng]}
        zoom={15}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          position={[local.lat, local.lng]}
          icon={iconeSelecao}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const p = e.target.getLatLng()
              onMover({ lat: p.lat, lng: p.lng })
            },
          }}
        />
        <CliqueParaMover onMover={onMover} />
      </MapContainer>
    </div>
  )
}
