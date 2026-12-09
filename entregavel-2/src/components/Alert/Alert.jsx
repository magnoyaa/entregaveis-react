function Alert({ variant = 'success', children }) {
  const estilos = {
    success: 'bg-green-100 text-green-800 border-green-400',
    error: 'bg-red-100 text-red-800 border-red-400',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-400',
  }

  return (
    <div className={`border-l-4 px-4 py-3 rounded ${estilos[variant]}`}>
      {children}
    </div>
  )
}

export default Alert
