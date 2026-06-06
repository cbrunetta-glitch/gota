// Tela "Sobre o projeto": escrita na voz das criadoras (primeira pessoa),
// conta a história do Gota, a missão, como funciona e dá os créditos.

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
  Bot,
} from 'lucide-react'
import { LogoGota } from '../components/LogoGota'
import { Card } from '../components/Card'
import { AvisoSimulado } from '../components/AvisoSimulado'

const CRIADORAS = ['Elise', 'Lara', 'Maria Cecília', 'Celina', 'Stella']
const ESCOLA = 'Colégio Farias Brito Odilon Braveza'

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
        <h2 className="text-lg font-bold text-slate-800">Quem somos</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {CRIADORAS.map((nome) => (
            <span
              key={nome}
              className="rounded-full bg-marca-claro px-3 py-1 text-sm font-semibold text-marca-escuro"
            >
              {nome}
            </span>
          ))}
        </div>
        <p className="text-xs text-slate-500">
          7º ano 1 (turma olímpica) · {ESCOLA} · Fortaleza/CE
        </p>
      </Card>

      {/* História */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Sparkles size={18} className="text-marca" /> Nossa história
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          Somos um grupo de cinco estudantes do 7º ano 1, a turma olímpica do{' '}
          {ESCOLA}, em Fortaleza. O Gota nasceu de uma vontade nossa: descobrir se
          a água que a gente usa todos os dias é segura e conseguir avisar as
          pessoas próximas quando ela não estiver boa.
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          Foi assim que imaginamos um aplicativo em que cada teste de água vira um
          ponto colorido no mapa do bairro. Desse jeito, vizinhos, escolas e a
          cidade inteira podem cuidar da água juntos.
        </p>
      </Card>

      {/* Missão */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Heart size={18} className="text-agua-vermelho" /> Por que água?
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          A água limpa é uma das coisas mais importantes para a nossa saúde, mas
          nem todo mundo tem como testar a sua. A gente quer mudar isso de um jeito
          coletivo: quanto mais pessoas testam e compartilham o resultado, mais
          fácil fica enxergar como está a água de cada lugar e mais rápido a
          comunidade consegue reagir quando algo dá errado.
        </p>
      </Card>

      {/* Como funciona */}
      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-slate-800">Como funciona</h2>
        <p className="text-sm text-slate-700">É bem simples:</p>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <Droplet size={18} className="mt-0.5 shrink-0 text-marca" />
            Você testa a água com o sensor e o app mostra se ela está boa (verde),
            em atenção (amarelo) ou imprópria (vermelho).
          </li>
          <li className="flex items-start gap-2">
            <MapPin size={18} className="mt-0.5 shrink-0 text-marca" />
            O resultado aparece na hora como um ponto colorido no mapa.
          </li>
          <li className="flex items-start gap-2">
            <Bell size={18} className="mt-0.5 shrink-0 text-marca" />
            Se a qualidade cai, o app avisa quem está por perto e ensina jeitos de
            tratar a água em casa.
          </li>
        </ul>
      </Card>

      {/* Sensor real */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Cpu size={18} className="text-marca" /> E o sensor de verdade?
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          Por enquanto, este aplicativo funciona com dados de exemplo (simulados),
          para a gente conseguir mostrar tudo sem precisar de um equipamento. Mas
          será que dá para construir o sensor de verdade? A gente foi pesquisar.
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          Descobrimos que ainda não existe um sensor barato e pronto que já se
          conecta sozinho ao aplicativo. O que existe são pecinhas separadas
          (chamadas módulos), que se ligam a uma plaquinha de computador, como a
          Arduino ou a ESP32. Usando uma ESP32, que tem WiFi, mais alguns desses
          módulos (turbidez, sólidos dissolvidos, temperatura e, se couber no
          orçamento, pH), é possível montar um primeiro modelo de teste. Isso
          custaria mais ou menos de R$300 a R$600.
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          Mesmo sendo estudantes do 7º ano, a gente consegue montar boa parte disso
          com a ajuda de um adulto ou professor, parecido com os projetos de
          robótica que já acontecem nas escolas. Algumas etapas precisam mesmo de
          um adulto, como calibrar o sensor de pH (que usa líquidos especiais) e a
          parte de química. E aprendemos que esses sensores mais simples não são
          muito precisos, então o resultado serve mais como um aviso do que como
          uma medida exata.
        </p>
      </Card>

      {/* Limite do hardware */}
      <Card className="space-y-2 border-amber-200 bg-amber-50">
        <h2 className="flex items-center gap-2 text-lg font-bold text-amber-900">
          <ShieldAlert size={18} className="text-amber-600" /> Uma coisa importante
        </h2>
        <p className="text-sm leading-relaxed text-amber-900">
          Esses sensores mais simples conseguem medir coisas como turbidez, pH,
          sólidos dissolvidos e temperatura. Só que eles não detectam a
          contaminação por micro-organismos, como as bactérias coliformes e a{' '}
          <em>E. coli</em>. E são justamente esses micro-organismos que mais causam
          doenças depois de enchentes ou de canos rompidos. Quer dizer: a água pode
          parecer limpa, com tudo certo nos testes, e ainda assim estar
          contaminada.
        </p>
        <p className="text-sm leading-relaxed text-amber-900">
          Por isso a gente prefere ser sincera sobre o que o Gota faz. Ele serve
          para dar um aviso rápido (a água mudou, fique atento) e não para garantir
          que a água pode ser bebida. Na dúvida, o certo é procurar a vigilância
          sanitária ou um laboratório.
        </p>
      </Card>

      {/* Transparência sobre o uso de IA */}
      <Card className="space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <Bot size={18} className="text-marca" /> Como construímos o app
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          A ideia do Gota é nossa, do começo ao fim, assim como o nome, o logo da
          gota com a onda e as cores azuis. Para transformar essa ideia em um
          aplicativo que funciona de verdade, a gente contou com a ajuda do Claude
          Code, uma inteligência artificial que nos apoiou na parte de programação.
          Achamos importante contar isso para ser transparente sobre o uso de IA no
          nosso projeto.
        </p>
      </Card>

      {/* Assinatura */}
      <p className="px-1 pt-1 text-right text-sm italic text-slate-600">
        Com carinho,
        <br />
        {CRIADORAS.slice(0, -1).join(', ')} e {CRIADORAS[CRIADORAS.length - 1]}
      </p>

      <AvisoSimulado />
    </div>
  )
}
