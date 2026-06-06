// Funcionalidade 4 — Histórico e tendências de um ponto: gráfico por parâmetro,
// faixa de estado, insights automáticos e lista cronológica de testes.

import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Lightbulb, ChevronLeft } from 'lucide-react'
import type { ParametroId } from '../types'
import { useGotaStore } from '../store/useGotaStore'
import { testesOrdenados } from '../lib/pontos'
import { gerarInsights } from '../lib/insights'
import { ROTULO_FONTE } from '../lib/estadoVisual'
import { formatarDataHora } from '../lib/formato'
import { Card } from '../components/Card'
import { SemaforoAgua } from '../components/SemaforoAgua'
import { AvisoSimulado } from '../components/AvisoSimulado'
import { GraficoHistorico } from '../features/historico/GraficoHistorico'
import { FaixaEstado } from '../features/historico/FaixaEstado'

const PERIODOS: { valor: number | 'todos'; rotulo: string }[] = [
  { valor: 7, rotulo: '7 dias' },
  { valor: 30, rotulo: '30 dias' },
  { valor: 180, rotulo: '6 meses' },
  { valor: 'todos', rotulo: 'Tudo' },
]

export function PontoPage() {
  const { pontoId = '' } = useParams()
  const ponto = useGotaStore((s) => s.pontos.find((p) => p.id === pontoId))

  const [dias, setDias] = useState<number | 'todos'>(30)
  const [parametro, setParametro] =
    useState<Exclude<ParametroId, 'microbiologico'>>('ph')

  const testesPeriodo = useMemo(() => {
    if (!ponto) return []
    const ordenados = testesOrdenados(ponto)
    if (dias === 'todos') return ordenados
    const corte = Date.now() - dias * 86_400_000
    return ordenados.filter((t) => +new Date(t.criadoEm) >= corte)
  }, [ponto, dias])

  const insights = useMemo(
    () => (ponto ? gerarInsights(ponto, dias) : []),
    [ponto, dias],
  )

  if (!ponto) {
    return (
      <div className="p-4">
        <p className="text-slate-600">Ponto não encontrado.</p>
        <Link to="/" className="text-marca underline">
          Voltar ao mapa
        </Link>
      </div>
    )
  }

  const cronologico = [...testesPeriodo].reverse()

  return (
    <div className="space-y-4 p-4">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-marca">
        <ChevronLeft size={16} /> Mapa
      </Link>

      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {ponto.nome ?? 'Ponto sem nome'}
        </h2>
        <p className="text-sm text-slate-500">
          {ROTULO_FONTE[ponto.fonte]} • {ponto.testes.length} testes registrados
        </p>
      </div>

      {/* Seletor de período */}
      <div className="flex gap-2">
        {PERIODOS.map((p) => (
          <button
            key={String(p.valor)}
            onClick={() => setDias(p.valor)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition ${
              p.valor === dias
                ? 'bg-marca text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {p.rotulo}
          </button>
        ))}
      </div>

      {testesPeriodo.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-500">Sem testes neste período.</p>
        </Card>
      ) : (
        <>
          <Card className="space-y-4">
            <FaixaEstado testes={testesPeriodo} />
            <GraficoHistorico
              testes={testesPeriodo}
              parametro={parametro}
              onTrocarParametro={setParametro}
            />
          </Card>

          {/* Insights */}
          <Card className="space-y-2">
            <h3 className="flex items-center gap-2 font-bold text-slate-800">
              <Lightbulb size={18} className="text-amber-500" /> Insights
            </h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
              {insights.map((i, idx) => (
                <li key={idx}>{i}</li>
              ))}
            </ul>
          </Card>

          {/* Lista cronológica */}
          <Card>
            <h3 className="mb-2 font-bold text-slate-800">Testes recentes</h3>
            <ul className="divide-y divide-slate-100">
              {cronologico.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm text-slate-700">
                      {formatarDataHora(t.criadoEm)}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      por {t.autorNome}
                    </p>
                  </div>
                  <SemaforoAgua estado={t.estado} tamanho="sm" compacto />
                </li>
              ))}
            </ul>
          </Card>
        </>
      )}

      <AvisoSimulado />
    </div>
  )
}
