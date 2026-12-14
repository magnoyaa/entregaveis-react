function Button({ variant = 'primary', onClick, children }) {
  const estilos = {
    primary: 'bg-pink-500 hover:bg-pink-400 text-white',
    secondary: 'bg-cyan-300 hover:bg-cyan-200 text-black',
  }

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded font-bold border-2 border-black shadow-[3px_3px_0_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none ${estilos[variant]}`}
    >
      {children}
    </button>
  )
}

export default Button
