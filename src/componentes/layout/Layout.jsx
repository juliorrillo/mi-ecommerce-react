import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Header from './Header';
import Footer from './Footer';
import Cargando from '../ui/Cargando';

export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1">
        {/* Acá se renderiza el componente de la ruta activa */}
        <Suspense fallback={<Cargando />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2500} newestOnTop />
    </div>
  );
}
