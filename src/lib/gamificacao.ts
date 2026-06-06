// Regras de gamificação (Funcionalidade 5): pontos, catálogo de selos e
// avaliação de conquistas. Lógica de negócio fora da UI.

import type { Selo, Usuario } from '../types'

/** Pontos por ação (ajustável). */
export const PONTOS = {
  testePublicado: 10,
  compartilhar: 5,
  confirmarAlerta: 20,
} as const

/** Catálogo de selos. `criterio` recebe o nº de testes e se confirmou alerta. */
interface DefinicaoSelo {
  id: string
  nome: string
  descricao: string
  icone: string // nome do ícone lucide-react
  criterio: (ctx: { totalTestes: number; confirmouAlerta: boolean }) => boolean
}

export const CATALOGO_SELOS: DefinicaoSelo[] = [
  {
    id: 'primeira-gota',
    nome: 'Primeira Gota',
    descricao: 'Fez o seu primeiro teste de água.',
    icone: 'Droplet',
    criterio: ({ totalTestes }) => totalTestes >= 1,
  },
  {
    id: 'sentinela',
    nome: 'Sentinela da Comunidade',
    descricao: 'Publicou 10 testes de qualidade da água.',
    icone: 'ShieldCheck',
    criterio: ({ totalTestes }) => totalTestes >= 10,
  },
  {
    id: 'guardia',
    nome: 'Guardiã da Água',
    descricao: 'Publicou 50 testes e virou referência na comunidade.',
    icone: 'Award',
    criterio: ({ totalTestes }) => totalTestes >= 50,
  },
  {
    id: 'olho-de-aguia',
    nome: 'Olho de Águia',
    descricao: 'Confirmou um alerta de risco na sua região.',
    icone: 'Eye',
    criterio: ({ confirmouAlerta }) => confirmouAlerta,
  },
]

/** Cria um Selo (sem data de conquista) a partir do catálogo. */
export function seloDoCatalogo(id: string): Selo {
  const def = CATALOGO_SELOS.find((s) => s.id === id)
  if (!def) throw new Error(`Selo desconhecido: ${id}`)
  return {
    id: def.id,
    nome: def.nome,
    descricao: def.descricao,
    icone: def.icone,
  }
}

/**
 * Recalcula os selos conquistados pelo usuário. Mantém datas já registradas e
 * carimba `conquistadoEm` nos selos novos. Retorna os selos atualizados e a
 * lista de selos recém-desbloqueados (para feedback na UI).
 */
export function avaliarSelos(
  usuario: Usuario,
  ctx: { totalTestes: number; confirmouAlerta: boolean },
  agoraIso: string,
): { selos: Selo[]; novos: Selo[] } {
  const jaConquistados = new Map(usuario.selos.map((s) => [s.id, s]))
  const selos: Selo[] = []
  const novos: Selo[] = []

  for (const def of CATALOGO_SELOS) {
    const existente = jaConquistados.get(def.id)
    if (existente?.conquistadoEm) {
      selos.push(existente)
      continue
    }
    if (def.criterio(ctx)) {
      const conquistado: Selo = { ...seloDoCatalogo(def.id), conquistadoEm: agoraIso }
      selos.push(conquistado)
      novos.push(conquistado)
    }
  }

  return { selos, novos }
}

/** Próximos selos ainda não conquistados, para mostrar metas no perfil. */
export function proximosSelos(usuario: Usuario): Selo[] {
  const conquistados = new Set(
    usuario.selos.filter((s) => s.conquistadoEm).map((s) => s.id),
  )
  return CATALOGO_SELOS.filter((d) => !conquistados.has(d.id)).map((d) =>
    seloDoCatalogo(d.id),
  )
}
