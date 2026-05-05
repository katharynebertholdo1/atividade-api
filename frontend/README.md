# Frontend - AV1 DSW

Aplicação React com Tailwind CSS para gerenciamento de tarefas.

## 📋 Requisitos

- Node.js 16+
- npm ou yarn
- Backend rodando em http://localhost:3000

## 🚀 Instalação

1. Entre na pasta frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

## ▶️ Executando em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🏗️ Build para produção

```bash
npm run build
```

## 👀 Visualizar build de produção

```bash
npm run preview
```

## 🛠️ Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── TarefaForm.jsx
│   │   ├── TarefaList.jsx
│   │   └── TarefaItem.jsx
│   ├── pages/           # Páginas da aplicação
│   │   └── HomePage.jsx
│   ├── services/        # Serviços (API, utilitários)
│   │   └── api.js
│   ├── App.jsx          # Componente raiz
│   ├── main.jsx         # Ponto de entrada
│   └── index.css        # Estilos Tailwind
├── index.html           # HTML principal
├── vite.config.js       # Configuração Vite
├── tailwind.config.js   # Configuração Tailwind
├── postcss.config.js    # Configuração PostCSS
├── package.json
└── README.md
```

## 🎨 Tailwind CSS

O projeto usa Tailwind CSS para estilização. Para customizar, edite `tailwind.config.js`.

## 🔌 API

A aplicação se conecta à API em `http://localhost:3000/api`.

Endpoints disponíveis:
- `GET /api/tarefas` - Listar todas as tarefas
- `GET /api/tarefas/:id` - Obter tarefa por ID
- `POST /api/tarefas` - Criar nova tarefa
- `PUT /api/tarefas/:id` - Atualizar tarefa
- `DELETE /api/tarefas/:id` - Deletar tarefa

## ✨ Funcionalidades

- ✅ Listar tarefas
- ✅ Criar nova tarefa
- ✅ Editar tarefa existente
- ✅ Marcar tarefa como concluída/pendente
- ✅ Deletar tarefa
- ✅ Estados de loading e erro
- ✅ Interface responsiva com Tailwind CSS

## 🔗 Integração com Backend

A integração é feita através do arquivo `src/services/api.js` utilizando Axios.
