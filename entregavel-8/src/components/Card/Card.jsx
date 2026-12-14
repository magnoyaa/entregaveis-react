function Card({ titulo, children }) {
  return (
    <div className="bg-white dark:bg-slate-800 border-4 border-black dark:border-violet-400 rounded-lg shadow-[6px_6px_0_0_#000] dark:shadow-[6px_6px_0_0_#7c3aed] p-5 flex flex-col gap-3 transition-transform hover:-translate-y-1">
      {titulo && (
        <h2 className="font-game text-sm leading-relaxed text-violet-700 dark:text-yellow-300">{titulo}</h2>
      )}
      {children}
    </div>
  )
}

export default Card
