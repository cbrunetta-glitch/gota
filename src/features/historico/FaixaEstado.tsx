// Faixa colorida do estado ao longo do tempo: um segmento por teste, em ordem
// cronológica. Acompanha o gráfico para ler "saúde" do ponto de relance.

import type { Teste } from '../../types'
import { VISUAL_ESTADO } from '../../lib/estadoVisual'
import { formatarData } from '../../lib/formato'

export function FaixaEstado({ testes }: { testes: Teste[] }) {
  if (testes.length === 0) return null
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-slate-500">
        Estado ao longo do tempo
      </p>
      <div
        className="flex h-5 overflow-hidden rounded-full"
        role="img"
        aria-label="Linha do tempo do estado da água deste ponto"
      >
        {testes.map((t) => {
          const v = VISUAL_ESTADO[t.estado]
          return (
            <div
              key={t.id}
              className={`flex-1 ${v.solido}`}
              title={`${formatarData(t.criadoEm)} — ${v.rotulo}`}
            />
          )
        })}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-slate-400">
        <span>{formatarData(testes[0].criadoEm)}</span>
        <span>{formatarData(testes[testes.length - 1].criadoEm)}</span>
      </div>
    </div>
  )
}
