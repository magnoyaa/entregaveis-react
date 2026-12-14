import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { ThemeContext } from '../../contexts/ThemeContext'
import Button from '../Button/Button'

function Header() {
  const { tema, alternarTema } = useContext(ThemeContext)

  function classe({ isActive }) {
    return `px-3 py-2 rounded font-bold border-2 ${
      isActive
        ? 'bg-yellow-300 text-black border-black'
        : 'text-white border-transparent hover:bg-violet-500 dark:hover:bg-violet-800'
    }`
  }

  return (
    <header className="sticky top-0 z-10 bg-violet-600 dark:bg-violet-950 border-b-4 border-black">
      <div className="max-w-3xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2 font-game text-sm text-yellow-300">
          <span className="w-4 h-4 bg-pink-500 border-2 border-black"></span>
          Antonio Magno
        </span>
        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/" end className={classe}>
            Home
          </NavLink>
          <NavLink to="/sobre" className={classe}>
            Sobre
          </NavLink>
          <NavLink to="/projetos" className={classe}>
            Projetos
          </NavLink>
          <Button variant="secondary" onClick={alternarTema}>
            {tema === 'claro' ? 'Tema escuro' : 'Tema claro'}
          </Button>
        </nav>
      </div>
    </header>
  )
}

export default Header
