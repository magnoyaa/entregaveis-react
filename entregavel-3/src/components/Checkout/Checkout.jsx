import { useState } from 'react'

function Checkout({ aoFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState(false)
  const [enviado, setEnviado] = useState(false)

  function enviar(e) {
    e.preventDefault()
    if (nome.trim() === '') {
      setErro(true)
      setEnviado(false)
    } else {
      setErro(false)
      setEnviado(true)
      aoFinalizar()
    }
  }

  return (
    <form
      onSubmit={enviar}
      className="bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-3"
    >
      <h2 className="text-lg font-bold text-gray-800">Checkout</h2>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Nome</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 ${
            erro ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
        {erro && <p className="text-sm text-red-600">O nome é obrigatório.</p>}
      </div>
      <button
        type="submit"
        className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium"
      >
        Finalizar compra
      </button>
      {enviado && (
        <p className="border-l-4 border-green-400 bg-green-100 text-green-800 px-4 py-3 rounded">
          Compra finalizada, {nome}! Obrigado.
        </p>
      )}
    </form>
  )
}

export default Checkout
