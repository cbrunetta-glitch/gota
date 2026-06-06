// Conteúdo educativo de tratamento caseiro (Funcionalidade 3). As dicas são
// selecionadas conforme o problema detectado. NÃO substitui orientação oficial —
// em emergência, procurar vigilância sanitária / Defesa Civil.

import type { Estado, ParametroId } from '../../types'

export interface Dica {
  id: string
  titulo: string
  icone: string // nome lucide-react
  resumo: string
  passos: string[]
  observacao?: string
  /** Decide se a dica é relevante para o problema detectado. */
  relevante: (params: ParametroId[], estado: Estado) => boolean
}

const temMicro = (p: ParametroId[]) => p.includes('microbiologico')
const temTurbidez = (p: ParametroId[]) => p.includes('turbidez')

export const DICAS: Dica[] = [
  {
    id: 'fervura',
    titulo: 'Fervura',
    icone: 'Flame',
    resumo: 'A forma mais segura de eliminar micro-organismos em casa.',
    passos: [
      'Coe a água em um pano limpo se houver sujeira visível.',
      'Leve ao fogo até a fervura plena (borbulhando).',
      'Mantenha fervendo por pelo menos 1 minuto (3 minutos em altitudes elevadas).',
      'Deixe esfriar tampada e guarde em recipiente limpo e fechado.',
    ],
    observacao: 'A fervura não remove turbidez nem produtos químicos. Por isso, combine com filtragem se a água estiver suja.',
    // Suspeita microbiológica é o caso clássico; em vermelho, sempre indicar.
    relevante: (p, estado) => temMicro(p) || estado === 'vermelho',
  },
  {
    id: 'cloracao',
    titulo: 'Cloração com água sanitária',
    icone: 'FlaskConical',
    resumo: 'Desinfecção com hipoclorito de sódio sem perfume nem aditivos.',
    passos: [
      'Use água sanitária comum (hipoclorito de sódio), SEM perfume ou aditivos.',
      'Para concentração de 2,5%: cerca de 2 gotas por litro de água.',
      'Misture bem e aguarde no mínimo 30 minutos antes de consumir.',
      'Confira sempre a concentração indicada no rótulo do produto.',
    ],
    observacao: 'A dosagem varia com a concentração do produto, então leia o rótulo. Na dúvida, prefira a fervura.',
    relevante: (p, estado) => temMicro(p) || estado === 'vermelho',
  },
  {
    id: 'filtro-pet',
    titulo: 'Filtro improvisado (garrafa PET)',
    icone: 'Filter',
    resumo: 'Reduz turbidez e partículas, mas não desinfeta.',
    passos: [
      'Corte o fundo de uma garrafa PET e vire-a de cabeça para baixo.',
      'Monte as camadas, de baixo para cima: tecido/algodão, areia fina, areia grossa, carvão e cascalho.',
      'Despeje a água lentamente por cima e recolha embaixo.',
      'Repita se a água ainda sair turva.',
    ],
    observacao: 'Reduz partículas e turbidez, mas NÃO substitui a desinfecção contra micro-organismos. Ferva ou clore depois.',
    relevante: (p) => temTurbidez(p),
  },
  {
    id: 'sodis',
    titulo: 'SODIS (desinfecção solar)',
    icone: 'Sun',
    resumo: 'Sol forte desinfeta água transparente em garrafa PET.',
    passos: [
      'Use garrafa PET transparente e limpa (sem rótulo).',
      'Encha com água o mais límpida possível (filtre antes se estiver turva).',
      'Deixe deitada exposta ao sol forte por cerca de 6 horas.',
      'Em dias nublados, deixe por 2 dias.',
    ],
    observacao: 'Só funciona bem com água pouco turva. Para água barrenta, filtre antes.',
    // Útil contra micro-organismos quando a água está pouco turva.
    relevante: (p, estado) =>
      (temMicro(p) || estado === 'vermelho') && !temTurbidez(p),
  },
]

/** Dicas relevantes ao problema; se nenhuma casar, devolve as principais. */
export function dicasRelevantes(params: ParametroId[], estado: Estado): Dica[] {
  const filtradas = DICAS.filter((d) => d.relevante(params, estado))
  return filtradas.length > 0
    ? filtradas
    : DICAS.filter((d) => d.id === 'fervura' || d.id === 'filtro-pet')
}
