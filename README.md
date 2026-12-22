# App de Treino Micael — Estrutura Modular

Projeto particionado com **ES Modules nativos** (`<script type="module">`), pronto para rodar direto no **GitHub Pages** sem precisar de build ou instalação de pacotes.

## Mapa dos Arquivos (onde mexer em cada atualização)

- `index.html` — Estrutura das abas, cabeçalho e modais (sem CSS nem JS inline).
- `manifest.json` e `sw.js` — Suporte PWA para instalar na tela inicial, funcionar offline na academia e melhorar notificações.
- `assets/logo.jpg` — Logo/ícone extraído do base64 original (evita duplicação no HTML).
- `css/styles.css` — Todo o visual, cores, responsividade e animações.
- `js/config.js` — URL padrão do Google Apps Script e chave do `localStorage`.
- `js/state.js` — Estado central (`appState`), datas/semanas ISO, cálculo de prontidão e helpers compartilhados.
- `js/app.js` — Ponto de entrada, troca de abas e registro das funções no `window`.

### Dados (`js/data/`)
- `js/data/treinos.js` — Todos os treinos (`seg`, `ter`, `qui`, `sex`), exercícios, séries, reps e variações.
- `js/data/equipamentos.js` — Observações por variação, desenhos SVG dos aparelhos e passo a passo "Como Fazer".
- `js/data/aquecimento.js` — Protocolos de aquecimento pré-jogo (Quinta 22h, Domingo) e pós-jogo.
- `js/data/anatomia-dados.js` — Músculos agonistas/sinergistas/antagonistas e tipos de animação biomecânica.

### Módulos de Funcionalidade (`js/modules/`)
- `js/modules/treino.js` — Tela principal de treino, cronômetro da sessão, recolhimento automático de concluídos e registro de séries.
- `js/modules/fotos.js` — Módulo centralizado de fotos reais (`free-exercise-db`), cache em memória e controlador único de animação dos cards.
- `js/modules/cardio.js` — Registro de cardio pós-treino, presets por dia e recolhimento automático ao concluir.
- `js/modules/fadiga.js` — Índice de Hooper, fadiga pós-jogo e banner de prontidão.
- `js/modules/corpo.js` — Aba de dados corporais (peso, IMC, cintura/estatura, massa magra).
- `js/modules/desempenho.js` — Gráficos SVG, métricas por grupo muscular, cardio, PRs e exclusão de histórico.
- `js/modules/avaliacao.js` — Avaliação Inteligente do Desempenho (Score 0–100, 5 pilares, pontos fortes e plano de ação).
- `js/modules/aquecimento.js` — Tela de aquecimento com recolhimento automático de etapas concluídas.
- `js/modules/anatomia.js` — Modal de anatomia, animação 60fps e guia de execução.
- `js/modules/calendario.js` — Modal de calendário semanal/mensal.
- `js/modules/gerenciar.js` — Adicionar/remover exercícios customizados e gerenciar sessões salvas.
- `js/modules/sync.js` — Sincronização com Google Sheets, backup automático, reset e resumo WhatsApp.
- `js/modules/notificacoes.js` — Timer de descanso, alarme WAV/WebAudio, WakeLock e notificações.

## Como subir para o GitHub Pages

1. Descompacte o arquivo `.zip`.
2. Envie todos os arquivos e pastas (`index.html`, `assets/`, `css/`, `js/`, `README.md`) para a raiz do seu repositório no GitHub (substituindo o `index.html` antigo).
3. Aguarde ~1 minuto para o GitHub Pages publicar.

> **Nota para testes no PC:** Como o projeto usa ES Modules (`type="module"`), abrir o `index.html` com duplo clique (`file://`) é bloqueado pelo navegador por segurança (CORS). Para testar localmente, use a extensão **Live Server** no VS Code ou rode `python -m http.server` na pasta do projeto. No GitHub Pages funciona normalmente.
