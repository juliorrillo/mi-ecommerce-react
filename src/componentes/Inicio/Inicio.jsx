import { Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import { FaShoppingBag, FaTags } from 'react-icons/fa';
import Seo from '../ui/Seo';
import ItemListContainer from '../ItemListContainer/ItemListContainer';

export default function Inicio() {
  return (
    <>
      <Seo descripcion="La mejor tecnología y accesorios para potenciar tus proyectos diarios." />
      <section className="hero-tienda py-5">
        <Container className="text-center py-md-4">
          <h1 className="display-5 fw-bold">¡Bienvenidos a TalentoLab!</h1>
          <p className="lead mb-4">
            Encontrá la mejor tecnología y accesorios para potenciar tus proyectos diarios.
          </p>
          <Button as={Link} to="/productos" size="lg" variant="dark">
            <FaShoppingBag className="me-2" aria-hidden="true" />
            Ver todos los productos
          </Button>
        </Container>
      </section>

      {/* Read de productos filtrando por el campo "oferta: true" */}
      <ItemListContainer
        soloOfertas
        titulo={
          <>
            <FaTags className="me-2 text-danger" aria-hidden="true" />
            Productos en oferta
          </>
        }
      />
    </>
  );
}
