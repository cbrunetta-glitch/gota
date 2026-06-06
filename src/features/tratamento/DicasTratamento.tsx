// Seção de dicas de tratamento caseiro, contextualizada pelo problema detectado.
// Avisos de segurança obrigatórios (CLAUDE.md §8 / ESPECIFICACAO §3).

import { AlertTriangle } from 'lucide-react'
import type { Estado, ParametroId } from '../../types'
import { Card } from '../../components/Card'
import { Icone } from '../../components/Icone'
import { dicasRelevantes } from './conteudo'

export function DicasTratamento({
  parametros,
  estado,
}: {
  parametros: ParametroId[]
  estado: Estado
}) {
  const dicas = dicasRelevantes(parametros, estado)

  return (
    <section className="space-y-3">
      <h3 className="text-lg font-bold text-slate-800">
        O que fazer com essa água
      </h3>
      <p className="text-sm text-slate-500">
        Dicas selecionadas para o problema detectado. Conteúdo educativo.
      </p>

      {dicas.map((dica) => (
        <Card key={dica.id} className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-marca-claro text-marca-escuro">
              <Icone nome={dica.icone} size={20} aria-hidden="true" />
            </span>
            <div>
              <h4 className="font-bold text-slate-800">{dica.titulo}</h4>
              <p className="text-xs text-slate-500">{dica.resumo}</p>
            </div>
          </div>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
            {dica.passos.map((passo, i) => (
              <li key={i}>{passo}</li>
            ))}
          </ol>
          {dica.observacao && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              <strong>Atenção:</strong> {dica.observacao}
            </p>
          )}
        </Card>
      ))}

      <Card className="flex items-start gap-2 border-amber-200 bg-amber-50">
        <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={18} aria-hidden="true" />
        <p className="text-sm text-amber-900">
          Em caso de emergência sanitária, procure a{' '}
          <strong>vigilância sanitária</strong> ou a <strong>Defesa Civil</strong>.
          Estas dicas são educativas e não substituem orientação oficial.
        </p>
      </Card>
    </section>
  )
}
