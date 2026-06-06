// Formatação de datas/horas em pt-BR e utilidades de busca no estado.

import type { Ponto, Teste } from '../types'

export function formatarDataHora(iso: string): string {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatarData(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

/** Tempo relativo simples ("há 2 h", "há 3 dias"). */
export function tempoRelativo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime()
  const min = Math.round(ms / 60000)
  if (min < 1) return 'agora há pouco'
  if (min < 60) return `há ${min} min`
  const h = Math.round(min / 60)
  if (h < 24) return `há ${h} h`
  const d = Math.round(h / 24)
  return `há ${d} ${d === 1 ? 'dia' : 'dias'}`
}

/** Encontra um teste pelo id, varrendo todos os pontos. */
export function acharTeste(pontos: Ponto[], testeId: string): Teste | undefined {
  for (const p of pontos) {
    const t = p.testes.find((x) => x.id === testeId)
    if (t) return t
  }
  return undefined
}

/** Ponto que contém um dado teste. */
export function pontoDoTeste(
  pontos: Ponto[],
  testeId: string,
): Ponto | undefined {
  return pontos.find((p) => p.testes.some((t) => t.id === testeId))
}
