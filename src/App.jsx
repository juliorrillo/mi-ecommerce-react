import { lazy } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import Layout from './componentes/layout/Layout';
import Inicio from './componentes/Inicio/Inicio';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';
import Seo from './componentes/ui/Seo';
import { SearchProvider } from './context/SearchContext';
import './App.css';

// Carga diferida: cada página se descarga recién cuando se visita (mejora la carga inicial)
const ItemListContainer = lazy(() => import('./componentes/ItemListContainer/ItemListContainer'));
const ItemDetailContainer = lazy(() => import('./componentes/ItemDetailContainer/ItemDetailContainer'));
const Nosotros = lazy(() => import('./componentes/Nosotros/Nosotros'));
const Cart = lazy(() => import('./componentes/Cart/Cart'));
const Gestion = lazy(() => import('./componentes/Gestion/Gestion'));
const GestionCupones = lazy(() => import('./componentes/GestionCupones/GestionCupones'));
const Login = lazy(() => import('./componentes/Login/Login'));
const Registro = lazy(() => import('./componentes/Login/Registro'));
const Perfil = lazy(() => import('./componentes/Perfil/Perfil'));

function NoEncontrado() {
  return (
    <Container className="py-5 text-center">
      <Seo titulo="Página no encontrada" />
      <h1>404</h1>
      <p>La página que buscás no existe.</p>
      <Button as={Link} to="/">
        Volver al inicio
      </Button>
    </Container>
  );
}

function App() {
  return (
    <SearchProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<ItemListContainer titulo="Todos los productos" />} />
          <Route path="/producto/:id" element={<ItemDetailContainer />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* Rutas viejas: redirigen al catálogo */}
          <Route path="/productos-nacionales/*" element={<Navigate to="/productos" replace />} />

          {/* Rutas protegidas */}
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
          <Route
            path="/alta"
            element={
              <ProtectedRoute rolesPermitidos={['admin']}>
                <Gestion />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/cupones"
            element={
              <ProtectedRoute rolesPermitidos={['admin']}>
                <GestionCupones />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </SearchProvider>
  );
}

export default App;
