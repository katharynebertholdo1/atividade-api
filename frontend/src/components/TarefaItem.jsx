export function TarefaItem({ tarefa, onToggle, onEdit, onDelete, loading }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-3 flex items-start justify-between hover:shadow-lg transition">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => onToggle(tarefa.id)}
            className="w-5 h-5 text-green-500 rounded cursor-pointer"
            disabled={loading}
          />
          <div>
            <h3 className={`text-lg font-semibold ${tarefa.concluida ? 'line-through text-gray-400' : 'text-gray-800'}`}>
              {tarefa.titulo}
            </h3>
            {tarefa.descricao && (
              <p className="text-sm text-gray-600 mt-1">
                {tarefa.descricao}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-2">
              Criada em: {new Date(tarefa.createdAt).toLocaleString('pt-BR')}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 ml-4">
        <button
          onClick={() => onEdit(tarefa.id)}
          disabled={loading}
          className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white font-bold py-1 px-3 rounded text-sm transition"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(tarefa.id)}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-bold py-1 px-3 rounded text-sm transition"
        >
          Deletar
        </button>
      </div>
    </div>
  );
}
