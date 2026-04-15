import { Outlet } from 'react-router-dom';
import MainNav from './MainNav';

const Layout = () => {
  return (
    <div className="app-shell">
      <MainNav />

      <main className="page-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>© 2026 Audi R8 V10 GT Showcase | Created by Andrena Yacoub</p>
      </footer>
    </div>
  );
};

export default Layout;