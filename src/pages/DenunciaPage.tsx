// Funcionalidade 6 — Botão de denúncia. Gera um relatório (dados do sensor +
// localização + mini-histórico) para encaminhar à vigilância sanitária, exibe
// protocolo fictício e registra a denúncia localmente.

import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FlagTriangleRight, CheckCircle2, Printer, ChevronLeft } from 'lucide-react'
import { useGotaStore } from '../store/useGotaStore'
import { acharTeste, pontoDoTeste, formatarDataHora } from '../lib/formato'
import { testesOrdenados } from '../lib/pontos'
import { ROTULO_FONTE, VISUAL_ESTADO } from '../lib/estadoVisual'
import { ROTULO_PARAMETRO } from '../lib/classificacao'
import { Card } from '../components/Card'
import { Botao } from '../components/Botao'
import { SemaforoAgua } from '../components/SemaforoAgua'
import { TabelaParametros } from '../components/TabelaParametros'
import { AvisoSimulado } from '../components/AvisoSimulado'
import type { Denuncia, Ponto, Teste } from '../types'

// Lista fictícia de órgãos destinatários (por município).
const ORGAOS = [
  'Vigilância Sanitária de Fortaleza/CE',
  'Secretaria Municipal de Saúde de Fortaleza/CE',
  'Defesa Civil de Fortaleza/CE',
  'CAGECE (Companhia de Água e Esgoto do Ceará)',
]

export function DenunciaPage() {
  const { testeId = '' } = useParams()
  const pontos = useGotaStore((s) => s.pontos)
  const registrarDenuncia = useGotaStore((s) => s.registrarDenuncia)

  const teste = acharTeste(pontos, testeId)
  const ponto = pontoDoTeste(pontos, testeId)

  const [orgao, setOrgao] = useState(ORGAOS[0])
  const [descricao, setDescricao] = useState('')
  const [denuncia, setDenuncia] = useState<Denuncia | null>(null)

  if (!teste || !ponto) {
    return (
      <div className="p-4">
        <p className="text-slate-600">Teste não encontrado.</p>
        <Link to="/" className="text-marca underline">
          Voltar ao mapa
        </Link>
      </div>
    )
  }

  const miniHistorico = testesOrdenados(ponto).slice(-5).reverse()

  // Tela de confirmação após registrar.
  if (denuncia) {
    return (
      <div className="space-y-4 p-4">
        <Card className="space-y-2 border-agua-verde bg-agua-verde-claro text-center">
          <CheckCircle2 className="mx-auto text-agua-verde" size={48} />
          <h2 className="text-xl font-bold text-slate-800">Denúncia registrada</h2>
          <p className="text-sm text-slate-600">
            Protocolo: <strong className="font-mono">{denuncia.protocolo}</strong>
          </p>
          <p className="text-xs text-slate-500">
            Encaminhada para: {denuncia.orgaoDestino}
          </p>
        </Card>

        <RelatorioDenuncia
          teste={teste}
          ponto={ponto}
          orgao={denuncia.orgaoDestino}
          descricao={denuncia.descricao}
          protocolo={denuncia.protocolo}
          miniHistorico={miniHistorico}
        />

        <Botao bloco variante="secundario" icone={<Printer size={18} />} onClick={() => window.print()}>
          Imprimir / salvar PDF
        </Botao>
        <Link to="/" className="block text-center text-sm text-marca underline">
          Voltar ao mapa
        </Link>
        <AvisoSimulado />
      </div>
    )
  }

  return (
    <div className="space-y-4 p-4">
      <Link to={`/resultado/${teste.id}`} className="inline-flex items-center gap-1 text-sm text-marca">
        <ChevronLeft size={16} /> Voltar ao resultado
      </Link>

      <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
        <FlagTriangleRight className="text-agua-vermelho" /> Denunciar contaminação
      </h2>

      <Card className="space-y-3">
        <label className="block text-sm font-medium text-slate-600">
          Órgão destinatário
          <select
            value={orgao}
            onChange={(e) => setOrgao(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-base"
          >
            {ORGAOS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-600">
          Descrição (opcional)
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows={3}
            placeholder="Descreva o que observou (cor, cheiro, contexto)…"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-base"
          />
        </label>
      </Card>

      <h3 className="font-bold text-slate-800">Pré-visualização do relatório</h3>
      <RelatorioDenuncia
        teste={teste}
        ponto={ponto}
        orgao={orgao}
        descricao={descricao}
        miniHistorico={miniHistorico}
      />

      <Botao
        bloco
        variante="perigo"
        icone={<FlagTriangleRight size={18} />}
        onClick={() =>
          setDenuncia(
            registrarDenuncia({
              testeId: teste.id,
              orgaoDestino: orgao,
              descricao: descricao.trim() || undefined,
            }),
          )
        }
      >
        Registrar denúncia
      </Botao>
      <AvisoSimulado />
    </div>
  )
}

function RelatorioDenuncia({
  teste,
  ponto,
  orgao,
  descricao,
  protocolo,
  miniHistorico,
}: {
  teste: Teste
  ponto: Ponto
  orgao: string
  descricao?: string
  protocolo?: string
  miniHistorico: Teste[]
}) {
  return (
    <Card className="space-y-3 text-sm">
      <div className="border-b border-slate-200 pb-2">
        <p className="font-bold text-slate-800">
          Relatório de qualidade da água · Gota
        </p>
        {protocolo && (
          <p className="text-xs text-slate-500">
            Protocolo: <span className="font-mono">{protocolo}</span>
          </p>
        )}
        <p className="text-xs text-slate-500">Destinatário: {orgao}</p>
      </div>

      <div>
        <p>
          <strong>Ponto:</strong> {ponto.nome ?? 'Sem nome'} (
          {ROTULO_FONTE[ponto.fonte]})
        </p>
        <p>
          <strong>Coordenadas:</strong> {teste.local.lat.toFixed(5)},{' '}
          {teste.local.lng.toFixed(5)}
        </p>
        <p>
          <strong>Data/hora:</strong> {formatarDataHora(teste.criadoEm)}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <strong>Classificação:</strong>
          <SemaforoAgua estado={teste.estado} tamanho="sm" compacto />
        </div>
        {teste.parametrosForaDoIdeal.length > 0 && (
          <p className="text-slate-600">
            Parâmetros fora do ideal:{' '}
            {teste.parametrosForaDoIdeal.map((p) => ROTULO_PARAMETRO[p]).join(', ')}
          </p>
        )}
      </div>

      <div>
        <p className="mb-1 font-semibold text-slate-700">Parâmetros medidos</p>
        <TabelaParametros leitura={teste.leitura} />
      </div>

      {descricao && (
        <p>
          <strong>Observações:</strong> {descricao}
        </p>
      )}

      <div>
        <p className="mb-1 font-semibold text-slate-700">
          Mini-histórico do ponto
        </p>
        <ul className="space-y-1">
          {miniHistorico.map((t) => (
            <li key={t.id} className="flex items-center justify-between">
              <span className="text-slate-500">{formatarDataHora(t.criadoEm)}</span>
              <span
                className="font-semibold"
                style={{ color: VISUAL_ESTADO[t.estado].hex }}
              >
                {VISUAL_ESTADO[t.estado].rotulo}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
