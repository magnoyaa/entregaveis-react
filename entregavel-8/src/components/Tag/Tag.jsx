function Tag({ variant = 'amarela', children }) {
  const estilos = {
    amarela: 'bg-yellow-300 text-black',
    azul: 'bg-cyan-300 text-black',
  }

  return (
    <span
      className={`px-2 py-1 rounded border-2 border-black text-xs font-bold ${estilos[variant]}`}
    >
      {children}
    </span>
  )
}

export default Tag
