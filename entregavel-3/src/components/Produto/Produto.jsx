import { useState } from 'react'

function Produto({ produto, aoAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  function clicar() {
    aoAdicionar(produto)
    setAdicionado(true)
    setTimeout(() => setAdicionado(false), 1000)
  }

  return (
    <div className="flex items-center justify-between border border-gray-200 rounded p-3">
      <div>
        <p className="font-medium text-gray-800">{produto.nome}</p>
        <p className="text-gray-600">R$ {produto.preco.toFixed(2).replace('.', ',')}</p>
      </div>
      <button
        onClick={clicar}
        className={`px-4 py-2 rounded font-medium text-white transition-colors ${
          adicionado ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {adicionado ? 'Adicionado!' : 'Adicionar'}
      </button>
    </div>
  )
}

export default Produto
