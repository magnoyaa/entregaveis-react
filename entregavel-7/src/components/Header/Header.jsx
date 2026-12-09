import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { ThemeContext } from '../../contexts/ThemeContext'
import Button from '../Button/Button'

function Header() {
  const { tema, alternarTema } = useContext(ThemeContext)

  function classe({ isActive }) {
    return `px-3 py-2 rounded font-medium ${
      isActive ? 'bg-white text-blue-700' : 'text-white hover:bg-blue-500 dark:hover:bg-gray-600'
    }`
  }

  return (
    <header className="sticky top-0 bg-blue-700 dark:bg-gray-800 shadow">
      <div className="max-w-3xl mx-auto px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-white text-lg font-bold">Antonio Magno</span>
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
