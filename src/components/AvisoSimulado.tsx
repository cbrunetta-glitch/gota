// Aviso obrigatório (CLAUDE.md §8): presente em toda tela com resultado de água.
// Discreto e permanente.

import { Info } from 'lucide-react'

export function AvisoSimulado({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={`flex items-start gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 ${className ?? ''}`}
    >
      <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>
        Protótipo com dados simulados — não use para decisões reais sobre consumo
        de água.
      </span>
    </p>
  )
}
