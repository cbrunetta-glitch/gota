// Dados iniciais do protótipo. Povoam o mapa, o histórico, o ranking e os
// alertas já no primeiro clique. Cidade-base: Fortaleza/CE (coordenadas reais
// para o mapa ficar verossímil). Tudo fictício. Ver docs/MODELO_DE_DADOS.md.

import type {
  Alerta,
  Coordenada,
  DadosGota,
  Escola,
  Ponto,
  Teste,
  TipoFonte,
  Usuario,
} from '../types'
import { classificar } from '../lib/classificacao'
import { gerarLeitura, variarLeitura, type Perfil } from './sensorMock'
import { seloDoCatalogo } from '../lib/gamificacao'

// ---------------------------------------------------------------------------
// Utilidades de tempo e id
// ---------------------------------------------------------------------------

let contador = 0
function novoId(prefixo: string): string {
  contador += 1
  return `${prefixo}_${contador.toString(36)}`
}

const UM_DIA = 24 * 60 * 60 * 1000

function diasAtras(n: number, hora = 9): string {
  const d = new Date()
  d.setHours(hora, Math.floor(Math.random() * 60), 0, 0)
  return new Date(d.getTime() - n * UM_DIA).toISOString()
}

function horasAtras(n: number): string {
  return new Date(Date.now() - n * 60 * 60 * 1000).toISOString()
}

/**
 * Datas (dias atrás) em que "choveu" na cidade fictícia. Servem para plantar o
 * padrão "a água piora ~2 dias depois da chuva", detectado pelos insights da
 * Funcionalidade 4. Exportado para o cálculo de insights cruzar as datas.
 */
export const DIAS_DE_CHUVA = [26, 18, 5]

// ---------------------------------------------------------------------------
// Usuários e escolas fictícios
// ---------------------------------------------------------------------------

const ESCOLAS: Escola[] = [
  { id: 'esc_1', nome: 'EM Maria Alves', pontos: 0, totalTestes: 0 },
  { id: 'esc_2', nome: 'EEF João Ribeiro', pontos: 0, totalTestes: 0 },
  { id: 'esc_3', nome: 'Colégio Dom Bosco', pontos: 0, totalTestes: 0 },
  { id: 'esc_4', nome: 'EM Sítio São João', pontos: 0, totalTestes: 0 },
]

// Usuário atual: começa com 0 pontos e nenhum selo, para mostrar progressão.
const USUARIO_ATUAL: Usuario = {
  id: 'u_atual',
  nome: 'Você',
  pontos: 0,
  selos: [],
  ehUsuarioAtual: true,
}

// Outros usuários, com pontos/selos para dar densidade ao ranking.
const OUTROS_USUARIOS: Usuario[] = [
  {
    id: 'u_1',
    nome: 'Joana Lima',
    instituicao: 'EM Maria Alves',
    pontos: 540,
    selos: [
      seloComData('primeira-gota', 80),
      seloComData('sentinela', 60),
      seloComData('guardia', 12),
      seloComData('olho-de-aguia', 20),
    ],
  },
  {
    id: 'u_2',
    nome: 'Carlos Tavares',
    instituicao: 'EEF João Ribeiro',
    pontos: 410,
    selos: [seloComData('primeira-gota', 70), seloComData('sentinela', 40)],
  },
  {
    id: 'u_3',
    nome: 'Rita Bezerra',
    instituicao: 'Colégio Dom Bosco',
    pontos: 320,
    selos: [seloComData('primeira-gota', 55), seloComData('sentinela', 30)],
  },
  {
    id: 'u_4',
    nome: 'Pedro Holanda',
    pontos: 230,
    selos: [seloComData('primeira-gota', 48), seloComData('olho-de-aguia', 6)],
  },
  {
    id: 'u_5',
    nome: 'Marina Castro',
    instituicao: 'EM Sítio São João',
    pontos: 180,
    selos: [seloComData('primeira-gota', 35)],
  },
  {
    id: 'u_6',
    nome: 'Antônio Frota',
    pontos: 120,
    selos: [seloComData('primeira-gota', 28)],
  },
  {
    id: 'u_7',
    nome: 'Lúcia Mendes',
    instituicao: 'EEF João Ribeiro',
    pontos: 90,
    selos: [seloComData('primeira-gota', 22)],
  },
  {
    id: 'u_8',
    nome: 'Bruno Aragão',
    pontos: 60,
    selos: [seloComData('primeira-gota', 15)],
  },
]

function seloComData(id: string, dias: number) {
  return { ...seloDoCatalogo(id), conquistadoEm: diasAtras(dias) }
}

const AUTORES = OUTROS_USUARIOS.map((u) => ({ id: u.id, nome: u.nome }))
function autorAleatorio() {
  return AUTORES[Math.floor(Math.random() * AUTORES.length)]
}

// ---------------------------------------------------------------------------
// Definição dos pontos da cidade
// ---------------------------------------------------------------------------

interface DefPonto {
  nome: string
  fonte: TipoFonte
  local: Coordenada
  perfilBase: Perfil
  comHistorico?: boolean // gera série de várias semanas
  escolaId?: string
}

const DEF_PONTOS: DefPonto[] = [
  // Pontos com série histórica longa (Funcionalidade 4).
  {
    nome: 'EM Maria Alves (bebedouro)',
    fonte: 'escola',
    local: { lat: -3.7945, lng: -38.5642 },
    perfilBase: 'bom',
    comHistorico: true,
    escolaId: 'esc_1',
  },
  {
    nome: 'Poço comunitário do Jangurussu',
    fonte: 'poco',
    local: { lat: -3.8501, lng: -38.5048 },
    perfilBase: 'ruim',
    comHistorico: true,
  },
  {
    nome: 'Caixa d’água — Rua das Flores',
    fonte: 'caixa_dagua',
    local: { lat: -3.7372, lng: -38.4951 },
    perfilBase: 'bom',
    comHistorico: true,
  },
  {
    nome: 'Rio Cocó (ponte da Sabiaguaba)',
    fonte: 'rio',
    local: { lat: -3.7905, lng: -38.4555 },
    perfilBase: 'ruim',
    comHistorico: true,
  },
  // Demais pontos: 1–3 testes recentes (povoam o mapa).
  {
    nome: 'Torneira residencial — Aldeota',
    fonte: 'torneira',
    local: { lat: -3.7369, lng: -38.4998 },
    perfilBase: 'bom',
  },
  {
    nome: 'Praça do Ferreira (bebedouro)',
    fonte: 'outro',
    local: { lat: -3.7276, lng: -38.5275 },
    perfilBase: 'bom',
  },
  {
    nome: 'EEF João Ribeiro (cozinha)',
    fonte: 'escola',
    local: { lat: -3.7689, lng: -38.5772 },
    perfilBase: 'bom',
    escolaId: 'esc_2',
  },
  {
    nome: 'Poço do Sítio São João',
    fonte: 'poco',
    local: { lat: -3.8203, lng: -38.5811 },
    perfilBase: 'ruim',
    escolaId: 'esc_4',
  },
  {
    nome: 'Torneira — Barra do Ceará',
    fonte: 'torneira',
    local: { lat: -3.6972, lng: -38.5869 },
    perfilBase: 'critico',
  },
  {
    nome: 'Rio Maranguapinho',
    fonte: 'rio',
    local: { lat: -3.7411, lng: -38.6098 },
    perfilBase: 'critico',
  },
  {
    nome: 'Colégio Dom Bosco (bebedouro)',
    fonte: 'escola',
    local: { lat: -3.7438, lng: -38.5402 },
    perfilBase: 'bom',
    escolaId: 'esc_3',
  },
  {
    nome: 'Caixa d’água — Mondubim',
    fonte: 'caixa_dagua',
    local: { lat: -3.8205, lng: -38.5642 },
    perfilBase: 'bom',
  },
  {
    nome: 'Torneira — Messejana',
    fonte: 'torneira',
    local: { lat: -3.8331, lng: -38.4921 },
    perfilBase: 'bom',
  },
]

// ---------------------------------------------------------------------------
// Geração de testes
// ---------------------------------------------------------------------------

function criarTeste(
  ponto: { id: string; fonte: TipoFonte; local: Coordenada; nome?: string },
  perfil: Perfil,
  criadoEm: string,
  autor: { id: string; nome: string },
): Teste {
  const leitura = gerarLeitura(perfil)
  const { estado, parametrosForaDoIdeal } = classificar(leitura)
  return {
    id: novoId('t'),
    pontoId: ponto.id,
    autorId: autor.id,
    autorNome: autor.nome,
    fonte: ponto.fonte,
    local: ponto.local,
    endereco: ponto.nome,
    leitura,
    estado,
    parametrosForaDoIdeal,
    criadoEm,
  }
}

/**
 * Série histórica de ~30 dias para um ponto. Varia suavemente em torno de uma
 * base (continuidade temporal) e injeta piora 2 dias após cada chuva — o padrão
 * plantado que alimenta os insights da Funcionalidade 4.
 */
function gerarHistorico(ponto: Ponto, perfilBase: Perfil): Teste[] {
  const testes: Teste[] = []
  let base = gerarLeitura(perfilBase)

  // Um teste a cada ~3 dias, dos 30 dias atrás até hoje.
  for (let dia = 30; dia >= 0; dia -= 3) {
    base = variarLeitura(base)

    // Houve chuva 1–2 dias antes deste teste? Então rebaixa a qualidade.
    const choveuRecente = DIAS_DE_CHUVA.some((d) => d - dia >= 1 && d - dia <= 2)

    let leitura = base
    if (choveuRecente) {
      const ruim = gerarLeitura(Math.random() < 0.5 ? 'critico' : 'ruim')
      leitura = ruim
      base = variarLeitura(ruim) // a recuperação parte do estado ruim
    }

    const { estado, parametrosForaDoIdeal } = classificar(leitura)
    const autor = autorAleatorio()
    testes.push({
      id: novoId('t'),
      pontoId: ponto.id,
      autorId: autor.id,
      autorNome: autor.nome,
      fonte: ponto.fonte,
      local: ponto.local,
      endereco: ponto.nome,
      leitura,
      estado,
      parametrosForaDoIdeal,
      criadoEm: diasAtras(dia),
    })
  }
  return testes
}

// ---------------------------------------------------------------------------
// Montagem do snapshot
// ---------------------------------------------------------------------------

export function gerarSeed(versao: number): DadosGota {
  contador = 0

  const pontos: Ponto[] = DEF_PONTOS.map((def) => {
    const ponto: Ponto = {
      id: novoId('p'),
      nome: def.nome,
      fonte: def.fonte,
      local: def.local,
      testes: [],
    }

    if (def.comHistorico) {
      ponto.testes = gerarHistorico(ponto, def.perfilBase)
    } else {
      const qtd = 1 + Math.floor(Math.random() * 3)
      for (let i = 0; i < qtd; i++) {
        ponto.testes.push(
          criarTeste(ponto, def.perfilBase, diasAtras(i * 4 + 1), autorAleatorio()),
        )
      }
    }
    return ponto
  })

  // Contabiliza testes por escola, para o ranking de instituições.
  const escolas = ESCOLAS.map((e) => ({ ...e }))
  for (let i = 0; i < DEF_PONTOS.length; i++) {
    const escolaId = DEF_PONTOS[i].escolaId
    if (!escolaId) continue
    const escola = escolas.find((e) => e.id === escolaId)
    if (!escola) continue
    const n = pontos[i].testes.length
    escola.totalTestes += n
    escola.pontos += n * 10
  }

  const alertas: Alerta[] = [
    {
      id: novoId('a'),
      tipo: 'enchente',
      centro: { lat: -3.6972, lng: -38.5869 }, // Barra do Ceará
      raioMetros: 1500,
      estado: 'vermelho',
      mensagem:
        'Enchente registrada na região da Barra do Ceará. Água de torneira e poços pode estar contaminada.',
      recomendacao:
        'Evite consumir água sem tratar. Ferva por 1 minuto ou clore antes de beber.',
      criadoEm: horasAtras(2),
      lido: false,
    },
    {
      id: novoId('a'),
      tipo: 'piora_qualidade',
      centro: { lat: -3.7411, lng: -38.6098 }, // Rio Maranguapinho
      raioMetros: 1000,
      estado: 'vermelho',
      mensagem:
        'Queda de qualidade detectada no Rio Maranguapinho (turbidez alta e indício microbiológico).',
      recomendacao:
        'Não use a água do rio para consumo. Procure pontos com classificação verde nas proximidades.',
      criadoEm: horasAtras(20),
      lido: false,
    },
  ]

  const usuarios = [USUARIO_ATUAL, ...OUTROS_USUARIOS].map((u) => ({
    ...u,
    selos: u.selos.map((s) => ({ ...s })),
  }))
  const usuario = usuarios.find((u) => u.ehUsuarioAtual)!

  return {
    versao,
    pontos,
    alertas,
    usuario,
    usuarios,
    escolas,
    denuncias: [],
  }
}
