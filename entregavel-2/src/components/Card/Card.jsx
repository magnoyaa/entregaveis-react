function Card({ titulo, descricao, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-3">
      <h2 className="text-lg font-bold text-gray-800">{titulo}</h2>
      <p className="text-gray-600">{descricao}</p>
      {children}
    </div>
  )
}

export default Card
