import { NavLink } from 'react-router-dom'

function NavBar() {
  function classe({ isActive }) {
    return `px-3 py-2 rounded font-medium ${
      isActive ? 'bg-white text-blue-700' : 'text-white hover:bg-blue-500'
    }`
  }

  return (
    <nav className="sticky top-0 bg-blue-700 shadow">
      <div className="max-w-3xl mx-auto px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-white text-lg font-bold">Meu App</span>
        <div className="flex gap-2">
          <NavLink to="/" end className={classe}>
            Home
          </NavLink>
          <NavLink to="/listagem" className={classe}>
            Listagem
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
