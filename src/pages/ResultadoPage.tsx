// Tela de resultado de um teste. Mostra o semáforo, os parâmetros, e — em caso
// de risco — dicas de tratamento e o botão de denúncia. Também dá o feedback de
// gamificação (pontos ganhos e selos novos) e de alerta gerado.

import { useLocation, useNavigate, useParams, Link } from 'react-router-dom'
import { Share2, Map, LineChart, FlagTriangleRight, Plus, Award } from 'lucide-react'
import type { Alerta, Selo } from '../types'
import { useGotaStore } from '../store/useGotaStore'
import { acharTeste, pontoDoTeste, formatarDataHora } from '../lib/formato'
import { ROTULO_FONTE } from '../lib/estadoVisual'
import { PONTOS } from '../lib/gamificacao'
import { SemaforoAgua } from '../components/SemaforoAgua'
import { TabelaParametros } from '../components/TabelaParametros'
import { AvisoSimulado } from '../components/AvisoSimulado'
import { Card } from '../components/Card'
import { Botao } from '../components/Botao'
import { Icone } from '../components/Icone'
import { DicasTratamento } from '../features/tratamento/DicasTratamento'
import { useState } from 'react'

interface EstadoNavegacao {
  novosSelos?: Selo[]
  alertaGerado?: Alerta
}

export function ResultadoPage() {
  const { testeId = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const extra = (location.state as EstadoNavegacao | null) ?? {}

  const pontos = useGotaStore((s) => s.pontos)
  const compartilhar = useGotaStore((s) => s.compartilharTeste)

  const teste = acharTeste(pontos, testeId)
  const ponto = pontoDoTeste(pontos, testeId)
  const [compartilhado, setCompartilhado] = useState(false)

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

  const ehRisco = teste.estado !== 'verde'

  return (
    <div className="space-y-4 p-4">
      {/* Cabeçalho do resultado */}
      <Card className="space-y-3 text-center">
        <p className="text-sm text-slate-500">
          {ROTULO_FONTE[teste.fonte]} • {teste.endereco ?? 'Local sem nome'}
        </p>
        <div className="flex justify-center">
          <SemaforoAgua estado={teste.estado} tamanho="lg" />
        </div>
        <p className="text-sm text-slate-500">{formatarDataHora(teste.criadoEm)}</p>

        {/* Feedback de gamificação */}
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-marca-escuro">
          <Plus size={16} /> {PONTOS.testePublicado} pontos por publicar este teste
        </div>
      </Card>

      {/* Selos novos */}
      {extra.novosSelos && extra.novosSelos.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <div className="flex items-center gap-2 font-bold text-amber-800">
            <Award size={20} /> Novo selo desbloqueado!
          </div>
          <ul className="mt-2 space-y-1">
            {extra.novosSelos.map((s) => (
              <li key={s.id} className="flex items-center gap-2 text-sm text-amber-900">
                <Icone nome={s.icone} size={16} /> <strong>{s.nome}</strong> — {s.descricao}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Alerta gerado para a região */}
      {extra.alertaGerado && (
        <Card className="border-agua-vermelho bg-agua-vermelho-claro text-sm text-red-900">
          ⚠️ A piora deste ponto gerou um alerta para a região.{' '}
          <Link to="/alertas" className="font-semibold underline">
            Ver alertas
          </Link>
        </Card>
      )}

      {/* Parâmetros */}
      <Card>
        <h3 className="mb-2 font-bold text-slate-800">Parâmetros medidos</h3>
        <TabelaParametros leitura={teste.leitura} />
      </Card>

      <AvisoSimulado />

      {/* Ações */}
      <div className="grid grid-cols-2 gap-3">
        <Botao variante="secundario" icone={<Map size={18} />} onClick={() => navigate('/')}>
          Ver no mapa
        </Botao>
        <Botao
          variante="secundario"
          icone={<LineChart size={18} />}
          onClick={() => navigate(`/ponto/${ponto.id}`)}
        >
          Histórico
        </Botao>
        <Botao
          variante="secundario"
          icone={<Share2 size={18} />}
          disabled={compartilhado}
          onClick={() => {
            compartilhar()
            setCompartilhado(true)
          }}
        >
          {compartilhado ? `+${PONTOS.compartilhar} ✓` : 'Compartilhar'}
        </Botao>
        <Botao icone={<Plus size={18} />} onClick={() => navigate('/teste')}>
          Novo teste
        </Botao>
      </div>

      {/* Denúncia em caso de risco */}
      {ehRisco && (
        <Botao
          variante="perigo"
          bloco
          icone={<FlagTriangleRight size={18} />}
          onClick={() => navigate(`/denuncia/${teste.id}`)}
        >
          Denunciar contaminação
        </Botao>
      )}

      {/* Dicas de tratamento em caso de risco */}
      {ehRisco && (
        <DicasTratamento parametros={teste.parametrosForaDoIdeal} estado={teste.estado} />
      )}
    </div>
  )
}
