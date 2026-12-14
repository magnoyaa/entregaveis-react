import { useState, useEffect } from 'react'
import { ThemeContext } from './ThemeContext'

function ThemeProvider({ children }) {
  const [tema, setTema] = useState(localStorage.getItem('tema') || 'claro')

  useEffect(() => {
    if (tema === 'escuro') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema(tema === 'claro' ? 'escuro' : 'claro')
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider
