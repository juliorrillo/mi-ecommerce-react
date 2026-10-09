import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flexGrow: 1, padding: '20px' }}>
        {/* Aquí se renderizará el componente de la ruta activa */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}