// Tela "Sobre o projeto": conta a história do Gota, a missão e dá os créditos da
// identidade visual criada pelas estudantes.

import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  Droplet,
  MapPin,
  Bell,
  Sparkles,
  Heart,
  Cpu,
  ShieldAlert,
} from 'lucide-react'
import { LogoGota } from '../components/LogoGota'
import { Card } from '../components/Card'
import { AvisoSimulado } from '../components/AvisoSimulado'

export function SobrePage() {
  return (
    <div className="space-y-4 p-4">
      <Link to="/perfil" className="inline-flex items-center gap-1 text-sm text-marca">
        <ChevronLeft size={16} /> Perfil
      </Link>

      {/* Logo em destaque */}
      <div className="flex flex-col items-center gap-2 py-4 text-center">
        <LogoGota tamanho={56} comTagline />
      </div>

      {/* As criadoras */}
      <Card className="space-y-3 text-center">
        <h2 className="text-lg font-bold text-slate-800">As criadoras</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {['Elise', 'Lara', 'Maria Cecília', 'Celina', 'Stella'].map((nome) => (
            <span
              key={nome}
              className="rounded-full bg-marca-claro px-3 py-1 text-sm font-semibold text-marca-escuro"
            >
              {nome}
            </span>
          ))}
        </div>
        <p className="text-xs text-slate-500">
          7º ano 1 (turma olímpica) · Colégio Farias Brito Braveza · Fortaleza/CE
        </p>
      </Card>

      {/* História */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Sparkles size={18} className="text-marca" /> Nossa história
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          O Gota nasceu de um <strong>projeto de empreendedorismo</strong> de um
          grupo de cinco estudantes do <strong>7º ano 1 (turma olímpica)</strong>{' '}
          do Colégio Farias Brito Braveza, em Fortaleza/CE. Tudo começou com uma
          pergunta simples: como saber se a água que a gente usa todos os dias é
          segura — e como avisar a comunidade quando não é?
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          A partir dessa ideia, elas imaginaram um aplicativo em que cada teste de
          água vira um ponto no mapa do bairro, ajudando vizinhos, escolas e a
          cidade inteira a cuidar da água juntos.
        </p>
      </Card>

      {/* Missão */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Heart size={18} className="text-agua-vermelho" /> Por que água?
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          Água de qualidade é essencial para a saúde, mas nem todo mundo tem como
          testar a sua. O Gota quer tornar isso simples e coletivo: quanto mais
          pessoas testam e compartilham, mais clara fica a situação da água em
          cada região — e mais rápido a comunidade reage a um problema.
        </p>
      </Card>

      {/* Como funciona */}
      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-slate-800">Como funciona</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <Droplet size={18} className="mt-0.5 shrink-0 text-marca" />
            Você testa a água com o sensor e o app classifica em verde, amarelo ou
            vermelho.
          </li>
          <li className="flex items-start gap-2">
            <MapPin size={18} className="mt-0.5 shrink-0 text-marca" />
            O resultado vira um marcador colorido no mapa da comunidade.
          </li>
          <li className="flex items-start gap-2">
            <Bell size={18} className="mt-0.5 shrink-0 text-marca" />
            Se a qualidade cai, o app alerta quem está na região e ensina como
            tratar a água em casa.
          </li>
        </ul>
      </Card>

      {/* Do protótipo ao sensor real */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Cpu size={18} className="text-marca" /> E o sensor de verdade?
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          Este app é um <strong>protótipo com dados simulados</strong> — ele mostra
          toda a experiência sem precisar de equipamento. Mas e o sensor físico?
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          Hoje não existe um sensor barato “pronto” que já conversa com o app. O
          que existe são <strong>módulos avulsos</strong> (compatíveis com placas
          como Arduino/ESP32) e kits didáticos. Com uma placa <strong>ESP32</strong>{' '}
          (que tem WiFi) e alguns módulos — turbidez, sólidos dissolvidos (TDS),
          temperatura e, se o orçamento permitir, pH — dá para montar uma prova de
          conceito, na faixa de <strong>R$300 a R$600</strong>.
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          Crianças de 12 anos conseguem montar? Sim, com a supervisão de um adulto
          ou professor — é o tipo de projeto de robótica que escolas já fazem. A
          montagem está ao alcance delas; a <strong>calibração</strong> (o pH exige
          soluções-tampão) e a parte química pedem ajuda adulta, e a precisão deve
          ser vista com expectativa modesta.
        </p>
      </Card>

      {/* Aviso importante: limite do hardware */}
      <Card className="space-y-2 border-amber-200 bg-amber-50">
        <h3 className="flex items-center gap-2 font-bold text-amber-900">
          <ShieldAlert size={18} className="text-amber-600" /> Um limite importante
        </h3>
        <p className="text-sm leading-relaxed text-amber-900">
          Esses sensores de baixo custo medem turbidez, pH, sólidos dissolvidos e
          temperatura — mas <strong>não detectam contaminação microbiológica</strong>{' '}
          (como coliformes e <em>E. coli</em>), que é a principal ameaça à saúde
          depois de enchentes ou canos rompidos. A água pode estar cristalina e,
          mesmo assim, conter o micro-organismo que causa doença.
        </p>
        <p className="text-sm leading-relaxed text-amber-900">
          Por isso o Gota é um <strong>instrumento de triagem e alerta precoce</strong>{' '}
          (“a água mudou, fique atento”) — e <strong>não</strong> um certificador de
          potabilidade. Em caso de dúvida, procure a vigilância sanitária ou um
          laboratório.
        </p>
      </Card>

      {/* Créditos */}
      <Card className="space-y-2 bg-marca-claro/50">
        <h2 className="text-lg font-bold text-slate-800">Identidade visual</h2>
        <p className="text-sm leading-relaxed text-slate-700">
          O nome <strong>Gota</strong>, o logo da gota com a onda e as cores azuis
          foram criados pelas próprias estudantes. ✏️💙
        </p>
      </Card>

      <AvisoSimulado />
    </div>
  )
}
