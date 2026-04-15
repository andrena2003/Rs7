import logo from '../assets/images/AudiLogo.png';
import { NavLink } from 'react-router-dom';


const MainNav = () => {
  return (
    <header className="site-header">
      <div className="site-logo">
        <img
          src={logo}
          alt="Audi logo"
        />
      </div>

      <nav className="main-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Home
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Insights
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default MainNav;
