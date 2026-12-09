import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      <Header />
      <main className="flex-1 w-full max-w-3xl mx-auto p-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
