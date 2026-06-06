// Botão padrão do app. Mobile-first: alvos grandes, alto contraste.

import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variante = 'primario' | 'secundario' | 'perigo' | 'fantasma'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  bloco?: boolean // ocupa a largura toda
  icone?: ReactNode
}

const ESTILO: Record<Variante, string> = {
  primario: 'bg-marca text-white hover:bg-marca-escuro',
  secundario:
    'bg-white text-marca-escuro border border-marca hover:bg-marca-claro',
  perigo: 'bg-agua-vermelho text-white hover:brightness-95',
  fantasma: 'bg-transparent text-slate-700 hover:bg-slate-100',
}

export function Botao({
  variante = 'primario',
  bloco,
  icone,
  className,
  children,
  ...rest
}: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${ESTILO[variante]} ${bloco ? 'w-full' : ''} ${className ?? ''}`}
      {...rest}
    >
      {icone}
      {children}
    </button>
  )
}
