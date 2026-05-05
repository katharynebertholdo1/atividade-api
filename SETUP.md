# 🚀 Guia de Inicialização Rápida

## Pré-requisitos

Certifique-se de ter instalado:
- **Node.js** 16 ou superior - [Download](https://nodejs.org)
- **MySQL** 8 ou superior - [Download](https://dev.mysql.com/downloads/mysql/)

## 1️⃣ Preparar o Banco de Dados MySQL

### No MySQL Workbench ou CLI:

```sql
-- Criar banco de dados
CREATE DATABASE av1_dsw_tarefas;

-- Criar usuário (opcional, se quiser usar root com senha)
CREATE USER 'av1_user'@'localhost' IDENTIFIED BY 'senha123';
GRANT ALL PRIVILEGES ON av1_dsw_tarefas.* TO 'av1_user'@'localhost';
FLUSH PRIVILEGES;
```

### Ajustar .env do Backend

Arquivo: `backend/.env`

```
DATABASE_URL="mysql://root:@localhost:3306/av1_dsw_tarefas"
PORT=3000
NODE_ENV=development
```

**Opções comuns:**
- Se usa root sem senha: `mysql://root:@localhost:3306/av1_dsw_tarefas`
- Se usa root com senha: `mysql://root:senha@localhost:3306/av1_dsw_tarefas`
- Se criou usuário: `mysql://av1_user:senha123@localhost:3306/av1_dsw_tarefas`

## 2️⃣ Instalar Dependências

### Backend
```bash
cd backend
npm install
npm run prisma:migrate    # Cria as tabelas no banco
```

### Frontend
```bash
cd frontend
npm install
```

## 3️⃣ Executar a Aplicação

Abra **dois terminais**:

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
✅ Servidor rodará em: `http://localhost:3000`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Aplicação rodará em: `http://localhost:5173`

## ✅ Verificação Rápida

1. Abra o navegador e acesse: `http://localhost:5173`
2. Você deve ver a página "Gerenciador de Tarefas"
3. Tente criar uma tarefa - ela deve aparecer imediatamente
4. Tente editar, completar e deletar - tudo deve funcionar

## 📡 Testar API com Postman/Insomnia

### Listar tarefas
```
GET http://localhost:3000/api/tarefas
```

### Criar tarefa
```
POST http://localhost:3000/api/tarefas
Content-Type: application/json

{
  "titulo": "Primeira Tarefa",
  "descricao": "Descrição da tarefa"
}
```

## 🆘 Erros Comuns

### Erro: "Can't connect to MySQL"
- Verifique se MySQL está rodando
- Verifique a DATABASE_URL no `.env`
- Verifique credenciais (usuário/senha)

### Erro: "Port 3000 already in use"
- Altere `PORT` no `.env` do backend
- Ou encerre o processo que está usando a porta

### Erro: "CORS error"
- Certifique-se de que o backend está rodando
- Verifique se a URL da API está correta em `frontend/src/services/api.js`

### Erro: "Prisma not found"
- Rode `npm run prisma:generate` no backend

## 🔄 Resetar Dados (se necessário)

```bash
# No backend:
cd backend
npm run prisma:migrate reset
# Confirme com 'y' para resetar o banco
```

## 📚 Documentação

- Instruções detalhadas: Leia `backend/README.md` e `frontend/README.md`
- Schema do banco: `backend/prisma/schema.prisma`
- Código da API: `backend/src/controllers/TarefaController.js`
- Componentes React: `frontend/src/components/`

## 🎉 Pronto!

Seu projeto está pronto para:
- ✅ Ser testado localmente
- ✅ Ser apresentado para o professor
- ✅ Ser enviado para o GitHub
- ✅ Ser expandido com novas funcionalidades (Parte 2)
