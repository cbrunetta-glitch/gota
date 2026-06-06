// Casca do app: cabeçalho com a marca + barra de navegação inferior fixa
// (mobile-first). O conteúdo das rotas entra no <Outlet />.

import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Map, Bell, Trophy, User, Plus, Info } from 'lucide-react'
import { useGotaStore } from '../store/useGotaStore'
import { LogoGota } from './LogoGota'

const ITENS = [
  { para: '/', rotulo: 'Mapa', Icone: Map, fim: true },
  { para: '/alertas', rotulo: 'Alertas', Icone: Bell },
  { para: '/ranking', rotulo: 'Ranking', Icone: Trophy },
  { para: '/perfil', rotulo: 'Perfil', Icone: User },
]

export function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const alertasNaoLidos = useGotaStore((s) =>
    s.alertas.filter((a) => !a.lido).length,
  )

  // O ícone (i) abre a tela "Sobre"; se já estiver aberta, fecha (volta à tela
  // anterior, ou ao início se a Sobre foi a primeira página carregada).
  const naSobre = location.pathname === '/sobre'
  function alternarSobre() {
    if (!naSobre) {
      navigate('/sobre')
    } else if (location.key === 'default') {
      navigate('/')
    } else {
      navigate(-1)
    }
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-slate-50">
      {/* Cabeçalho com a identidade visual da marca */}
      <header className="sticky top-0 z-20 flex items-center border-b border-slate-200 bg-white px-4 py-2.5">
        <h1 className="sr-only">Gota: monitoramento de qualidade de água</h1>
        <LogoGota tamanho={34} />
        <button
          onClick={alternarSobre}
          aria-label={naSobre ? 'Fechar' : 'Sobre o projeto'}
          aria-pressed={naSobre}
          className={`ml-auto flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-slate-100 ${
            naSobre ? 'bg-marca-claro text-marca' : 'text-slate-400 hover:text-marca'
          }`}
        >
          <Info size={22} />
        </button>
      </header>

      {/* Conteúdo */}
      <main className="flex-1 pb-24">
        <Outlet />
      </main>

      {/* Botão flutuante central "Fazer novo teste" */}
      <button
        onClick={() => navigate('/teste')}
        className="fixed bottom-14 left-1/2 z-30 flex h-16 w-16 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-marca text-white shadow-lg ring-4 ring-slate-50 transition hover:bg-marca-escuro"
        aria-label="Fazer novo teste"
      >
        <Plus size={30} />
      </button>

      {/* Navegação inferior */}
      <nav className="fixed bottom-0 left-1/2 z-20 flex w-full max-w-md -translate-x-1/2 items-stretch justify-between border-t border-slate-200 bg-white px-2">
        {ITENS.slice(0, 2).map((it) => (
          <ItemNav key={it.para} {...it} badge={it.para === '/alertas' ? alertasNaoLidos : 0} />
        ))}
        <div className="w-16" aria-hidden="true" /> {/* espaço do botão central */}
        {ITENS.slice(2).map((it) => (
          <ItemNav key={it.para} {...it} />
        ))}
      </nav>
    </div>
  )
}

function ItemNav({
  para,
  rotulo,
  Icone,
  fim,
  badge = 0,
}: {
  para: string
  rotulo: string
  Icone: typeof Map
  fim?: boolean
  badge?: number
}) {
  return (
    <NavLink
      to={para}
      end={fim}
      className={({ isActive }) =>
        `relative flex flex-1 flex-col items-center gap-0.5 py-2 text-xs ${
          isActive ? 'text-marca' : 'text-slate-400'
        }`
      }
    >
      <Icone size={22} aria-hidden="true" />
      <span>{rotulo}</span>
      {badge > 0 && (
        <span className="absolute right-3 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-agua-vermelho px-1 text-[10px] font-bold text-white">
          {badge}
        </span>
      )}
    </NavLink>
  )
}
