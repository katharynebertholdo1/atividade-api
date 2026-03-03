# AV1 - API Node.js (Parte 1)

Projeto mínimo para AV1: Node + Express com dados em memória.

Como rodar (PowerShell):

```powershell
cd c:\Users\martins_alves01\api
npm install
npm run dev
```

Rotas:
- GET /tarefas  -> lista tarefas (200)
- POST /tarefas -> cria tarefa com { "titulo": "..." } (201) ou 400 se faltar título

Observações: o projeto usa ES Modules ("type": "module" no package.json).
