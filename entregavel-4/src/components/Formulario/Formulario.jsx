import { useState } from 'react'

function Formulario({ aoAdicionar }) {
  const [texto, setTexto] = useState('')

  function enviar(e) {
    e.preventDefault()
    if (texto.trim() === '') {
      return
    }
    aoAdicionar(texto)
    setTexto('')
  }

  return (
    <form onSubmit={enviar} className="flex gap-3">
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite uma tarefa"
        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium"
      >
        Adicionar
      </button>
    </form>
  )
}

export default Formulario
