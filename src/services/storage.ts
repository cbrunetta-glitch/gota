// Persistência do protótipo via localStorage. Carrega o seed na primeira
// execução; depois lê/grava o snapshot inteiro. Inclui "resetar protótipo"
// para apresentações.

import type { DadosGota } from '../types'
import { gerarSeed } from './seedData'

const CHAVE = 'gota:dados'
const VERSAO = 1

/**
 * Carrega o snapshot do localStorage. Se não houver (ou se a versão mudou),
 * gera o seed e o persiste.
 */
export function carregar(): DadosGota {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (bruto) {
      const dados = JSON.parse(bruto) as DadosGota
      if (dados.versao === VERSAO) return dados
    }
  } catch {
    // localStorage indisponível ou JSON corrompido — cai no seed.
  }
  const seed = gerarSeed(VERSAO)
  salvar(seed)
  return seed
}

/** Grava o snapshot inteiro. Chamado pelo store a cada mudança. */
export function salvar(dados: DadosGota): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados))
  } catch {
    // Em modo anônimo/cheio, segue só em memória — protótipo não quebra.
  }
}

/** Limpa tudo e recarrega o seed. Útil em demos para investidores. */
export function resetar(): DadosGota {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    /* ignora */
  }
  const seed = gerarSeed(VERSAO)
  salvar(seed)
  return seed
}
