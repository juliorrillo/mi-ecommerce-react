import { Link } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget'; // Importamos el nuevo componente

export default function Header() {
  return (
    <header style={{ backgroundColor: "#8DE2D6", padding: "10px", textAlign: "center" }}>
      <nav>
        <ul style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', listStyle: 'none', margin: 0, padding: 0 }}>
          <li>
            <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Inicio</Link>
          </li>
          <li>
            <Link to="/productos" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Productos</Link>
          </li>
          <li>
            <Link to="/alta" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Alta de Productos</Link>
          </li>
          <li>
            <Link to="/carrito" style={{ textDecoration: 'none' }}>
              <CartWidget /> {/* Usamos el componente aquí */}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}