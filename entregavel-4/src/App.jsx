import { useState, useEffect } from 'react'
import Formulario from './components/Formulario/Formulario'
import Lista from './components/Lista/Lista'
import Tempo from './components/Tempo/Tempo'

function App() {
  const [tarefas, setTarefas] = useState([])

  function adicionar(texto) {
    const nova = { id: Date.now(), texto: texto, feita: false }
    setTarefas([...tarefas, nova])
  }

  function alternar(id) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, feita: !tarefa.feita } : tarefa
      )
    )
  }

  const pendentes = tarefas.filter((tarefa) => !tarefa.feita).length

  useEffect(() => {
    document.title = `${pendentes} tarefas pendentes`
  }, [pendentes])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Gerenciador de tarefas</h1>
        <Formulario aoAdicionar={adicionar} />
        <Lista tarefas={tarefas} aoAlternar={alternar} />
        <p className="text-gray-700">{pendentes} tarefas pendentes</p>
        <Tempo />
      </div>
    </div>
  )
}

export default App
