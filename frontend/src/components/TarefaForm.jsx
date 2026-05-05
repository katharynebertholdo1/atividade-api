import { useState } from 'react';

export function TarefaForm({ onSubmit, loading, tarefaInicial = null }) {
  const [titulo, setTitulo] = useState(tarefaInicial?.titulo || '');
  const [descricao, setDescricao] = useState(tarefaInicial?.descricao || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (titulo.trim() === '') {
      alert('O título é obrigatório!');
      return;
    }

    onSubmit({
      titulo: titulo.trim(),
      descricao: descricao.trim(),
    });

    // Limpar formulário
    setTitulo('');
    setDescricao('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {tarefaInicial ? 'Editar Tarefa' : 'Adicionar Nova Tarefa'}
      </h2>
      
      <div className="mb-4">
        <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-2">
          Título *
        </label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Digite o título da tarefa"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          disabled={loading}
        />
      </div>

      <div className="mb-6">
        <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-2">
          Descrição
        </label>
        <textarea
          id="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Digite a descrição da tarefa (opcional)"
          rows="4"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
      >
        {loading ? 'Processando...' : (tarefaInicial ? 'Atualizar' : 'Criar Tarefa')}
      </button>
    </form>
  );
}
