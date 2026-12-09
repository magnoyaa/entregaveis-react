function Carrinho({ itens, total, aoRemover }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-3">
      <h2 className="text-lg font-bold text-gray-800">Carrinho</h2>
      {itens.length === 0 ? (
        <p className="text-gray-500">O carrinho está vazio.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {itens.map((item, indice) => (
            <li
              key={`${item.id}-${indice}`}
              className="flex items-center justify-between border-b border-gray-100 pb-2"
            >
              <span className="text-gray-800">
                {item.nome} - R$ {item.preco.toFixed(2).replace('.', ',')}
              </span>
              <button
                onClick={() => aoRemover(indice)}
                className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-sm"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="text-lg font-bold text-gray-800">
        Total: R$ {total.toFixed(2).replace('.', ',')}
      </p>
    </div>
  )
}

export default Carrinho
