// Indicador de estado da água. Comunica risco por TRÊS canais redundantes —
// cor, ícone e texto — para daltônicos e leitores de tela (princípio 5).

import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'
import type { Estado } from '../types'
import { VISUAL_ESTADO } from '../lib/estadoVisual'

const ICONE: Record<Estado, typeof CheckCircle2> = {
  verde: CheckCircle2,
  amarelo: AlertTriangle,
  vermelho: XCircle,
}

interface Props {
  estado: Estado
  tamanho?: 'sm' | 'md' | 'lg'
  /** Mostra apenas o ícone+rótulo compacto (para popups/listas). */
  compacto?: boolean
  className?: string
}

const DIM = {
  sm: { icone: 16, texto: 'text-sm', pad: 'px-2 py-0.5' },
  md: { icone: 22, texto: 'text-base', pad: 'px-3 py-1' },
  lg: { icone: 40, texto: 'text-xl', pad: 'px-4 py-2' },
}

export function SemaforoAgua({ estado, tamanho = 'md', compacto, className }: Props) {
  const v = VISUAL_ESTADO[estado]
  const Icone = ICONE[estado]
  const dim = DIM[tamanho]

  return (
    <span
      role="status"
      aria-label={`Qualidade da água: ${v.rotulo}. ${v.descricao}`}
      className={`inline-flex items-center gap-2 rounded-full border font-semibold ${v.fundo} ${v.texto} ${v.borda} ${dim.pad} ${dim.texto} ${className ?? ''}`}
    >
      <Icone size={dim.icone} aria-hidden="true" />
      <span>{v.rotulo}</span>
      {!compacto && tamanho === 'lg' && (
        <span className="font-normal opacity-80">— {v.descricao}</span>
      )}
    </span>
  )
}
