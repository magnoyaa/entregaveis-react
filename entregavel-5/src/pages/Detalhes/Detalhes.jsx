import { useParams, Link } from 'react-router-dom'
import { itens } from '../../dados'

function Detalhes() {
  const { id } = useParams()
  const item = itens.find((i) => i.id === Number(id))

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-2">
      <h1 className="text-2xl font-bold text-gray-800">Detalhes</h1>
      <p className="text-gray-500">ID na URL: {id}</p>
      {item ? (
        <>
          <h2 className="text-lg font-bold text-gray-800">{item.nome}</h2>
          <p className="text-gray-600">{item.descricao}</p>
        </>
      ) : (
        <p className="text-red-600">Item não encontrado.</p>
      )}
      <Link to="/listagem" className="text-blue-600 hover:underline">
        Voltar para a listagem
      </Link>
    </div>
  )
}

export default Detalhes
