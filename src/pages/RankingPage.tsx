// Funcionalidade 5 — Ranking de pessoas e de escolas/instituições.

import { useState } from 'react'
import { Trophy, Users, School } from 'lucide-react'
import { useGotaStore } from '../store/useGotaStore'
import { Card } from '../components/Card'

type Aba = 'pessoas' | 'escolas'

export function RankingPage() {
  const usuarios = useGotaStore((s) => s.usuarios)
  const escolas = useGotaStore((s) => s.escolas)
  const [aba, setAba] = useState<Aba>('pessoas')

  const pessoas = [...usuarios].sort((a, b) => b.pontos - a.pontos)
  const instituicoes = [...escolas].sort((a, b) => b.pontos - a.pontos)

  return (
    <div className="space-y-4 p-4">
      <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
        <Trophy className="text-amber-500" /> Ranking
      </h2>

      <div className="flex rounded-xl bg-slate-100 p-1">
        <BotaoAba ativo={aba === 'pessoas'} onClick={() => setAba('pessoas')} icone={<Users size={16} />}>
          Pessoas
        </BotaoAba>
        <BotaoAba ativo={aba === 'escolas'} onClick={() => setAba('escolas')} icone={<School size={16} />}>
          Escolas
        </BotaoAba>
      </div>

      <Card className="divide-y divide-slate-100 p-0">
        {aba === 'pessoas'
          ? pessoas.map((u, i) => (
              <LinhaRanking
                key={u.id}
                posicao={i + 1}
                nome={u.nome}
                subtitulo={u.instituicao}
                pontos={u.pontos}
                destaque={u.ehUsuarioAtual}
              />
            ))
          : instituicoes.map((e, i) => (
              <LinhaRanking
                key={e.id}
                posicao={i + 1}
                nome={e.nome}
                subtitulo={`${e.totalTestes} testes`}
                pontos={e.pontos}
              />
            ))}
      </Card>
    </div>
  )
}

function BotaoAba({
  ativo,
  onClick,
  icone,
  children,
}: {
  ativo: boolean
  onClick: () => void
  icone: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition ${
        ativo ? 'bg-white text-marca-escuro shadow-sm' : 'text-slate-500'
      }`}
    >
      {icone}
      {children}
    </button>
  )
}

const MEDALHA = ['🥇', '🥈', '🥉']

function LinhaRanking({
  posicao,
  nome,
  subtitulo,
  pontos,
  destaque,
}: {
  posicao: number
  nome: string
  subtitulo?: string
  pontos: number
  destaque?: boolean
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 ${
        destaque ? 'bg-marca-claro' : ''
      }`}
    >
      <span className="w-7 text-center text-lg font-bold text-slate-400">
        {MEDALHA[posicao - 1] ?? posicao}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-slate-800">
          {nome} {destaque && <span className="text-xs text-marca">(você)</span>}
        </p>
        {subtitulo && <p className="truncate text-xs text-slate-400">{subtitulo}</p>}
      </div>
      <span className="font-bold text-marca-escuro">{pontos} pts</span>
    </div>
  )
}
