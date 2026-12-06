import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="footer-tienda mt-auto py-4">
      <Container className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <p className="small m-0">&copy; {new Date().getFullYear()} TalentoLab E-Commerce</p>
        <nav aria-label="Enlaces del pie de página" className="d-flex flex-wrap gap-3 small">
          <Link to="/productos">Productos</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/carrito">Carrito</Link>
        </nav>
      </Container>
    </footer>
  );
}
