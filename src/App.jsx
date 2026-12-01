import { Routes, Route, Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import Layout from './componentes/layout/Layout';
import Inicio from './componentes/Inicio/Inicio';
import ItemListContainer from './componentes/ItemListContainer/ItemListContainer';
import ProductoDetalle from './componentes/Productos/ProductoDetalle';
import ProductosNacionales from './componentes/ProductosNacionales/ProductosNacionales';
import ProductosNacionalesDetalle from './componentes/ProductosNacionales/ProductosNacionalesDetalle';
import Cart from './componentes/Cart/Cart';
import Gestion from './componentes/Gestion/Gestion';
import GestionCupones from './componentes/GestionCupones/GestionCupones';
import Login from './componentes/Login/Login';
import Registro from './componentes/Login/Registro';
import Perfil from './componentes/Perfil/Perfil';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';
import Seo from './componentes/ui/Seo';
import { SearchProvider } from './context/SearchContext';
import './App.css';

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
          <Route path="/productos" element={<ItemListContainer />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/productos-nacionales" element={<ProductosNacionales />} />
          <Route path="/productos-nacionales/:id" element={<ProductosNacionalesDetalle />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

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
