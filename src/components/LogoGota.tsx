// Identidade visual da marca "gota". Reúne o ícone da gota (com gradiente e a
// onda branca) e o wordmark em serifa azul-marinho com a tagline.

import { gotaSvg } from '../lib/logoSvg'

/** Apenas o ícone da gota. */
export function IconeGota({
  tamanho = 32,
  contorno = false,
  className,
}: {
  tamanho?: number
  contorno?: boolean
  className?: string
}) {
  const altura = Math.round((tamanho * 80) / 64)
  return (
    <span
      className={`inline-block ${className ?? ''}`}
      aria-hidden="true"
      // O SVG é gerado por nós (sem entrada do usuário) — uso seguro.
      dangerouslySetInnerHTML={{ __html: gotaSvg(tamanho, altura, { contorno }) }}
    />
  )
}

/** Lockup completo: ícone + wordmark "gota" + tagline opcional. */
export function LogoGota({
  tamanho = 36,
  comTagline = true,
}: {
  tamanho?: number
  comTagline?: boolean
}) {
  return (
    <div className="flex items-center gap-2">
      <IconeGota tamanho={tamanho} />
      <div className="leading-none">
        <span className="font-marca text-2xl font-bold lowercase tracking-tight text-marca-escuro">
          gota
        </span>
        {comTagline && (
          <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-marca">
            Monitoramento de qualidade de água
          </p>
        )}
      </div>
    </div>
  )
}
