# Lista de Tarefas

Projeto feito como exercício final do módulo de React + styled-components. É uma lista de tarefas simples, mas com tema claro/escuro e organização por componentes separados.

## O que tem

- Adicionar tarefas
- Marcar como concluída
- Remover tarefas
- Filtrar entre todas, ativas e concluídas
- Alternar entre tema claro e escuro

## Como rodar

Depois de clonar/extrair o projeto:

\`\`\`bash
npm install
npm run dev
\`\`\`

Vai abrir em `http://localhost:5173`.

## Estrutura

\`\`\`
src/
├── components/
│ ├── Header.jsx
│ ├── TarefaItem.jsx
│ ├── FormularioTarefa.jsx
│ └── Filtros.jsx
├── styles/
│ ├── GlobalStyle.js
│ ├── themes.js
│ └── components/
│ ├── Header.styles.js
│ └── Tarefa.styles.js
├── App.jsx
└── main.jsx
\`\`\`

A lógica principal (estado das tarefas, filtro, tema) fica no App.jsx. Os componentes recebem tudo via props e só cuidam da exibição. Os estilos ficam separados em arquivos próprios usando styled-components, e os temas (cores claro/escuro) ficam em themes.js.

## Tecnologias

- React
- Vite
- styled-components
