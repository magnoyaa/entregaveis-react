import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'

function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <main className="max-w-3xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
