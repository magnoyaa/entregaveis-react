import { Link } from 'react-router-dom'
import { itens } from '../../dados'

function Listagem() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-800">Listagem</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {itens.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-lg shadow p-4 flex flex-col gap-2"
          >
            <h2 className="text-lg font-bold text-gray-800">{item.nome}</h2>
            <Link to={`/item/${item.id}`} className="text-blue-600 hover:underline">
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Listagem
