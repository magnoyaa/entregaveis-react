function Card({ titulo, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow p-5 flex flex-col gap-2">
      <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">{titulo}</h2>
      {children}
    </div>
  )
}

export default Card
