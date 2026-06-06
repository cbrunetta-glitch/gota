// Converte uma LeituraSensor em estado do semáforo (verde/amarelo/vermelho).
// Faixas inspiradas na Portaria GM/MS nº 888/2021 — SIMPLIFICADAS para o
// protótipo, não usar para decisões reais. Ver docs/MODELO_DE_DADOS.md.

import type { Estado, LeituraSensor, ParametroId } from '../types'

export interface Classificacao {
  estado: Estado
  parametrosForaDoIdeal: ParametroId[]
}

/** Rótulos legíveis dos parâmetros, para UI e dicas de tratamento. */
export const ROTULO_PARAMETRO: Record<ParametroId, string> = {
  ph: 'pH',
  turbidez: 'Turbidez',
  cloroResidual: 'Cloro residual',
  tds: 'Sólidos dissolvidos (TDS)',
  microbiologico: 'Microbiológico',
}

export const UNIDADE_PARAMETRO: Record<ParametroId, string> = {
  ph: '',
  turbidez: 'NTU',
  cloroResidual: 'mg/L',
  tds: 'mg/L',
  microbiologico: '',
}

// "pior" estado vence: vermelho > amarelo > verde.
const SEVERIDADE: Record<Estado, number> = { verde: 0, amarelo: 1, vermelho: 2 }

function pior(a: Estado, b: Estado): Estado {
  return SEVERIDADE[a] >= SEVERIDADE[b] ? a : b
}

function classificarPh(ph: number): Estado {
  if (ph < 6.0 || ph > 9.0) return 'vermelho'
  if (ph < 6.5 || ph > 8.5) return 'amarelo'
  return 'verde'
}

function classificarTurbidez(ntu: number): Estado {
  if (ntu > 5) return 'vermelho'
  if (ntu > 1) return 'amarelo'
  return 'verde'
}

function classificarCloro(mgL: number): Estado {
  if (mgL < 0.1 || mgL > 5.0) return 'vermelho'
  if (mgL < 0.2 || mgL > 2.0) return 'amarelo'
  return 'verde'
}

function classificarTds(mgL: number): Estado {
  if (mgL > 1000) return 'vermelho'
  if (mgL > 500) return 'amarelo'
  return 'verde'
}

function classificarMicro(m: LeituraSensor['microbiologico']): Estado {
  // Microbiológico presente força vermelho — é o de maior gravidade à saúde.
  if (m === 'presente') return 'vermelho'
  if (m === 'suspeito') return 'amarelo'
  return 'verde'
}

export function classificar(leitura: LeituraSensor): Classificacao {
  const porParametro: Record<ParametroId, Estado> = {
    ph: classificarPh(leitura.ph),
    turbidez: classificarTurbidez(leitura.turbidez),
    cloroResidual: classificarCloro(leitura.cloroResidual),
    tds: classificarTds(leitura.tds),
    microbiologico: classificarMicro(leitura.microbiologico),
  }

  let estado: Estado = 'verde'
  const parametrosForaDoIdeal: ParametroId[] = []

  for (const id of Object.keys(porParametro) as ParametroId[]) {
    const e = porParametro[id]
    estado = pior(estado, e)
    if (e !== 'verde') parametrosForaDoIdeal.push(id)
  }

  return { estado, parametrosForaDoIdeal }
}

/** Estado de um único parâmetro — útil para colorir células individuais. */
export function estadoDoParametro(
  id: ParametroId,
  leitura: LeituraSensor,
): Estado {
  switch (id) {
    case 'ph':
      return classificarPh(leitura.ph)
    case 'turbidez':
      return classificarTurbidez(leitura.turbidez)
    case 'cloroResidual':
      return classificarCloro(leitura.cloroResidual)
    case 'tds':
      return classificarTds(leitura.tds)
    case 'microbiologico':
      return classificarMicro(leitura.microbiologico)
  }
}
