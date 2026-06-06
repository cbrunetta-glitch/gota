// Fluxo central "Fazer um novo teste" (ESPECIFICACAO §Fluxo central):
// fonte -> local -> "lendo sensor..." -> publica e vai para o resultado.

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Droplet, MapPin, Crosshair, ArrowRight } from 'lucide-react'
import type { Coordenada, TipoFonte } from '../types'
import type { Perfil } from '../services/sensorMock'
import { ROTULO_FONTE } from '../lib/estadoVisual'
import { obterLocalizacao } from '../lib/geo'
import { useGotaStore } from '../store/useGotaStore'
import { Botao } from '../components/Botao'
import { Card } from '../components/Card'
import { AvisoSimulado } from '../components/AvisoSimulado'
import { IconeGota } from '../components/LogoGota'
import { SeletorLocal } from '../features/teste/SeletorLocal'

type Etapa = 'fonte' | 'local' | 'lendo'

// Fallback: centro de Fortaleza, caso a geolocalização não esteja disponível.
const CENTRO_FORTALEZA: Coordenada = { lat: -3.7319, lng: -38.5267 }

const FONTES: TipoFonte[] = [
  'torneira',
  'poco',
  'rio',
  'caixa_dagua',
  'escola',
  'outro',
]

export function NovoTestePage() {
  const navigate = useNavigate()
  const publicarTeste = useGotaStore((s) => s.publicarTeste)

  const [etapa, setEtapa] = useState<Etapa>('fonte')
  const [fonte, setFonte] = useState<TipoFonte | null>(null)
  const [endereco, setEndereco] = useState('')
  const [local, setLocal] = useState<Coordenada>(CENTRO_FORTALEZA)
  const [buscandoLocal, setBuscandoLocal] = useState(false)
  // Modo demonstração: força o resultado do sensor (para criar marcadores de
  // cores variadas no mapa em apresentações). 'aleatorio' = comportamento real.
  const [perfil, setPerfil] = useState<Perfil>('aleatorio')

  // Ao entrar na etapa de local, tenta a geolocalização do navegador.
  useEffect(() => {
    if (etapa !== 'local') return
    setBuscandoLocal(true)
    obterLocalizacao().then((c) => {
      if (c) setLocal(c)
      setBuscandoLocal(false)
    })
  }, [etapa])

  // Etapa "lendo sensor": animação de 1,5 s e então publica o teste.
  useEffect(() => {
    if (etapa !== 'lendo' || !fonte) return
    const timer = setTimeout(() => {
      const r = publicarTeste({
        fonte,
        local,
        endereco: endereco.trim() || undefined,
        perfil,
      })
      navigate(`/resultado/${r.teste.id}`, {
        state: { novosSelos: r.novosSelos, alertaGerado: r.alertaGerado },
      })
    }, 1500)
    return () => clearTimeout(timer)
  }, [etapa, fonte, local, endereco, perfil, publicarTeste, navigate])

  return (
    <div className="space-y-4 p-4">
      {etapa === 'fonte' && (
        <>
          <h2 className="text-xl font-bold text-slate-800">
            Qual água você vai testar?
          </h2>
          <p className="text-sm text-slate-500">
            Escolha a fonte. Em seguida confirmamos o local no mapa.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {FONTES.map((f) => (
              <button
                key={f}
                onClick={() => setFonte(f)}
                className={`rounded-2xl border p-4 text-left font-semibold transition ${
                  fonte === f
                    ? 'border-marca bg-marca-claro text-marca-escuro'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-marca'
                }`}
              >
                <MapPin size={18} className="mb-1" aria-hidden="true" />
                <div>{ROTULO_FONTE[f]}</div>
              </button>
            ))}
          </div>

          <label className="block text-sm font-medium text-slate-600">
            Nome/descrição do local (opcional)
            <input
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              placeholder="Ex.: Bebedouro da escola"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-base"
            />
          </label>

          <SeletorDemo perfil={perfil} onMudar={setPerfil} />

          <Botao
            bloco
            disabled={!fonte}
            onClick={() => setEtapa('local')}
            icone={<ArrowRight size={18} />}
          >
            Continuar
          </Botao>
          <AvisoSimulado />
        </>
      )}

      {etapa === 'local' && (
        <>
          <h2 className="text-xl font-bold text-slate-800">Confirme o local</h2>
          <p className="text-sm text-slate-500">
            {buscandoLocal
              ? 'Buscando sua localização…'
              : 'Toque no mapa ou arraste o marcador para ajustar.'}
          </p>
          <SeletorLocal local={local} onMover={setLocal} />
          <Botao
            variante="secundario"
            bloco
            icone={<Crosshair size={18} />}
            onClick={() => {
              setBuscandoLocal(true)
              obterLocalizacao().then((c) => {
                if (c) setLocal(c)
                setBuscandoLocal(false)
              })
            }}
          >
            Usar minha localização
          </Botao>
          <Botao bloco onClick={() => setEtapa('lendo')} icone={<Droplet size={18} />}>
            Ler sensor
          </Botao>
          <AvisoSimulado />
        </>
      )}

      {etapa === 'lendo' && (
        <Card className="flex flex-col items-center gap-4 py-16 text-center">
          <IconeGota tamanho={72} className="animate-pulso-gota" />
          <p className="text-lg font-semibold text-slate-700">Lendo sensor…</p>
          <p className="text-sm text-slate-500">
            Mergulhando a sonda e medindo os parâmetros da água.
          </p>
        </Card>
      )}
    </div>
  )
}

const OPCOES_DEMO: { valor: Perfil; rotulo: string; emoji: string }[] = [
  { valor: 'aleatorio', rotulo: 'Realista', emoji: '🎲' },
  { valor: 'bom', rotulo: 'Boa', emoji: '🟢' },
  { valor: 'ruim', rotulo: 'Atenção', emoji: '🟡' },
  { valor: 'critico', rotulo: 'Imprópria', emoji: '🔴' },
]

/** Modo demonstração: deixa escolher o resultado do sensor (para apresentações). */
function SeletorDemo({
  perfil,
  onMudar,
}: {
  perfil: Perfil
  onMudar: (p: Perfil) => void
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
      <p className="mb-1 text-sm font-semibold text-slate-600">
        Modo demonstração
      </p>
      <p className="mb-2 text-xs text-slate-500">
        Escolha o resultado para criar marcadores de qualquer cor no mapa.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {OPCOES_DEMO.map((o) => (
          <button
            key={o.valor}
            onClick={() => onMudar(o.valor)}
            className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${
              perfil === o.valor
                ? 'border-marca bg-marca-claro text-marca-escuro'
                : 'border-slate-200 bg-white text-slate-600 hover:border-marca'
            }`}
          >
            {o.emoji} {o.rotulo}
          </button>
        ))}
      </div>
    </div>
  )
}
