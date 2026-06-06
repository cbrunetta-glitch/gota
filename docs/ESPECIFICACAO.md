# Especificação Funcional — "Gota"

> Detalhamento das funcionalidades do protótipo. Para a stack e convenções, ver
> `CLAUDE.md`. Para os dados e a simulação do sensor, ver `MODELO_DE_DADOS.md`.

## Visão geral

"Gota" transforma cada teste de água numa ação coletiva. Uma pessoa testa a água
com o sensor, o resultado vira um ponto colorido no mapa da comunidade, e o
conjunto dos testes desenha em tempo real onde a água está boa ou ruim. É, em
espírito, "um Waze da água".

Personas principais:
- **Cidadã/cidadão comum** — testa a água de casa, escola, poço, rio.
- **Escola** — usa como projeto pedagógico e compara resultados com outras.
- **Gestor público / vigilância sanitária** — enxerga o mapa e recebe denúncias.

Estados de qualidade (semáforo):
- 🟢 **Verde** — água dentro dos parâmetros de potabilidade.
- 🟡 **Amarelo** — atenção; algum parâmetro fora do ideal.
- 🔴 **Vermelho** — imprópria; risco à saúde.

---

## Funcionalidade 1 — Mapa colaborativo da água

**O que faz:** cada teste publicado aparece como um marcador colorido no mapa,
na localização onde foi feito. O acúmulo de marcadores forma um retrato vivo da
qualidade da água do bairro/cidade.

**Telas/elementos:**
- Mapa interativo (Leaflet + OpenStreetMap) ocupando a tela.
- Marcadores coloridos pelo estado (verde/amarelo/vermelho) com ícone de gota.
- Ao tocar num marcador: popup com local, data/hora, estado, parâmetros
  principais e link para o histórico daquele ponto.
- Filtros: por estado (só vermelhos, por ex.), por período, por tipo de fonte
  (torneira, poço, rio, escola).
- Botão flutuante "Fazer novo teste" centrado na localização do usuário.
- Agrupamento (clustering) quando há muitos pontos próximos.

**Comportamento simulado:**
- O mapa já nasce povoado com pontos do `seedData.ts` (uma cidade fictícia, ex.
  bairros de uma "cidade exemplo"). Use coordenadas reais de uma região para o
  mapa ficar verossímil (sugestão: Fortaleza/CE, já que é o contexto do projeto).
- Novos testes do usuário entram no mapa imediatamente.

**Critérios de aceite:**
- [ ] Mapa renderiza com os pontos do seed.
- [ ] Cores correspondem corretamente ao estado.
- [ ] Filtros alteram os marcadores visíveis.
- [ ] Um novo teste aparece no mapa sem recarregar a página.

---

## Funcionalidade 2 — Alerta de risco automático

**O que faz:** quando a qualidade de um ponto **piora** (verde→amarelo,
qualquer→vermelho), o app notifica os usuários daquela região. Útil após
enchentes ou rompimento de cano.

**Telas/elementos:**
- Banner/toast de alerta no topo do app.
- Central de Alertas (lista): tipo, local, raio afetado, data, recomendação.
- Indicador (badge) de alertas não lidos.

**Comportamento simulado:**
- Como não há push real, simular notificações via:
  - alertas pré-programados no seed (ex.: "alerta de enchente no Bairro X há 2h");
  - geração automática de alerta sempre que um teste resultar em piora de estado
    para um ponto que já existia no histórico;
  - um botão de demonstração "Simular evento (enchente / cano rompido)" que
    rebaixa a qualidade de uma região e dispara o alerta — ótimo para apresentar
    a investidores.
- "Região" = pontos dentro de um raio configurável (ex. 1 km) do evento.

**Critérios de aceite:**
- [ ] Piora de estado gera um alerta na central.
- [ ] O botão de simulação de evento funciona e dispara alerta.
- [ ] Alertas mostram raio e recomendação de ação.

---

## Funcionalidade 3 — Dicas de tratamento caseiro

**O que faz:** se a água reprovou, o app não para no "vermelho" — ensina o que
fazer com recursos caseiros.

**Conteúdo (educativo):**
- **Fervura:** ferver por pelo menos 1 minuto em fervura plena (3 min em
  altitudes elevadas); deixar esfriar tampado.
- **Cloração com hipoclorito de sódio (água sanitária sem perfume/aditivos):**
  dosagem aproximada por litro, tempo de espera (~30 min), com aviso de checar a
  concentração do produto no rótulo.
- **Filtro improvisado (garrafa PET):** camadas de tecido/algodão, areia fina,
  areia grossa, carvão e cascalho — reduz turbidez e partículas, mas **não
  substitui** desinfecção contra micro-organismos.
- **SODIS (desinfecção solar):** garrafa PET transparente exposta ao sol por
  ~6 horas.

**Comportamento:**
- As dicas são contextualizadas pelo problema detectado (ex.: turbidez alta →
  destacar filtragem; suspeita microbiológica → destacar fervura/cloração).
- Cada dica em "passo a passo" com ilustração/ícone.

**Avisos obrigatórios:**
- Conteúdo educativo; em emergência, procurar vigilância sanitária/Defesa Civil.
- Banner de "dados simulados".

**Critérios de aceite:**
- [ ] Resultado amarelo/vermelho exibe seção de tratamento.
- [ ] Dicas mudam conforme o parâmetro problemático.
- [ ] Avisos de segurança presentes.

---

## Funcionalidade 4 — Histórico e tendências

**O que faz:** guarda todos os testes e mostra, por ponto, como a qualidade
variou ao longo do tempo, revelando padrões (ex.: "depois de chuva forte, a
água da escola piora em 2 dias").

**Telas/elementos:**
- Página do ponto: gráfico de linha temporal de cada parâmetro (pH, turbidez,
  cloro...) e uma faixa colorida indicando o estado ao longo do tempo (Recharts).
- Seletor de período (7 dias, 30 dias, 6 meses).
- Lista cronológica de testes com estado e quem fez.
- "Insights" automáticos simples em texto (ex.: "3 quedas de qualidade após
  chuvas no último mês").

**Comportamento simulado:**
- O seed contém séries históricas para alguns pontos (semanas/meses de leituras),
  com padrões plantados de propósito (ex.: correlação chuva→piora) para os
  gráficos contarem uma história.

**Critérios de aceite:**
- [ ] Gráfico renderiza a série histórica de um ponto.
- [ ] Mudança de período recalcula o gráfico.
- [ ] Pelo menos um insight textual é exibido.

---

## Funcionalidade 5 — Gamificação com impacto

**O que faz:** usuários ganham pontos por testar e compartilhar; escolas
competem; selos reconhecem engajamento.

**Regras (exemplo, ajustável):**
- +10 pontos por teste publicado; +5 por compartilhar; +20 por confirmar um
  alerta na sua região.
- Selos: "Primeira Gota" (1º teste), "Sentinela da Comunidade" (10 testes),
  "Guardiã da Água" (50 testes), "Olho de Águia" (confirmou um alerta de risco).
- Ranking de usuários e ranking de escolas/instituições.

**Telas/elementos:**
- Perfil com pontos, selos conquistados e próximos selos.
- Página de ranking (com filtro: pessoas / escolas).
- Animação/feedback ao ganhar pontos ou selo.

**Comportamento simulado:**
- Seed traz outros usuários e escolas fictícios para o ranking ter densidade.

**Critérios de aceite:**
- [ ] Fazer um teste soma pontos e atualiza o perfil.
- [ ] Selos desbloqueiam ao atingir as metas.
- [ ] Ranking ordena corretamente.

---

## Funcionalidade 6 — Botão de denúncia direta

**O que faz:** gera um relatório automático (dados do sensor + localização +
histórico) para encaminhar à vigilância sanitária / secretaria de saúde.

**Telas/elementos:**
- Botão "Denunciar contaminação" nas telas de resultado vermelho/amarelo.
- Formulário curto: descrição opcional, confirmação dos dados, órgão destinatário
  (lista fictícia por município).
- Pré-visualização do relatório gerado (PDF/HTML) com: identificação do ponto,
  coordenadas, data/hora, parâmetros medidos, classificação, e mini-histórico.
- Tela de confirmação "Denúncia registrada (protocolo nº ...)".

**Comportamento simulado:**
- Sem envio real: gerar o documento (pode ser HTML para impressão ou um PDF
  no cliente), exibir protocolo fictício e guardar a denúncia no estado/local.

**Critérios de aceite:**
- [ ] Botão de denúncia disponível em resultados de risco.
- [ ] Relatório gerado contém todos os campos exigidos.
- [ ] Protocolo fictício é exibido e a denúncia fica registrada localmente.

---

## Fluxo central: "Fazer um novo teste"

Tela que amarra tudo:
1. Usuário toca "Fazer novo teste".
2. App pega a localização (com fallback manual no mapa).
3. App pede para escolher a fonte (torneira, poço, rio, caixa d'água, escola).
4. Animação de "lendo sensor..." (1–2s) → chama `sensorMock`.
5. Mostra o resultado (semáforo + parâmetros), classifica, salva no histórico,
   publica no mapa, soma pontos e — se for risco — abre dicas + opção de denúncia
   e dispara alerta na região.
