import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const navClassName = ({ isActive }) =>
    isActive ? 'nav-link nav-link-active' : 'nav-link'

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Cyber Intelligence Hub home">
          <span className="brand-mark" aria-hidden="true">CI</span>
          <span>
            <strong>Cyber Intelligence Hub</strong>
            <small>Threats · Tools · Knowledge</small>
          </span>
        </Link>

        <div className="nav-links">
          <NavLink className={navClassName} to="/" end>Home</NavLink>
          <NavLink className={navClassName} to="/create">Create Post</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
