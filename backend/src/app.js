import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tarefasRoutes from './routes/tarefas.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// Rotas
app.use('/api', tarefasRoutes);

// Rota de teste
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'Backend rodando com sucesso!' });
});

// Iniciando servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}/api/health`);
});
