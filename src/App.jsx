import { Routes, Route } from 'react-router-dom';
import Layout from './componentes/layout/Layout';
import Inicio from './componentes/Inicio/Inicio';
import ItemListContainer from './componentes/ItemListContainer/ItemListContainer';
import ProductoDetalle from './componentes/Productos/ProductoDetalle';
import Cart from './componentes/Cart/Cart';
import FormularioContainer from './componentes/FormularioContainer/FormularioContainer';
import './App.css';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<Cart />} />
        
        {/* Nueva ruta para dar de alta un producto */}
        <Route path="/alta" element={<FormularioContainer />} /> 
      </Route>
    </Routes>
  );
}

export default App;