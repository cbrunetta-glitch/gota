// Tipos compartilhados do protótipo "Gota".
// Fonte da verdade: docs/MODELO_DE_DADOS.md. Não duplicar definições por aí —
// importar daqui.

export type Estado = 'verde' | 'amarelo' | 'vermelho'

export type TipoFonte =
  | 'torneira'
  | 'poco'
  | 'rio'
  | 'caixa_dagua'
  | 'escola'
  | 'outro'

export type Microbiologico = 'ausente' | 'suspeito' | 'presente'

/** Identificadores curtos dos parâmetros classificáveis, usados para
 *  contextualizar dicas de tratamento (Funcionalidade 3). */
export type ParametroId =
  | 'ph'
  | 'turbidez'
  | 'cloroResidual'
  | 'tds'
  | 'microbiologico'

export interface LeituraSensor {
  ph: number
  turbidez: number // NTU
  cloroResidual: number // mg/L
  tds: number // mg/L
  temperatura: number // °C (informativa, não classifica)
  microbiologico: Microbiologico
}

export interface Coordenada {
  lat: number
  lng: number
}

export interface Teste {
  id: string
  pontoId: string // agrupa testes do mesmo local
  autorId: string
  autorNome: string // desnormalizado para exibir sem cruzar dados
  fonte: TipoFonte
  local: Coordenada
  endereco?: string
  leitura: LeituraSensor
  estado: Estado // resultado da classificação
  parametrosForaDoIdeal: ParametroId[]
  criadoEm: string // ISO date
}

export interface Ponto {
  id: string
  nome?: string // ex.: "Escola Municipal X"
  fonte: TipoFonte
  local: Coordenada
  testes: Teste[] // histórico (Funcionalidade 4)
}

export type TipoAlerta = 'piora_qualidade' | 'enchente' | 'cano_rompido'

export interface Alerta {
  id: string
  tipo: TipoAlerta
  centro: Coordenada
  raioMetros: number
  estado: Estado
  mensagem: string
  recomendacao: string
  criadoEm: string
  lido: boolean
}

export interface Selo {
  id: string
  nome: string // "Guardiã da Água"...
  descricao: string
  icone: string // nome do ícone lucide-react
  conquistadoEm?: string
}

export interface Usuario {
  id: string
  nome: string
  instituicao?: string // escola, se houver
  pontos: number
  selos: Selo[]
  ehUsuarioAtual?: boolean
}

/** Instituição (escola) para o ranking da gamificação. */
export interface Escola {
  id: string
  nome: string
  pontos: number
  totalTestes: number
}

export interface Denuncia {
  id: string
  protocolo: string // fictício
  testeId: string
  orgaoDestino: string
  descricao?: string
  criadoEm: string
}

/** Snapshot completo persistido no localStorage (ver services/storage.ts). */
export interface DadosGota {
  versao: number
  pontos: Ponto[]
  alertas: Alerta[]
  usuario: Usuario // usuário atual da demo
  usuarios: Usuario[] // ranking de pessoas (inclui o atual)
  escolas: Escola[]
  denuncias: Denuncia[]
}
