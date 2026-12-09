function Lista({ tarefas, aoAlternar }) {
  return (
    <ul className="flex flex-col gap-2">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className="flex items-center justify-between border border-gray-200 rounded p-3"
        >
          <span className={tarefa.feita ? 'line-through text-gray-400' : 'text-gray-800'}>
            {tarefa.texto}
          </span>
          <button
            onClick={() => aoAlternar(tarefa.id)}
            className={`px-3 py-1 rounded text-sm text-white ${
              tarefa.feita ? 'bg-gray-500 hover:bg-gray-600' : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {tarefa.feita ? 'Desfazer' : 'Concluir'}
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
