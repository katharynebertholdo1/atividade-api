import { Router } from 'express';
import { TarefaController } from '../controllers/TarefaController.js';

const router = Router();

// Rotas de tarefas
router.get('/tarefas', TarefaController.listar);
router.get('/tarefas/:id', TarefaController.obterPorId);
router.post('/tarefas', TarefaController.criar);
router.put('/tarefas/:id', TarefaController.atualizar);
router.delete('/tarefas/:id', TarefaController.deletar);

export default router;
