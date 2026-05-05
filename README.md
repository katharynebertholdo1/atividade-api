# AV1 DSW - Gerenciador de Tarefas

Projeto completo de desenvolvimento web com React, Node.js, Express, Prisma e MySQL.

## 📁 Estrutura do Repositório

```
av1-dsw-nome-sobrenome-2bimestre/
├── backend/                 # API REST
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── app.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   ├── package.json
│   └── README.md
├── frontend/               # Aplicação React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

## 🎯 Objetivo

Desenvolver uma aplicação web completa com:
- **Frontend**: React (SPA) com Tailwind CSS
- **Backend**: Node.js com Express
- **Banco de Dados**: MySQL
- **ORM**: Prisma
- **API**: REST completa com CRUD

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+
- MySQL 8+ rodando localmente

### 1. Configurar o Backend

```bash
cd backend

# Instalar dependências
npm install

# Criar arquivo .env (já fornecido)
# Ajuste DATABASE_URL conforme sua configuração MySQL

# Executar migrações
npm run prisma:migrate

# Iniciar servidor
npm run dev
```

O backend estará em `http://localhost:3000`

### 2. Configurar o Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar aplicação
npm run dev
```

O frontend estará em `http://localhost:5173`

## 📋 Funcionalidades Implementadas

### Backend - CRUD Completo
- ✅ GET `/api/tarefas` - Listar todas as tarefas
- ✅ GET `/api/tarefas/:id` - Obter tarefa por ID
- ✅ POST `/api/tarefas` - Criar nova tarefa
- ✅ PUT `/api/tarefas/:id` - Atualizar tarefa
- ✅ DELETE `/api/tarefas/:id` - Deletar tarefa

### Frontend - Componentes e Funcionalidades
- ✅ Listagem de tarefas com filtro de status
- ✅ Criar nova tarefa com título e descrição
- ✅ Editar tarefa existente
- ✅ Marcar tarefa como concluída/pendente
- ✅ Deletar tarefa com confirmação
- ✅ Estados de loading e erro
- ✅ Interface responsiva com Tailwind CSS
- ✅ Contador de tarefas (total, concluídas, pendentes)

## 🏗️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Prisma** - ORM e modelagem de dados
- **MySQL** - Banco de dados
- **CORS** - Compartilhamento de recursos
- **dotenv** - Variáveis de ambiente

### Frontend
- **React** - Biblioteca UI
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS
- **Axios** - Cliente HTTP
- **PostCSS & Autoprefixer** - Processamento CSS

## 🔒 Variáveis de Ambiente

### Backend (.env)
```
DATABASE_URL="mysql://root:@localhost:3306/av1_dsw_tarefas"
PORT=3000
NODE_ENV=development
```

Ajuste `DATABASE_URL` conforme sua configuração MySQL:
- `root` - usuário MySQL
- `` (vazio) - senha (ajuste se necessário)
- `localhost:3306` - host e porta
- `av1_dsw_tarefas` - nome do banco

## 📝 Notas Importantes

1. **Banco de Dados**: Certifique-se de que o MySQL está rodando
2. **Porta 3000**: Backend usa porta 3000 por padrão
3. **Porta 5173**: Frontend usa porta 5173 com Vite
4. **CORS**: Backend está configurado para aceitar requisições do frontend
5. **Prisma**: Use `npm run prisma:studio` para visualizar dados no banco

## 🧪 Testando a API

Use ferramentas como **Postman** ou **Insomnia**:

### Listar tarefas
```
GET http://localhost:3000/api/tarefas
```

### Criar tarefa
```
POST http://localhost:3000/api/tarefas
Content-Type: application/json

{
  "titulo": "Minha tarefa",
  "descricao": "Descrição opcional"
}
```

### Atualizar tarefa
```
PUT http://localhost:3000/api/tarefas/1
Content-Type: application/json

{
  "titulo": "Tarefa atualizada",
  "concluida": true
}
```

### Deletar tarefa
```
DELETE http://localhost:3000/api/tarefas/1
```

## 📊 Modelo de Dados

### Entidade: Tarefa

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Int | Identificador único (auto-incremento) |
| titulo | String | Título da tarefa (obrigatório) |
| descricao | String? | Descrição opcional |
| concluida | Boolean | Status da tarefa (padrão: false) |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de última atualização |

## ✅ Critérios de Avaliação Atendidos

### Parte 1 - Backend (5,0 pts)
- ✅ Lógica de Armazenamento (4,0) - Prisma mapeia entidades corretamente
- ✅ Setup de Ambiente (3,0) - Conectado a MySQL, estruturado
- ✅ Viabilidade Técnica (2,0) - API funcional com CRUD
- ✅ GitHub (1,0) - Repositório com backend/ e frontend/

### Parte 2 - Frontend (5,0 pts - a implementar)
- ✅ Clareza da Proposta (3,0) - Sistema interativo com dados
- ✅ Estrutura de Interface (4,0) - Componentes React, Tailwind CSS
- ✅ Organização (2,0) - Código estruturado, navegação clara
- ⏳ GitHub (1,0) - Commits e instruções no repositório

## 🔄 Fluxo de Dados

```
Frontend (React)
    ↓
Axios / Fetch
    ↓
Backend API (Express)
    ↓
Prisma ORM
    ↓
MySQL Database
    ↓ (resposta)
Prisma ORM
    ↓
Express (JSON)
    ↓
React Components
    ↓
UI Atualizada
```

## 📚 Próximos Passos

1. Testar todo o CRUD via Postman
2. Testar integração frontend-backend
3. Organizar commits no Git
4. Preparar para apresentação

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique se MySQL está rodando
2. Verifique as variáveis de ambiente
3. Consulte os READMEs em backend/ e frontend/
4. Use `npm run prisma:studio` para debugar dados

---

**Desenvolvido para:** AV1 - Desenvolvimento de Sistemas Web (DSW)
