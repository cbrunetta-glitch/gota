// Configuração visual e textual de cada estado do semáforo. Centraliza rótulos
// e classes para garantir consistência e acessibilidade (cor SEMPRE acompanha
// texto + ícone). Os ícones em si são resolvidos no componente SemaforoAgua.

import type { Estado, TipoFonte } from '../types'

interface VisualEstado {
  rotulo: string // texto curto (badge)
  descricao: string // frase explicativa
  emoji: string // reforço redundante (acessibilidade simples)
  texto: string // classe de cor do texto
  fundo: string // classe de fundo suave
  borda: string // classe de borda
  solido: string // classe de fundo sólido (chips/botões)
  hex: string // cor pura (mapa/recharts)
}

export const VISUAL_ESTADO: Record<Estado, VisualEstado> = {
  verde: {
    rotulo: 'Própria',
    descricao: 'Água dentro dos parâmetros de potabilidade.',
    emoji: '🟢',
    texto: 'text-agua-verde',
    fundo: 'bg-agua-verde-claro',
    borda: 'border-agua-verde',
    solido: 'bg-agua-verde text-white',
    hex: '#16a34a',
  },
  amarelo: {
    rotulo: 'Atenção',
    descricao: 'Algum parâmetro fora do ideal, vale atenção.',
    emoji: '🟡',
    texto: 'text-agua-amarelo',
    fundo: 'bg-agua-amarelo-claro',
    borda: 'border-agua-amarelo',
    solido: 'bg-agua-amarelo text-white',
    hex: '#ca8a04',
  },
  vermelho: {
    rotulo: 'Imprópria',
    descricao: 'Imprópria para consumo, com risco à saúde.',
    emoji: '🔴',
    texto: 'text-agua-vermelho',
    fundo: 'bg-agua-vermelho-claro',
    borda: 'border-agua-vermelho',
    solido: 'bg-agua-vermelho text-white',
    hex: '#dc2626',
  },
}

export const ROTULO_FONTE: Record<TipoFonte, string> = {
  torneira: 'Torneira',
  poco: 'Poço',
  rio: 'Rio',
  caixa_dagua: 'Caixa d’água',
  escola: 'Escola',
  outro: 'Outro',
}

/** Ícone (lucide) sugerido por tipo de fonte. */
export const ICONE_FONTE: Record<TipoFonte, string> = {
  torneira: 'Droplets',
  poco: 'CircleDashed',
  rio: 'Waves',
  caixa_dagua: 'Container',
  escola: 'School',
  outro: 'MapPin',
}
