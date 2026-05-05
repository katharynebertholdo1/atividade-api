# Backend - AV1 DSW

API REST para gerenciamento de tarefas com Node.js, Express e Prisma.

## 📋 Requisitos

- Node.js 16+
- MySQL 8+
- npm ou yarn

## 🚀 Instalação

1. Entre na pasta backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o banco de dados criando um arquivo `.env`:
```
DATABASE_URL="mysql://root:@localhost:3306/av1_dsw_tarefas"
PORT=3000
```

4. Execute as migrações do Prisma:
```bash
npm run prisma:migrate
```

## ▶️ Executando

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📡 Endpoints da API

### Listar todas as tarefas
```
GET /api/tarefas
```

### Obter tarefa por ID
```
GET /api/tarefas/:id
```

### Criar nova tarefa
```
POST /api/tarefas
Content-Type: application/json

{
  "titulo": "Minha tarefa",
  "descricao": "Descrição da tarefa" (opcional)
}
```

### Atualizar tarefa
```
PUT /api/tarefas/:id
Content-Type: application/json

{
  "titulo": "Título atualizado",
  "descricao": "Descrição atualizada",
  "concluida": true
}
```

### Deletar tarefa
```
DELETE /api/tarefas/:id
```

## 🛠️ Estrutura do Projeto

```
backend/
├── src/
│   ├── controllers/      # Lógica de negócio
│   ├── routes/          # Definição de rotas
│   └── app.js           # Configuração Express
├── prisma/
│   └── schema.prisma    # Modelo do banco de dados
├── .env                 # Variáveis de ambiente
├── package.json
└── README.md
```

## 🔌 Prisma

Visualizar dados com Prisma Studio:
```bash
npm run prisma:studio
```

## 📝 Notas

- Certifique-se de que o MySQL está rodando
- A URL de conexão pode ser ajustada no `.env`
- Use uma ferramenta como Postman ou Insomnia para testar os endpoints
