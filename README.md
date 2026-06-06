# Gota 💧

Protótipo navegável de **monitoramento colaborativo da qualidade da água** —
"um Waze da água". Cada teste vira um ponto colorido no mapa da comunidade.

> ⚠️ **Protótipo com dados simulados.** Não há sensor real nem backend: as
> leituras são geradas por um mock interno e tudo é persistido no `localStorage`.
> Não use para decisões reais sobre consumo de água.

## Rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # build de produção
npm run preview  # serve o build
```

## Stack

React 18 + TypeScript · Vite · Tailwind CSS · React Router · Zustand ·
Leaflet/react-leaflet (mapa, tiles OpenStreetMap) · Recharts (gráficos) ·
lucide-react (ícones) · localStorage (persistência).

## Funcionalidades

1. **Mapa colaborativo** — marcadores coloridos pelo estado (verde/amarelo/
   vermelho), popups, filtros (estado/período/fonte) e agrupamento (clustering).
2. **Alertas de risco** — central de alertas, geração automática quando um ponto
   piora, e botões para **simular eventos** (enchente / cano rompido) em demos.
3. **Dicas de tratamento caseiro** — fervura, cloração, filtro PET e SODIS,
   selecionadas conforme o problema detectado.
4. **Histórico e tendências** — gráfico por parâmetro (Recharts), faixa de estado
   ao longo do tempo, seletor de período e insights automáticos (inclui o padrão
   plantado "piora após chuvas").
5. **Gamificação** — pontos, selos e ranking de pessoas e escolas.
6. **Denúncia** — relatório pronto para a vigilância sanitária, com protocolo
   fictício e opção de imprimir/salvar PDF.

E o **fluxo central** "Fazer um novo teste": fonte → local → leitura do sensor →
resultado classificado → publica no mapa, soma pontos e (se houver risco) abre
dicas, denúncia e dispara alerta.

## Estrutura

Veja `CLAUDE.md` (contexto do projeto e convenções), `docs/ESPECIFICACAO.md`
(detalhe das funcionalidades) e `docs/MODELO_DE_DADOS.md` (tipos, faixas de
parâmetros e lógica do sensor simulado — a "fonte da verdade" dos dados).

Dica de demonstração: o botão **Resetar protótipo** (em *Perfil*) recarrega os
dados de seed a qualquer momento.
