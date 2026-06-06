// Estado global do protótipo (Zustand). É a "rede" simulada: publicar testes,
// alertas, ranking e denúncias acontecem aqui e são persistidos no localStorage.
// Nenhuma lógica de classificação/pontuação fica na UI — tudo passa por aqui.

import { create } from 'zustand'
import type {
  Alerta,
  Coordenada,
  Denuncia,
  Estado,
  Ponto,
  Selo,
  Teste,
  TipoAlerta,
  TipoFonte,
  Usuario,
} from '../types'
import { classificar } from '../lib/classificacao'
import { gerarLeitura, type Perfil } from '../services/sensorMock'
import { avaliarSelos, PONTOS } from '../lib/gamificacao'
import { distanciaMetros, dentroDoRaio } from '../lib/geo'
import * as storage from '../services/storage'

const SEVERIDADE: Record<Estado, number> = { verde: 0, amarelo: 1, vermelho: 2 }
const RAIO_AGRUPAR_PONTO_M = 60 // testes mais próximos que isso = mesmo ponto

interface NovoTesteInput {
  fonte: TipoFonte
  local: Coordenada
  endereco?: string
  perfil?: Perfil // controla o sensor; padrão 'aleatorio'
}

interface ResultadoPublicacao {
  teste: Teste
  ponto: Ponto
  novosSelos: Selo[]
  alertaGerado?: Alerta
}

interface GotaState {
  pontos: Ponto[]
  alertas: Alerta[]
  usuario: Usuario
  usuarios: Usuario[]
  escolas: { id: string; nome: string; pontos: number; totalTestes: number }[]
  denuncias: Denuncia[]
  alertasConfirmados: string[]

  // ações
  publicarTeste: (input: NovoTesteInput) => ResultadoPublicacao
  compartilharTeste: () => void
  confirmarAlerta: (alertaId: string) => Selo[]
  marcarAlertaLido: (alertaId: string) => void
  marcarTodosAlertasLidos: () => void
  simularEvento: (tipo: 'enchente' | 'cano_rompido', centro?: Coordenada) => Alerta
  registrarDenuncia: (input: {
    testeId: string
    orgaoDestino: string
    descricao?: string
  }) => Denuncia
  resetarPrototipo: () => void
}

function agoraIso() {
  return new Date().toISOString()
}

function novoId(prefixo: string) {
  // crypto.randomUUID existe nos navegadores-alvo; fallback simples por garantia.
  const r =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)
  return `${prefixo}_${r}`
}

/** Último estado conhecido de um ponto (teste mais recente). */
function estadoAtualDoPonto(ponto: Ponto): Estado | null {
  if (ponto.testes.length === 0) return null
  const ordenados = [...ponto.testes].sort(
    (a, b) => +new Date(b.criadoEm) - +new Date(a.criadoEm),
  )
  return ordenados[0].estado
}

function totalTestesDoUsuario(pontos: Ponto[], usuarioId: string): number {
  return pontos.reduce(
    (acc, p) => acc + p.testes.filter((t) => t.autorId === usuarioId).length,
    0,
  )
}

const dados = storage.carregar()

export const useGotaStore = create<GotaState>((set, get) => {
  /** Persiste o snapshot atual no localStorage. */
  function persistir(parcial: Partial<GotaState>) {
    set(parcial)
    const s = get()
    storage.salvar({
      versao: 1,
      pontos: s.pontos,
      alertas: s.alertas,
      usuario: s.usuario,
      usuarios: s.usuarios,
      escolas: s.escolas,
      denuncias: s.denuncias,
    })
  }

  /** Aplica delta de pontos ao usuário atual em `usuario` e `usuarios`. */
  function aplicarPontos(delta: number, novosSelos?: Selo[]) {
    const s = get()
    const usuario: Usuario = {
      ...s.usuario,
      pontos: s.usuario.pontos + delta,
      selos: novosSelos ?? s.usuario.selos,
    }
    const usuarios = s.usuarios.map((u) =>
      u.id === usuario.id ? usuario : u,
    )
    return { usuario, usuarios }
  }

  return {
    pontos: dados.pontos,
    alertas: dados.alertas,
    usuario: dados.usuario,
    usuarios: dados.usuarios,
    escolas: dados.escolas,
    denuncias: dados.denuncias,
    alertasConfirmados: [],

    publicarTeste: (input) => {
      const s = get()
      const leitura = gerarLeitura(input.perfil ?? 'aleatorio')
      const { estado, parametrosForaDoIdeal } = classificar(leitura)

      // Encontra um ponto existente próximo (mesma fonte) ou cria um novo.
      let ponto = s.pontos.find(
        (p) =>
          p.fonte === input.fonte &&
          distanciaMetros(p.local, input.local) <= RAIO_AGRUPAR_PONTO_M,
      )
      const estadoAnterior = ponto ? estadoAtualDoPonto(ponto) : null

      const teste: Teste = {
        id: novoId('t'),
        pontoId: ponto?.id ?? novoId('p'),
        autorId: s.usuario.id,
        autorNome: s.usuario.nome,
        fonte: input.fonte,
        local: input.local,
        endereco: input.endereco,
        leitura,
        estado,
        parametrosForaDoIdeal,
        criadoEm: agoraIso(),
      }

      let pontos: Ponto[]
      if (ponto) {
        const atualizado: Ponto = { ...ponto, testes: [...ponto.testes, teste] }
        ponto = atualizado
        pontos = s.pontos.map((p) => (p.id === atualizado.id ? atualizado : p))
      } else {
        ponto = {
          id: teste.pontoId,
          nome: input.endereco,
          fonte: input.fonte,
          local: input.local,
          testes: [teste],
        }
        pontos = [...s.pontos, ponto]
      }

      // Gamificação: +10 por teste e reavaliação de selos.
      const total = totalTestesDoUsuario(pontos, s.usuario.id)
      const { selos, novos } = avaliarSelos(
        s.usuario,
        { totalTestes: total, confirmouAlerta: s.alertasConfirmados.length > 0 },
        agoraIso(),
      )
      const { usuario, usuarios } = (() => {
        const u: Usuario = {
          ...s.usuario,
          pontos: s.usuario.pontos + PONTOS.testePublicado,
          selos,
        }
        return { usuario: u, usuarios: s.usuarios.map((x) => (x.id === u.id ? u : x)) }
      })()

      // Alerta automático se a qualidade piorou para este ponto.
      let alertaGerado: Alerta | undefined
      let alertas = s.alertas
      if (
        estadoAnterior &&
        SEVERIDADE[estado] > SEVERIDADE[estadoAnterior]
      ) {
        alertaGerado = {
          id: novoId('a'),
          tipo: 'piora_qualidade',
          centro: input.local,
          raioMetros: 1000,
          estado,
          mensagem: `Queda de qualidade detectada em ${
            input.endereco ?? 'um ponto da sua região'
          } (de ${estadoAnterior} para ${estado}).`,
          recomendacao:
            estado === 'vermelho'
              ? 'Evite consumir esta água. Ferva ou clore antes de usar e veja as dicas de tratamento.'
              : 'Atenção redobrada com esta fonte. Acompanhe os próximos testes.',
          criadoEm: agoraIso(),
          lido: false,
        }
        alertas = [alertaGerado, ...s.alertas]
      }

      persistir({ pontos, alertas, usuario, usuarios })
      return { teste, ponto, novosSelos: novos, alertaGerado }
    },

    compartilharTeste: () => {
      persistir(aplicarPontos(PONTOS.compartilhar))
    },

    confirmarAlerta: (alertaId) => {
      const s = get()
      if (s.alertasConfirmados.includes(alertaId)) return []
      const alertasConfirmados = [...s.alertasConfirmados, alertaId]
      const total = totalTestesDoUsuario(s.pontos, s.usuario.id)
      const { selos, novos } = avaliarSelos(
        s.usuario,
        { totalTestes: total, confirmouAlerta: true },
        agoraIso(),
      )
      const { usuario, usuarios } = aplicarPontos(PONTOS.confirmarAlerta, selos)
      set({ alertasConfirmados })
      persistir({ usuario, usuarios })
      return novos
    },

    marcarAlertaLido: (alertaId) => {
      const s = get()
      persistir({
        alertas: s.alertas.map((a) =>
          a.id === alertaId ? { ...a, lido: true } : a,
        ),
      })
    },

    marcarTodosAlertasLidos: () => {
      const s = get()
      persistir({ alertas: s.alertas.map((a) => ({ ...a, lido: true })) })
    },

    simularEvento: (tipo, centro) => {
      const s = get()
      // Centro do evento: informado, ou o primeiro ponto, ou centro de Fortaleza.
      const centroEvento: Coordenada =
        centro ?? s.pontos[0]?.local ?? { lat: -3.7319, lng: -38.5267 }
      const raioMetros = 1200

      // Rebaixa a qualidade: injeta um teste 'critico' em cada ponto no raio.
      const pontos = s.pontos.map((p) => {
        if (!dentroDoRaio(p.local, centroEvento, raioMetros)) return p
        const leitura = gerarLeitura('critico')
        const { estado, parametrosForaDoIdeal } = classificar(leitura)
        const teste: Teste = {
          id: novoId('t'),
          pontoId: p.id,
          autorId: 'sistema',
          autorNome: 'Evento simulado',
          fonte: p.fonte,
          local: p.local,
          endereco: p.nome,
          leitura,
          estado,
          parametrosForaDoIdeal,
          criadoEm: agoraIso(),
        }
        return { ...p, testes: [...p.testes, teste] }
      })

      const ehEnchente = tipo === 'enchente'
      const alerta: Alerta = {
        id: novoId('a'),
        tipo: tipo as TipoAlerta,
        centro: centroEvento,
        raioMetros,
        estado: 'vermelho',
        mensagem: ehEnchente
          ? 'Enchente simulada na região. Qualidade da água caiu em vários pontos próximos.'
          : 'Rompimento de cano simulado. Possível contaminação da rede na região.',
        recomendacao:
          'Evite consumir a água sem tratar. Ferva por 1 minuto ou clore antes de usar.',
        criadoEm: agoraIso(),
        lido: false,
      }

      persistir({ pontos, alertas: [alerta, ...s.alertas] })
      return alerta
    },

    registrarDenuncia: (input) => {
      const s = get()
      const protocolo = gerarProtocolo()
      const denuncia: Denuncia = {
        id: novoId('d'),
        protocolo,
        testeId: input.testeId,
        orgaoDestino: input.orgaoDestino,
        descricao: input.descricao,
        criadoEm: agoraIso(),
      }
      persistir({ denuncias: [denuncia, ...s.denuncias] })
      return denuncia
    },

    resetarPrototipo: () => {
      const novo = storage.resetar()
      set({
        pontos: novo.pontos,
        alertas: novo.alertas,
        usuario: novo.usuario,
        usuarios: novo.usuarios,
        escolas: novo.escolas,
        denuncias: novo.denuncias,
        alertasConfirmados: [],
      })
    },
  }
})

/** Protocolo fictício no formato VS-AAAA-NNNNNN. */
function gerarProtocolo(): string {
  const ano = new Date().getFullYear()
  const n = Math.floor(100000 + Math.random() * 900000)
  return `VS-${ano}-${n}`
}
