function Badge({ variant = 'info', children }) {
  const estilos = {
    info: 'bg-blue-100 text-blue-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
  }

  return (
    <span
      className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${estilos[variant]}`}
    >
      {children}
    </span>
  )
}

export default Badge
