import { TarefaItem } from './TarefaItem';

export function TarefaList({ tarefas, onToggle, onEdit, onDelete, loading, erro }) {
  if (erro) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
        <p className="font-bold">Erro</p>
        <p>{erro}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p className="ml-4 text-gray-600">Carregando tarefas...</p>
      </div>
    );
  }

  if (tarefas.length === 0) {
    return (
      <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4">
        <p className="font-bold">Nenhuma tarefa cadastrada</p>
        <p>Crie sua primeira tarefa para começar!</p>
      </div>
    );
  }

  const concluidas = tarefas.filter(t => t.concluida).length;
  const pendentes = tarefas.length - concluidas;

  return (
    <div>
      <div className="mb-4 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <span className="font-bold">{tarefas.length}</span> tarefa(s) no total
          • <span className="font-bold text-green-600">{concluidas}</span> concluída(s)
          • <span className="font-bold text-orange-600">{pendentes}</span> pendente(s)
        </p>
      </div>

      <div>
        {tarefas.map((tarefa) => (
          <TarefaItem
            key={tarefa.id}
            tarefa={tarefa}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            loading={loading}
          />
        ))}
      </div>
    </div>
  );
}
