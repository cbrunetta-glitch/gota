# CLAUDE.md — Projeto "Gota"

> Este arquivo é lido automaticamente pelo Claude Code e serve como contexto
> permanente do projeto. Leia-o por inteiro antes de gerar ou alterar código.

## 1. O que é o "Gota"

"Gota" é um **aplicativo web** de monitoramento colaborativo da qualidade da
água. No mundo real, ele recebe leituras de um **sensor físico** que a pessoa
mergulha na água. Nesta fase, estamos construindo um **protótipo navegável**:
**não há sensor real nem backend de produção**. Todas as leituras do sensor são
**simuladas** por um serviço de mock interno (ver `docs/MODELO_DE_DADOS.md`).

O objetivo do protótipo é demonstrar a experiência completa para usuários,
escolas, gestores públicos e investidores — com dados realistas, porém fictícios.

## 2. Princípios que orientam todo o código

1. **Dados simulados, nunca inventados na hora.** Toda leitura vem de um único
   serviço (`src/services/sensorMock.ts`). Nunca gere números soltos espalhados
   pela UI. Se um componente precisa de dados, ele pede ao serviço/estado.
2. **Realismo sobre fantasia.** Os valores simulados devem respeitar faixas
   plausíveis de parâmetros reais de água (pH, turbidez, cloro, etc.), seguindo
   as referências em `docs/MODELO_DE_DADOS.md`.
3. **Prototipagem rápida, sem backend.** Persistência via `localStorage`. Toda a
   "rede" (publicar no mapa, alertas, ranking) é simulada localmente.
4. **Mobile-first.** A maioria dos usuários acessará pelo celular. Layout
   responsivo, botões grandes, legível ao sol.
5. **Acessibilidade e clareza.** Cores do semáforo (verde/amarelo/vermelho)
   nunca são a *única* forma de comunicar risco — sempre acompanham texto e
   ícone, para daltônicos e leitores de tela.
6. **Português do Brasil** em toda a interface, comentários e textos.

## 3. Stack técnica (decidida — não trocar sem pedir)

- **React 18 + TypeScript**
- **Vite** como bundler/dev server
- **Tailwind CSS** para estilização
- **React Router** para navegação entre telas
- **Zustand** para estado global (testes, usuário, pontos, alertas)
- **Leaflet + react-leaflet** para o mapa colaborativo (tiles do OpenStreetMap,
  gratuitos — sem chave de API)
- **Recharts** para os gráficos de histórico e tendências
- **localStorage** para persistência do protótipo
- **lucide-react** para ícones

Evite adicionar dependências pesadas sem justificar. Nada de backend, banco de
dados externo ou serviços pagos nesta fase.

## 4. Estrutura de pastas esperada

```
src/
  components/        # componentes reutilizáveis (Botão, Card, SemaforoAgua...)
  features/
    mapa/            # Mapa colaborativo (Funcionalidade 1)
    alertas/         # Alertas de risco (Funcionalidade 2)
    tratamento/      # Dicas de tratamento caseiro (Funcionalidade 3)
    historico/       # Histórico e tendências (Funcionalidade 4)
    gamificacao/     # Pontos e selos (Funcionalidade 5)
    denuncia/        # Botão de denúncia (Funcionalidade 6)
    teste/           # Fluxo de "fazer um novo teste" com o sensor
  services/
    sensorMock.ts    # gera leituras simuladas do sensor
    seedData.ts      # dados iniciais (pontos já existentes no mapa)
    storage.ts       # wrapper do localStorage
  store/             # stores Zustand
  lib/
    classificacao.ts # converte leitura -> verde/amarelo/vermelho
    geo.ts           # utilidades de localização/distância
  pages/             # uma página por rota
  types.ts           # tipos compartilhados
docs/
  ESPECIFICACAO.md   # detalhe das 6 funcionalidades
  MODELO_DE_DADOS.md # tipos de dados e lógica do sensor simulado
```

## 5. As 6 funcionalidades (resumo)

Detalhamento completo em `docs/ESPECIFICACAO.md`. Em resumo:

1. **Mapa colaborativo** — cada teste vira um marcador colorido no mapa.
2. **Alerta de risco automático** — queda de qualidade dispara notificação
   (simulada) para usuários da região.
3. **Dicas de tratamento caseiro** — se reprovou, o app ensina o que fazer.
4. **Histórico e tendências** — gráficos da variação por ponto ao longo do tempo.
5. **Gamificação** — pontos, selos e ranking entre usuários/escolas.
6. **Botão de denúncia** — gera relatório pronto para a vigilância sanitária.

## 6. Como rodar (depois de criado)

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção
```

## 7. Convenções de código

- Componentes em **PascalCase**, hooks em `useAlgumaCoisa`.
- Tipos centralizados em `src/types.ts`; não duplicar definições.
- Nada de lógica de negócio dentro de componentes de UI — extrair para
  `services/` ou `lib/`.
- Comentários explicam o **porquê**, não o óbvio.
- Sempre que mexer no sensor simulado ou no modelo de dados, atualize também
  `docs/MODELO_DE_DADOS.md`.

## 8. Avisos importantes (não esquecer na UI)

- Em **toda tela com resultado de água**, exibir um aviso discreto e permanente:
  *"Protótipo com dados simulados — não use para decisões reais sobre consumo
  de água."*
- As dicas de tratamento caseiro são **educativas**. Incluir alerta de que, em
  caso de emergência sanitária, procurar a vigilância sanitária ou Defesa Civil.

## 9. Ordem sugerida de construção

1. Tipos + serviço de sensor simulado + seed data + storage.
2. Telas básicas e navegação.
3. Fluxo "novo teste" → classificação → resultado.
4. Mapa colaborativo.
5. Histórico/tendências.
6. Alertas, dicas de tratamento, gamificação, denúncia.
