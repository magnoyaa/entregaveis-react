import { useState } from 'react'

function Contador() {
  const [contagem, setContagem] = useState(0)

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-3">
      <h2 className="text-lg font-bold text-gray-800">Contador</h2>
      <p className="text-3xl font-bold text-gray-800">{contagem}</p>
      <div className="flex gap-3">
        <button
          onClick={() => setContagem(contagem - 1)}
          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium"
        >
          -1
        </button>
        <button
          onClick={() => setContagem(contagem + 1)}
          className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium"
        >
          +1
        </button>
        <button
          onClick={() => setContagem(0)}
          className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-medium"
        >
          Zerar
        </button>
      </div>
    </div>
  )
}

export default Contador
