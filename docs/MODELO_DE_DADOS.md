# Modelo de Dados e Sensor Simulado — "Gota"

> Define os tipos de dados, as faixas de parâmetros, a lógica de classificação
> (verde/amarelo/vermelho) e como o sensor é simulado. Esta é a "fonte da
> verdade" dos dados do protótipo.

## 1. Parâmetros medidos pelo sensor

Sensores acessíveis de qualidade de água tipicamente medem: pH, turbidez,
condutividade/sólidos totais dissolvidos (TDS), temperatura e cloro residual.
Adicionamos um indicador microbiológico simplificado para o protótipo.

As faixas abaixo se inspiram nos padrões brasileiros de potabilidade
(referência geral: Portaria GM/MS nº 888/2021). **São simplificações para fins
de protótipo — não devem ser usadas para decisões reais.**

| Parâmetro            | Unidade | Faixa ideal (verde) | Atenção (amarelo)        | Risco (vermelho)        |
|----------------------|---------|---------------------|--------------------------|-------------------------|
| pH                   | —       | 6,5 – 8,5           | 6,0–6,4 ou 8,6–9,0       | < 6,0 ou > 9,0          |
| Turbidez             | NTU     | ≤ 1                 | 1 – 5                    | > 5                     |
| Cloro residual livre | mg/L    | 0,2 – 2,0           | 0,1–0,19 ou 2,1–5,0      | < 0,1 ou > 5,0          |
| TDS                  | mg/L    | ≤ 500               | 500 – 1000               | > 1000                  |
| Temperatura          | °C      | informativa         | —                        | —                       |
| Microbiológico       | enum    | ausente             | suspeito                 | presente (coliformes)   |

> A temperatura é informativa (ajuda a explicar variações), não classifica.

## 2. Regra de classificação (semáforo)

Em `src/lib/classificacao.ts`:

- Avalie cada parâmetro classificável → atribua **verde/amarelo/vermelho**.
- O **estado final = o pior** entre os parâmetros (qualquer vermelho → vermelho;
  senão, qualquer amarelo → amarelo; senão verde).
- O indicador **microbiológico = presente** força **vermelho** (é o de maior
  gravidade à saúde).
- Guarde também *quais* parâmetros estouraram, para contextualizar as dicas de
  tratamento (Funcionalidade 3).

```ts
type Estado = 'verde' | 'amarelo' | 'vermelho';

interface Classificacao {
  estado: Estado;
  parametrosForaDoIdeal: string[]; // ex.: ['turbidez', 'microbiologico']
}
```

## 3. Tipos de dados (TypeScript)

Sugestão para `src/types.ts`:

```ts
export type Estado = 'verde' | 'amarelo' | 'vermelho';

export type TipoFonte =
  | 'torneira' | 'poco' | 'rio' | 'caixa_dagua' | 'escola' | 'outro';

export type Microbiologico = 'ausente' | 'suspeito' | 'presente';

export interface LeituraSensor {
  ph: number;
  turbidez: number;        // NTU
  cloroResidual: number;   // mg/L
  tds: number;             // mg/L
  temperatura: number;     // °C
  microbiologico: Microbiologico;
}

export interface Coordenada {
  lat: number;
  lng: number;
}

export interface Teste {
  id: string;
  pontoId: string;         // agrupa testes do mesmo local
  autorId: string;
  fonte: TipoFonte;
  local: Coordenada;
  endereco?: string;       // texto opcional do local
  leitura: LeituraSensor;
  estado: Estado;          // resultado da classificação
  parametrosForaDoIdeal: string[];
  criadoEm: string;        // ISO date
}

export interface Ponto {
  id: string;
  nome?: string;           // ex.: "Escola Municipal X"
  fonte: TipoFonte;
  local: Coordenada;
  testes: Teste[];         // histórico (Funcionalidade 4)
}

export interface Alerta {
  id: string;
  tipo: 'piora_qualidade' | 'enchente' | 'cano_rompido';
  centro: Coordenada;
  raioMetros: number;
  estado: Estado;
  mensagem: string;
  recomendacao: string;
  criadoEm: string;
  lido: boolean;
}

export interface Selo {
  id: string;
  nome: string;            // "Guardiã da Água"...
  descricao: string;
  conquistadoEm?: string;
}

export interface Usuario {
  id: string;
  nome: string;
  instituicao?: string;    // escola, se houver
  pontos: number;
  selos: Selo[];
}

export interface Denuncia {
  id: string;
  protocolo: string;       // fictício
  testeId: string;
  orgaoDestino: string;
  descricao?: string;
  criadoEm: string;
}
```

## 4. Sensor simulado (`src/services/sensorMock.ts`)

Responsável por **gerar uma `LeituraSensor` plausível**. Deve aceitar um
"perfil" para controlar o resultado, porque o protótipo precisa demonstrar tanto
água boa quanto eventos de contaminação.

```ts
type Perfil = 'bom' | 'aleatorio' | 'ruim' | 'critico';

function gerarLeitura(perfil: Perfil = 'aleatorio'): LeituraSensor;
```

Diretrizes de implementação:
- **Distribuição realista:** no perfil `aleatorio`, a maioria das leituras deve
  cair em "verde" (~70%), com minoria em amarelo/vermelho — para o mapa parecer
  uma cidade real, não um caos.
- **Perfis controlados:** `bom` força faixas ideais; `ruim` puxa 1–2 parâmetros
  para amarelo; `critico` simula contaminação (turbidez alta + microbiológico
  presente) → usado pelo botão "simular enchente/cano rompido".
- **Continuidade temporal:** ao gerar histórico, varie os valores suavemente
  entre testes do mesmo ponto (sem saltos absurdos), exceto quando houver um
  "evento" plantado.
- Use uma função de ruído/variação simples (ex.: valor base ± pequena variação
  aleatória dentro da faixa).

## 5. Dados iniciais (`src/services/seedData.ts`)

Para o protótipo ter vida desde o primeiro clique, o seed deve conter:
- **8–15 pontos** espalhados por uma cidade real (sugestão: bairros de
  Fortaleza/CE), com nomes verossímeis (escolas, praças, poços comunitários).
- Para **3–4 desses pontos**, uma **série histórica** de várias semanas, com pelo
  menos um padrão plantado: ex.: um ponto que piora 2 dias depois de "chuvas"
  (marque a data das chuvas para o insight da Funcionalidade 4 funcionar).
- **1–2 alertas** pré-existentes (ex.: enchente recente num bairro).
- **6–10 usuários fictícios** e **3–4 escolas** com pontos variados, para o
  ranking da gamificação.
- O **usuário atual** começa com 0 ou poucos pontos e nenhum selo, para o app
  mostrar progressão durante a demo.

## 6. Persistência (`src/services/storage.ts`)

- Carregar o seed na primeira execução; depois, ler/gravar tudo no
  `localStorage` (testes, alertas, usuário, denúncias).
- Incluir uma função **"resetar protótipo"** (limpa o localStorage e recarrega o
  seed) — muito útil em apresentações para investidores.

## 7. Lembrete

Sempre que alterar parâmetros, faixas, tipos ou a lógica do sensor, **atualize
este documento** para manter a coerência do projeto.
