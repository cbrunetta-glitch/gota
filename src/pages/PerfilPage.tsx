// Funcionalidade 5 — Perfil: pontos, selos conquistados, próximos selos e
// botão de "resetar protótipo" (útil em demonstrações).

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, RotateCcw, Lock, Info, ChevronRight } from 'lucide-react'
import { useGotaStore } from '../store/useGotaStore'
import { proximosSelos } from '../lib/gamificacao'
import { formatarData } from '../lib/formato'
import { Card } from '../components/Card'
import { Botao } from '../components/Botao'
import { Icone } from '../components/Icone'

export function PerfilPage() {
  const usuario = useGotaStore((s) => s.usuario)
  const pontos = useGotaStore((s) => s.pontos)
  const resetar = useGotaStore((s) => s.resetarPrototipo)

  const [confirmandoReset, setConfirmandoReset] = useState(false)

  const totalTestes = pontos.reduce(
    (acc, p) => acc + p.testes.filter((t) => t.autorId === usuario.id).length,
    0,
  )
  const conquistados = usuario.selos.filter((s) => s.conquistadoEm)
  const proximos = proximosSelos(usuario)

  return (
    <div className="space-y-4 p-4">
      {/* Cabeçalho do perfil */}
      <Card className="flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-marca-claro text-marca">
          <User size={32} />
        </span>
        <div>
          <h2 className="text-xl font-bold text-slate-800">{usuario.nome}</h2>
          <p className="text-sm text-slate-500">
            {usuario.pontos} pontos • {totalTestes} testes feitos
          </p>
        </div>
      </Card>

      {/* Selos conquistados */}
      <section>
        <h3 className="mb-2 font-bold text-slate-800">Selos conquistados</h3>
        {conquistados.length === 0 ? (
          <Card>
            <p className="text-sm text-slate-500">
              Você ainda não conquistou selos. Faça seu primeiro teste para ganhar
              o selo <strong>Primeira Gota</strong>!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {conquistados.map((s) => (
              <Card key={s.id} className="space-y-1 border-amber-200 bg-amber-50">
                <Icone nome={s.icone} className="text-amber-500" size={28} />
                <p className="font-bold text-slate-800">{s.nome}</p>
                <p className="text-xs text-slate-500">{s.descricao}</p>
                {s.conquistadoEm && (
                  <p className="text-[10px] text-slate-400">
                    em {formatarData(s.conquistadoEm)}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Próximos selos */}
      {proximos.length > 0 && (
        <section>
          <h3 className="mb-2 font-bold text-slate-800">Próximos selos</h3>
          <div className="grid grid-cols-2 gap-3">
            {proximos.map((s) => (
              <Card key={s.id} className="space-y-1 opacity-70">
                <div className="flex items-center gap-1 text-slate-400">
                  <Lock size={14} />
                  <Icone nome={s.icone} size={20} />
                </div>
                <p className="font-bold text-slate-700">{s.nome}</p>
                <p className="text-xs text-slate-500">{s.descricao}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Sobre o projeto */}
      <Link to="/sobre" className="block">
        <Card className="flex items-center gap-3 transition hover:border-marca">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-marca-claro text-marca">
            <Info size={20} />
          </span>
          <div className="flex-1">
            <p className="font-bold text-slate-800">Sobre o projeto</p>
            <p className="text-xs text-slate-500">
              A história do Gota e de quem criou
            </p>
          </div>
          <ChevronRight size={20} className="text-slate-400" />
        </Card>
      </Link>

      {/* Resetar protótipo */}
      <Card className="space-y-2">
        <h3 className="font-bold text-slate-800">Protótipo</h3>
        <p className="text-sm text-slate-500">
          Recarrega os dados de demonstração e limpa o que foi feito nesta sessão.
        </p>
        {confirmandoReset ? (
          <div className="flex gap-2">
            <Botao
              variante="perigo"
              icone={<RotateCcw size={16} />}
              onClick={() => {
                resetar()
                setConfirmandoReset(false)
              }}
            >
              Confirmar reset
            </Botao>
            <Botao variante="fantasma" onClick={() => setConfirmandoReset(false)}>
              Cancelar
            </Botao>
          </div>
        ) : (
          <Botao
            variante="secundario"
            icone={<RotateCcw size={16} />}
            onClick={() => setConfirmandoReset(true)}
          >
            Resetar protótipo
          </Botao>
        )}
      </Card>
    </div>
  )
}
