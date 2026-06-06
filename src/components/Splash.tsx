// Tela de abertura (splash) exibida ao abrir o app: logo grande da marca com
// entrada suave e escalonada, depois some revelando a aplicação.

import { useEffect, useState } from 'react'
import { IconeGota } from './LogoGota'

export function Splash({ aoTerminar }: { aoTerminar: () => void }) {
  const [saindo, setSaindo] = useState(false)

  useEffect(() => {
    // Mostra o logo por ~2 s, depois inicia o fade e desmonta.
    const t1 = setTimeout(() => setSaindo(true), 2000)
    const t2 = setTimeout(aoTerminar, 2500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [aoTerminar])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-marca-claro via-white to-white transition-opacity duration-500 ${
        saindo ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-label="Carregando o aplicativo Gota"
    >
      {/* Gota com entrada + flutuação contínua */}
      <div className="animate-surgir">
        <IconeGota tamanho={140} className="animate-pulso-gota drop-shadow-lg" />
      </div>

      <p
        className="animate-surgir mt-6 font-marca text-5xl font-bold lowercase tracking-tight text-marca-escuro"
        style={{ animationDelay: '0.15s' }}
      >
        gota
      </p>
      <div
        className="animate-surgir mt-1 h-0.5 w-12 rounded-full bg-marca-topo"
        style={{ animationDelay: '0.25s' }}
        aria-hidden="true"
      />
      <p
        className="animate-surgir mt-3 text-xs font-medium uppercase tracking-widest text-marca"
        style={{ animationDelay: '0.35s' }}
      >
        Monitoramento de qualidade de água
      </p>

      {/* Pontinhos de carregando */}
      <div
        className="animate-surgir mt-8 flex gap-1.5"
        style={{ animationDelay: '0.5s' }}
        aria-hidden="true"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-ponto h-2 w-2 rounded-full bg-marca"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  )
}
