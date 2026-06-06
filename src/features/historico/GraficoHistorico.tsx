// Gráfico de linha temporal de um parâmetro escolhido (Recharts).

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { ParametroId, Teste } from '../../types'
import { ROTULO_PARAMETRO, UNIDADE_PARAMETRO } from '../../lib/classificacao'

const PARAM_NUMERICOS: ParametroId[] = ['ph', 'turbidez', 'cloroResidual', 'tds']

export function GraficoHistorico({
  testes,
  parametro,
  onTrocarParametro,
}: {
  testes: Teste[]
  parametro: Exclude<ParametroId, 'microbiologico'>
  onTrocarParametro: (p: Exclude<ParametroId, 'microbiologico'>) => void
}) {
  const dados = testes.map((t) => ({
    data: new Date(t.criadoEm).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
    }),
    valor: t.leitura[parametro] as number,
  }))

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {PARAM_NUMERICOS.map((p) => (
          <button
            key={p}
            onClick={() => onTrocarParametro(p as Exclude<ParametroId, 'microbiologico'>)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition ${
              p === parametro
                ? 'bg-marca text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {ROTULO_PARAMETRO[p]}
          </button>
        ))}
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dados} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="data" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(v) => [
                `${v} ${UNIDADE_PARAMETRO[parametro]}`.trim(),
                ROTULO_PARAMETRO[parametro],
              ]}
            />
            <Line
              type="monotone"
              dataKey="valor"
              stroke="#0ea5e9"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
              name={ROTULO_PARAMETRO[parametro]}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
