// Definição das rotas do app. Cada rota é uma página em src/pages.

import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Splash } from './components/Splash'
import { Layout } from './components/Layout'
import { MapaPage } from './pages/MapaPage'
import { NovoTestePage } from './pages/NovoTestePage'
import { ResultadoPage } from './pages/ResultadoPage'
import { PontoPage } from './pages/PontoPage'
import { AlertasPage } from './pages/AlertasPage'
import { RankingPage } from './pages/RankingPage'
import { PerfilPage } from './pages/PerfilPage'
import { DenunciaPage } from './pages/DenunciaPage'
import { SobrePage } from './pages/SobrePage'

export default function App() {
  const [mostrarSplash, setMostrarSplash] = useState(true)

  return (
    <>
      {mostrarSplash && <Splash aoTerminar={() => setMostrarSplash(false)} />}
      <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MapaPage />} />
        <Route path="/teste" element={<NovoTestePage />} />
        <Route path="/resultado/:testeId" element={<ResultadoPage />} />
        <Route path="/ponto/:pontoId" element={<PontoPage />} />
        <Route path="/alertas" element={<AlertasPage />} />
        <Route path="/ranking" element={<RankingPage />} />
        <Route path="/perfil" element={<PerfilPage />} />
        <Route path="/sobre" element={<SobrePage />} />
        <Route path="/denuncia/:testeId" element={<DenunciaPage />} />
        </Route>
      </Routes>
    </>
  )
}
