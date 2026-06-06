// Utilidades de domínio sobre pontos: estado atual, último teste e filtragem
// para o mapa. Lógica fora da UI.

import type { Estado, Ponto, Teste, TipoFonte } from '../types'

/** Teste mais recente de um ponto. */
export function ultimoTeste(ponto: Ponto): Teste | undefined {
  if (ponto.testes.length === 0) return undefined
  return ponto.testes.reduce((mais, t) =>
    new Date(t.criadoEm) > new Date(mais.criadoEm) ? t : mais,
  )
}

/** Testes ordenados do mais antigo para o mais recente. */
export function testesOrdenados(ponto: Ponto): Teste[] {
  return [...ponto.testes].sort(
    (a, b) => +new Date(a.criadoEm) - +new Date(b.criadoEm),
  )
}

export interface FiltrosMapa {
  estado: Estado | 'todos'
  dias: number | 'todos' // janela de tempo do último teste
  fonte: TipoFonte | 'todas'
}

export const FILTROS_PADRAO: FiltrosMapa = {
  estado: 'todos',
  dias: 'todos',
  fonte: 'todas',
}

/** Aplica os filtros, devolvendo pontos com seu último teste já calculado. */
export function filtrarPontos(
  pontos: Ponto[],
  filtros: FiltrosMapa,
): { ponto: Ponto; atual: Teste }[] {
  const agora = Date.now()
  const resultado: { ponto: Ponto; atual: Teste }[] = []

  for (const ponto of pontos) {
    const atual = ultimoTeste(ponto)
    if (!atual) continue
    if (filtros.estado !== 'todos' && atual.estado !== filtros.estado) continue
    if (filtros.fonte !== 'todas' && atual.fonte !== filtros.fonte) continue
    if (filtros.dias !== 'todos') {
      const idadeDias = (agora - +new Date(atual.criadoEm)) / 86_400_000
      if (idadeDias > filtros.dias) continue
    }
    resultado.push({ ponto, atual })
  }
  return resultado
}
