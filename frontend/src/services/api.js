import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const tarefasAPI = {
  // Listar todas as tarefas
  listar: async () => {
    try {
      const response = await api.get('/tarefas');
      return response.data;
    } catch (erro) {
      console.error('Erro ao listar tarefas:', erro);
      throw erro;
    }
  },

  // Obter uma tarefa por ID
  obterPorId: async (id) => {
    try {
      const response = await api.get(`/tarefas/${id}`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter tarefa:', erro);
      throw erro;
    }
  },

  // Criar nova tarefa
  criar: async (dados) => {
    try {
      const response = await api.post('/tarefas', dados);
      return response.data;
    } catch (erro) {
      console.error('Erro ao criar tarefa:', erro);
      throw erro;
    }
  },

  // Atualizar tarefa
  atualizar: async (id, dados) => {
    try {
      const response = await api.put(`/tarefas/${id}`, dados);
      return response.data;
    } catch (erro) {
      console.error('Erro ao atualizar tarefa:', erro);
      throw erro;
    }
  },

  // Deletar tarefa
  deletar: async (id) => {
    try {
      await api.delete(`/tarefas/${id}`);
    } catch (erro) {
      console.error('Erro ao deletar tarefa:', erro);
      throw erro;
    }
  },
};
