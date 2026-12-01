import { Link } from 'react-router-dom';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { FaShoppingBag, FaTruck, FaLock, FaHeadset } from 'react-icons/fa';
import Seo from '../ui/Seo';

const BENEFICIOS = [
  { icono: FaTruck, titulo: 'Envíos a todo el país', texto: 'Recibí tu compra donde estés.' },
  { icono: FaLock, titulo: 'Compra segura', texto: 'Tus datos siempre protegidos.' },
  { icono: FaHeadset, titulo: 'Atención personalizada', texto: 'Te ayudamos a elegir.' },
];

export default function Inicio() {
  return (
    <>
      <Seo descripcion="La mejor tecnología y accesorios para potenciar tus proyectos diarios." />
      <section className="hero-tienda py-5">
        <Container className="text-center py-md-5">
          <h1 className="display-5 fw-bold">¡Bienvenidos a TalentoLab!</h1>
          <p className="lead mb-4">
            Encontrá la mejor tecnología y accesorios para potenciar tus proyectos diarios.
          </p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <Button as={Link} to="/productos-nacionales" size="lg" variant="dark">
              <FaShoppingBag className="me-2" aria-hidden="true" />
              Ver productos
            </Button>
            <Button as={Link} to="/productos" size="lg" variant="outline-dark">
              Catálogo destacado
            </Button>
          </div>
        </Container>
      </section>

      <Container className="py-5">
        <Row className="g-4 text-center">
          {BENEFICIOS.map(({ icono: Icono, titulo, texto }) => (
            <Col key={titulo} xs={12} md={4}>
              <Icono size={36} className="mb-2 text-primary" aria-hidden="true" />
              <h2 className="h5">{titulo}</h2>
              <p className="text-muted m-0">{texto}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}
