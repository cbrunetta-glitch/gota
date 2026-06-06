// Funcionalidade 2 — Central de Alertas. Lista alertas (tipo, local, raio,
// data, recomendação), permite confirmar um alerta (+pontos) e simular eventos
// (enchente / cano rompido) para demonstração.

import { useEffect, useState } from 'react'
import {
  Bell,
  Waves,
  Wrench,
  TrendingDown,
  CheckCircle2,
  Zap,
} from 'lucide-react'
import type { Alerta, TipoAlerta } from '../types'
import { useGotaStore } from '../store/useGotaStore'
import { VISUAL_ESTADO } from '../lib/estadoVisual'
import { tempoRelativo } from '../lib/formato'
import { formatarDistancia } from '../lib/geo'
import { PONTOS } from '../lib/gamificacao'
import { Card } from '../components/Card'
import { Botao } from '../components/Botao'
import { AvisoSimulado } from '../components/AvisoSimulado'

const ICONE_TIPO: Record<TipoAlerta, typeof Bell> = {
  enchente: Waves,
  cano_rompido: Wrench,
  piora_qualidade: TrendingDown,
}

const ROTULO_TIPO: Record<TipoAlerta, string> = {
  enchente: 'Enchente',
  cano_rompido: 'Cano rompido',
  piora_qualidade: 'Piora de qualidade',
}

export function AlertasPage() {
  const alertas = useGotaStore((s) => s.alertas)
  const confirmados = useGotaStore((s) => s.alertasConfirmados)
  const confirmarAlerta = useGotaStore((s) => s.confirmarAlerta)
  const simularEvento = useGotaStore((s) => s.simularEvento)
  const marcarTodosLidos = useGotaStore((s) => s.marcarTodosAlertasLidos)

  const [feedback, setFeedback] = useState<string | null>(null)

  // Ao abrir a central, marca todos como lidos (zera o badge).
  useEffect(() => {
    marcarTodosLidos()
  }, [marcarTodosLidos])

  return (
    <div className="space-y-4 p-4">
      <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
        <Bell className="text-marca" /> Central de Alertas
      </h2>

      {/* Demonstração: simular eventos */}
      <Card className="space-y-2 border-marca/30 bg-marca-claro/40">
        <p className="flex items-center gap-2 text-sm font-semibold text-marca-escuro">
          <Zap size={16} /> Demonstração
        </p>
        <p className="text-xs text-slate-600">
          Simule um evento que rebaixa a qualidade da água numa região e dispara
          alerta.
        </p>
        <div className="flex gap-2">
          <Botao
            variante="secundario"
            icone={<Waves size={16} />}
            onClick={() => {
              simularEvento('enchente')
              setFeedback('Enchente simulada. O alerta foi disparado para a região.')
            }}
          >
            Enchente
          </Botao>
          <Botao
            variante="secundario"
            icone={<Wrench size={16} />}
            onClick={() => {
              simularEvento('cano_rompido')
              setFeedback('Cano rompido simulado. O alerta foi disparado para a região.')
            }}
          >
            Cano rompido
          </Botao>
        </div>
        {feedback && <p className="text-xs font-medium text-marca-escuro">{feedback}</p>}
      </Card>

      {alertas.length === 0 && (
        <Card>
          <p className="text-sm text-slate-500">Nenhum alerta no momento.</p>
        </Card>
      )}

      {alertas.map((a) => (
        <AlertaItem
          key={a.id}
          alerta={a}
          confirmado={confirmados.includes(a.id)}
          onConfirmar={() => {
            const novos = confirmarAlerta(a.id)
            setFeedback(
              novos.length > 0
                ? `+${PONTOS.confirmarAlerta} pontos e novo selo: ${novos[0].nome}!`
                : `+${PONTOS.confirmarAlerta} pontos por confirmar o alerta.`,
            )
          }}
        />
      ))}

      <AvisoSimulado />
    </div>
  )
}

function AlertaItem({
  alerta,
  confirmado,
  onConfirmar,
}: {
  alerta: Alerta
  confirmado: boolean
  onConfirmar: () => void
}) {
  const Icone = ICONE_TIPO[alerta.tipo]
  const v = VISUAL_ESTADO[alerta.estado]
  return (
    <Card className={`space-y-2 border-l-4 ${v.borda}`}>
      <div className="flex items-center gap-2">
        <span className={`flex h-8 w-8 items-center justify-center rounded-full ${v.fundo} ${v.texto}`}>
          <Icone size={18} aria-hidden="true" />
        </span>
        <div>
          <p className="font-bold text-slate-800">{ROTULO_TIPO[alerta.tipo]}</p>
          <p className="text-xs text-slate-400">
            {tempoRelativo(alerta.criadoEm)} • raio de{' '}
            {formatarDistancia(alerta.raioMetros)}
          </p>
        </div>
      </div>
      <p className="text-sm text-slate-700">{alerta.mensagem}</p>
      <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
        <strong>Recomendação:</strong> {alerta.recomendacao}
      </p>
      {confirmado ? (
        <p className="flex items-center gap-1 text-sm font-semibold text-agua-verde">
          <CheckCircle2 size={16} /> Você confirmou este alerta
        </p>
      ) : (
        <Botao variante="secundario" onClick={onConfirmar} icone={<CheckCircle2 size={16} />}>
          Confirmar na minha região
        </Botao>
      )}
    </Card>
  )
}
