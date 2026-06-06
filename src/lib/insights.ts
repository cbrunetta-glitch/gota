// Insights textuais automáticos para a página do ponto (Funcionalidade 4).
// Detecta quedas de qualidade e correlação com as "chuvas" plantadas no seed.

import type { Estado, Ponto } from '../types'
import { testesOrdenados } from './pontos'
import { DIAS_DE_CHUVA } from '../services/seedData'

const SEVERIDADE: Record<Estado, number> = { verde: 0, amarelo: 1, vermelho: 2 }
const UM_DIA = 86_400_000

/** Datas aproximadas das chuvas (relativas a agora), para cruzar com as quedas. */
function datasDeChuva(): number[] {
  const agora = Date.now()
  return DIAS_DE_CHUVA.map((d) => agora - d * UM_DIA)
}

/**
 * Gera frases de insight sobre o histórico de um ponto, dentro da janela de
 * `dias`. Sempre tenta retornar ao menos uma frase útil.
 */
export function gerarInsights(ponto: Ponto, dias: number | 'todos'): string[] {
  const corte =
    dias === 'todos' ? 0 : Date.now() - dias * UM_DIA
  const testes = testesOrdenados(ponto).filter(
    (t) => +new Date(t.criadoEm) >= corte,
  )

  if (testes.length === 0) return ['Sem testes neste período.']
  if (testes.length === 1) {
    return ['Apenas um teste no período, ainda sem tendência para comparar.']
  }

  const chuvas = datasDeChuva()
  let quedas = 0
  let quedasAposChuva = 0

  for (let i = 1; i < testes.length; i++) {
    const anterior = testes[i - 1]
    const atual = testes[i]
    if (SEVERIDADE[atual.estado] > SEVERIDADE[anterior.estado]) {
      quedas++
      const t = +new Date(atual.criadoEm)
      const apos = chuvas.some((c) => t - c >= 0 && t - c <= 3 * UM_DIA)
      if (apos) quedasAposChuva++
    }
  }

  const insights: string[] = []

  if (quedas === 0) {
    insights.push('Qualidade estável no período, sem quedas registradas. 👍')
  } else {
    insights.push(
      `${quedas} queda(s) de qualidade detectada(s) no período.`,
    )
  }

  if (quedasAposChuva > 0) {
    insights.push(
      `${quedasAposChuva} dessas quedas aconteceram poucos dias após chuvas, ` +
        'o que sugere uma relação entre a chuva e a piora da água neste ponto.',
    )
  }

  // Estado atual vs. início do período.
  const inicio = testes[0].estado
  const fim = testes[testes.length - 1].estado
  if (SEVERIDADE[fim] < SEVERIDADE[inicio]) {
    insights.push('A água melhorou em relação ao início do período.')
  } else if (SEVERIDADE[fim] > SEVERIDADE[inicio]) {
    insights.push('A água piorou em relação ao início do período.')
  }

  return insights
}
