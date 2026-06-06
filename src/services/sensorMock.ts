// Sensor simulado: única fonte de leituras do protótipo. Nenhum componente deve
// inventar números — todos passam por aqui. Ver docs/MODELO_DE_DADOS.md.

import type { LeituraSensor, Microbiologico } from '../types'

export type Perfil = 'bom' | 'aleatorio' | 'ruim' | 'critico'

/** Número aleatório dentro de uma faixa [min, max]. */
function entre(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function arredondar(valor: number, casas = 2): number {
  const f = 10 ** casas
  return Math.round(valor * f) / f
}

/** Escolhe um item conforme pesos (ex.: 70% verde, 20% amarelo, 10% vermelho). */
function escolherComPeso<T>(opcoes: Array<[T, number]>): T {
  const total = opcoes.reduce((s, [, p]) => s + p, 0)
  let r = Math.random() * total
  for (const [item, peso] of opcoes) {
    r -= peso
    if (r <= 0) return item
  }
  return opcoes[opcoes.length - 1][0]
}

/**
 * Gera uma leitura plausível para o perfil pedido.
 * - `bom`: tudo em faixa ideal (verde).
 * - `aleatorio`: maioria verde (~70%), com minoria amarelo/vermelho — para o
 *   mapa parecer uma cidade real, não um caos.
 * - `ruim`: puxa 1–2 parâmetros para amarelo.
 * - `critico`: simula contaminação (turbidez alta + microbiológico presente),
 *   usado pelo botão "simular enchente/cano rompido".
 */
export function gerarLeitura(perfil: Perfil = 'aleatorio'): LeituraSensor {
  const temperatura = arredondar(entre(22, 30), 1) // informativa

  if (perfil === 'bom') {
    return {
      ph: arredondar(entre(6.8, 8.2), 2),
      turbidez: arredondar(entre(0.1, 0.9), 2),
      cloroResidual: arredondar(entre(0.4, 1.6), 2),
      tds: Math.round(entre(120, 420)),
      temperatura,
      microbiologico: 'ausente',
    }
  }

  if (perfil === 'critico') {
    return {
      ph: arredondar(escolherComPeso([[entre(5.0, 5.8), 1], [entre(9.2, 9.8), 1]]), 2),
      turbidez: arredondar(entre(7, 25), 2),
      cloroResidual: arredondar(entre(0, 0.08), 2),
      tds: Math.round(entre(1100, 1900)),
      temperatura,
      microbiologico: 'presente',
    }
  }

  if (perfil === 'ruim') {
    // Base boa, com 1–2 parâmetros rebaixados para amarelo.
    const base = gerarLeitura('bom')
    const quais = escolherComPeso<('turbidez' | 'cloro' | 'ph' | 'tds')[]>([
      [['turbidez'], 3],
      [['cloro'], 2],
      [['ph'], 1],
      [['turbidez', 'tds'], 2],
      [['ph', 'cloro'], 1],
    ])
    if (quais.includes('turbidez')) base.turbidez = arredondar(entre(1.6, 4.5), 2)
    if (quais.includes('cloro')) base.cloroResidual = arredondar(entre(0.1, 0.18), 2)
    if (quais.includes('ph')) base.ph = arredondar(entre(8.6, 8.95), 2)
    if (quais.includes('tds')) base.tds = Math.round(entre(560, 950))
    base.microbiologico = escolherComPeso<Microbiologico>([
      ['ausente', 7],
      ['suspeito', 3],
    ])
    return base
  }

  // perfil 'aleatorio': sorteia um estado-alvo com distribuição realista.
  const alvo = escolherComPeso<Perfil>([
    ['bom', 70],
    ['ruim', 22],
    ['critico', 8],
  ])
  return gerarLeitura(alvo)
}

/**
 * Varia uma leitura suavemente a partir de uma base (continuidade temporal):
 * pequenos deltas dentro das faixas, sem saltos absurdos. Usado para montar
 * séries históricas coerentes no seed.
 */
export function variarLeitura(base: LeituraSensor): LeituraSensor {
  const jitter = (v: number, amplitude: number) =>
    v + entre(-amplitude, amplitude)

  return {
    ph: arredondar(Math.min(9.5, Math.max(5.5, jitter(base.ph, 0.15))), 2),
    turbidez: arredondar(Math.max(0.05, jitter(base.turbidez, 0.25)), 2),
    cloroResidual: arredondar(Math.max(0, jitter(base.cloroResidual, 0.12)), 2),
    tds: Math.round(Math.max(50, jitter(base.tds, 40))),
    temperatura: arredondar(jitter(base.temperatura, 0.8), 1),
    microbiologico: base.microbiologico,
  }
}
