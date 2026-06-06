// Barra de filtros do mapa: estado, período e tipo de fonte.

import type { Estado, TipoFonte } from '../../types'
import type { FiltrosMapa } from '../../lib/pontos'
import { ROTULO_FONTE } from '../../lib/estadoVisual'

const ESTADOS: { valor: Estado | 'todos'; rotulo: string }[] = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 'verde', rotulo: '🟢 Própria' },
  { valor: 'amarelo', rotulo: '🟡 Atenção' },
  { valor: 'vermelho', rotulo: '🔴 Imprópria' },
]

const PERIODOS: { valor: number | 'todos'; rotulo: string }[] = [
  { valor: 'todos', rotulo: 'Qualquer data' },
  { valor: 7, rotulo: '7 dias' },
  { valor: 30, rotulo: '30 dias' },
]

const FONTES: (TipoFonte | 'todas')[] = [
  'todas',
  'torneira',
  'poco',
  'rio',
  'caixa_dagua',
  'escola',
  'outro',
]

const baseSelect =
  'rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-700'

export function FiltrosMapaBarra({
  filtros,
  onMudar,
}: {
  filtros: FiltrosMapa
  onMudar: (f: FiltrosMapa) => void
}) {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 py-2">
      <select
        className={baseSelect}
        value={filtros.estado}
        aria-label="Filtrar por estado"
        onChange={(e) =>
          onMudar({ ...filtros, estado: e.target.value as Estado | 'todos' })
        }
      >
        {ESTADOS.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>

      <select
        className={baseSelect}
        value={String(filtros.dias)}
        aria-label="Filtrar por período"
        onChange={(e) =>
          onMudar({
            ...filtros,
            dias: e.target.value === 'todos' ? 'todos' : Number(e.target.value),
          })
        }
      >
        {PERIODOS.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>

      <select
        className={baseSelect}
        value={filtros.fonte}
        aria-label="Filtrar por tipo de fonte"
        onChange={(e) =>
          onMudar({ ...filtros, fonte: e.target.value as TipoFonte | 'todas' })
        }
      >
        {FONTES.map((f) => (
          <option key={f} value={f}>
            {f === 'todas' ? 'Todas as fontes' : ROTULO_FONTE[f]}
          </option>
        ))}
      </select>
    </div>
  )
}
