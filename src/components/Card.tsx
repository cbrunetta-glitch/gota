// Contêiner visual padrão (cartão branco com borda suave).

import type { HTMLAttributes, ReactNode } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function Card({ children, className, ...rest }: Props) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${className ?? ''}`}
      {...rest}
    >
      {children}
    </div>
  )
}
