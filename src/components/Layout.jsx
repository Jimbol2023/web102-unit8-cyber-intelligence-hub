import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

function Layout() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>Cyber Intelligence Hub · A safe, educational community project</p>
      </footer>
    </div>
  )
}

export default Layout
