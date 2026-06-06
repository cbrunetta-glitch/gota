// Tabela de parâmetros medidos, cada um colorido pelo seu próprio estado.
// Usada na tela de resultado e no popup/histórico do ponto.

import type { LeituraSensor, Microbiologico, ParametroId } from '../types'
import {
  estadoDoParametro,
  ROTULO_PARAMETRO,
  UNIDADE_PARAMETRO,
} from '../lib/classificacao'
import { VISUAL_ESTADO } from '../lib/estadoVisual'

const ORDEM: ParametroId[] = [
  'ph',
  'turbidez',
  'cloroResidual',
  'tds',
  'microbiologico',
]

const ROTULO_MICRO: Record<Microbiologico, string> = {
  ausente: 'Ausente',
  suspeito: 'Suspeito',
  presente: 'Presente (coliformes)',
}

function valorFormatado(id: ParametroId, leitura: LeituraSensor): string {
  if (id === 'microbiologico') return ROTULO_MICRO[leitura.microbiologico]
  const v = leitura[id] as number
  const unidade = UNIDADE_PARAMETRO[id]
  return unidade ? `${v.toLocaleString('pt-BR')} ${unidade}` : `${v.toLocaleString('pt-BR')}`
}

export function TabelaParametros({ leitura }: { leitura: LeituraSensor }) {
  return (
    <ul className="divide-y divide-slate-100">
      {ORDEM.map((id) => {
        const estado = estadoDoParametro(id, leitura)
        const v = VISUAL_ESTADO[estado]
        return (
          <li key={id} className="flex items-center justify-between py-2">
            <span className="text-slate-600">{ROTULO_PARAMETRO[id]}</span>
            <span
              className={`flex items-center gap-2 font-semibold ${v.texto}`}
              title={v.descricao}
            >
              {valorFormatado(id, leitura)}
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 rounded-full ${v.solido}`}
              />
              <span className="sr-only">{v.rotulo}</span>
            </span>
          </li>
        )
      })}
      <li className="flex items-center justify-between py-2 text-slate-500">
        <span>Temperatura</span>
        <span>{leitura.temperatura.toLocaleString('pt-BR')} °C (informativa)</span>
      </li>
    </ul>
  )
}
