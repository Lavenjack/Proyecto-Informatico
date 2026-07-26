import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <NavLink to="/" className="brand">
          <span className="dot"></span>
          soporte.tecnico
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Inicio
          </NavLink>
          <NavLink to="/trabajos" className={({ isActive }) => (isActive ? 'active' : '')}>
            Trabajos
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
