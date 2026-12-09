function Button({ variant = 'primary', onClick, children }) {
  const estilos = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-white',
  }

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded font-medium transition-colors ${estilos[variant]}`}
    >
      {children}
    </button>
  )
}

export default Button
