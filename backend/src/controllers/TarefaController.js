import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class TarefaController {
  // GET todas as tarefas
  static async listar(req, res) {
    try {
      const tarefas = await prisma.tarefa.findMany({
        orderBy: { createdAt: 'desc' }
      });
      res.status(200).json(tarefas);
    } catch (erro) {
      console.error('Erro ao listar tarefas:', erro);
      res.status(500).json({ erro: 'Erro ao listar tarefas' });
    }
  }

  // GET tarefa por ID
  static async obterPorId(req, res) {
    try {
      const { id } = req.params;
      const tarefa = await prisma.tarefa.findUnique({
        where: { id: parseInt(id) }
      });

      if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
      }

      res.status(200).json(tarefa);
    } catch (erro) {
      console.error('Erro ao obter tarefa:', erro);
      res.status(500).json({ erro: 'Erro ao obter tarefa' });
    }
  }

  // POST criar nova tarefa
  static async criar(req, res) {
    try {
      const { titulo, descricao } = req.body;

      if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
        return res.status(400).json({ erro: 'Título é obrigatório e deve ser uma string' });
      }

      const tarefa = await prisma.tarefa.create({
        data: {
          titulo: titulo.trim(),
          descricao: descricao?.trim() || null,
          concluida: false
        }
      });

      res.status(201).json(tarefa);
    } catch (erro) {
      console.error('Erro ao criar tarefa:', erro);
      res.status(500).json({ erro: 'Erro ao criar tarefa' });
    }
  }

  // PUT atualizar tarefa
  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { titulo, descricao, concluida } = req.body;

      // Verificar se tarefa existe
      const tarefaExistente = await prisma.tarefa.findUnique({
        where: { id: parseInt(id) }
      });

      if (!tarefaExistente) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
      }

      // Preparar dados para atualização
      const dadosAtualizacao = {};
      if (titulo !== undefined) {
        if (typeof titulo !== 'string' || titulo.trim() === '') {
          return res.status(400).json({ erro: 'Título deve ser uma string não vazia' });
        }
        dadosAtualizacao.titulo = titulo.trim();
      }
      if (descricao !== undefined) {
        dadosAtualizacao.descricao = descricao?.trim() || null;
      }
      if (concluida !== undefined) {
        dadosAtualizacao.concluida = Boolean(concluida);
      }

      const tarefa = await prisma.tarefa.update({
        where: { id: parseInt(id) },
        data: dadosAtualizacao
      });

      res.status(200).json(tarefa);
    } catch (erro) {
      console.error('Erro ao atualizar tarefa:', erro);
      res.status(500).json({ erro: 'Erro ao atualizar tarefa' });
    }
  }

  // DELETE deletar tarefa
  static async deletar(req, res) {
    try {
      const { id } = req.params;

      // Verificar se tarefa existe
      const tarefaExistente = await prisma.tarefa.findUnique({
        where: { id: parseInt(id) }
      });

      if (!tarefaExistente) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
      }

      await prisma.tarefa.delete({
        where: { id: parseInt(id) }
      });

      res.status(204).send();
    } catch (erro) {
      console.error('Erro ao deletar tarefa:', erro);
      res.status(500).json({ erro: 'Erro ao deletar tarefa' });
    }
  }
}
