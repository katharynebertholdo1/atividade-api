import { useState, useEffect } from 'react';
import { TarefaForm } from '../components/TarefaForm';
import { TarefaList } from '../components/TarefaList';
import { tarefasAPI } from '../services/api';

export function HomePage() {
  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);
  const [editando, setEditando] = useState(null);

  // Carregar tarefas ao montar componente
  useEffect(() => {
    carregarTarefas();
  }, []);

  const carregarTarefas = async () => {
    try {
      setLoading(true);
      setErro(null);
      const dados = await tarefasAPI.listar();
      setTarefas(dados);
    } catch (e) {
      setErro('Não foi possível carregar as tarefas. Verifique se o backend está rodando.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCriarOuAtualizar = async (dados) => {
    try {
      setLoading(true);
      setErro(null);

      if (editando) {
        // Atualizar tarefa
        const tarefaAtualizada = await tarefasAPI.atualizar(editando, dados);
        setTarefas(tarefas.map(t => t.id === editando ? tarefaAtualizada : t));
        setEditando(null);
        alert('Tarefa atualizada com sucesso!');
      } else {
        // Criar nova tarefa
        const novaTarefa = await tarefasAPI.criar(dados);
        setTarefas([novaTarefa, ...tarefas]);
        alert('Tarefa criada com sucesso!');
      }
    } catch (e) {
      setErro('Erro ao salvar a tarefa. Tente novamente.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTarefa = async (id) => {
    try {
      setLoading(true);
      const tarefa = tarefas.find(t => t.id === id);
      const tarefaAtualizada = await tarefasAPI.atualizar(id, {
        concluida: !tarefa.concluida
      });
      setTarefas(tarefas.map(t => t.id === id ? tarefaAtualizada : t));
    } catch (e) {
      setErro('Erro ao atualizar tarefa.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEditarTarefa = (id) => {
    setEditando(id);
    // Scroll para o formulário
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeletarTarefa = async (id) => {
    if (!confirm('Tem certeza que deseja deletar esta tarefa?')) {
      return;
    }

    try {
      setLoading(true);
      setErro(null);
      await tarefasAPI.deletar(id);
      setTarefas(tarefas.filter(t => t.id !== id));
      alert('Tarefa deletada com sucesso!');
    } catch (e) {
      setErro('Erro ao deletar a tarefa.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const tarefaEditando = editando ? tarefas.find(t => t.id === editando) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📋 Gerenciador de Tarefas
          </h1>
          <p className="text-gray-600">
            Organize suas atividades e acompanhe seu progresso
          </p>
        </div>

        {/* Form */}
        <TarefaForm
          onSubmit={handleCriarOuAtualizar}
          loading={loading}
          tarefaInicial={tarefaEditando}
        />

        {/* Botão para cancelar edição */}
        {editando && (
          <button
            onClick={() => setEditando(null)}
            className="w-full mb-6 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition"
          >
            Cancelar Edição
          </button>
        )}

        {/* Lista */}
        <TarefaList
          tarefas={tarefas}
          onToggle={handleToggleTarefa}
          onEdit={handleEditarTarefa}
          onDelete={handleDeletarTarefa}
          loading={loading}
          erro={erro}
        />
      </div>
    </div>
  );
}
