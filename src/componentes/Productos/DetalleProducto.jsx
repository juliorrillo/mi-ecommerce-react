// Vista de detalle reutilizada por el catálogo local y el de Firebase.
import { Link } from 'react-router-dom';
import { Row, Col, Badge, Button } from 'react-bootstrap';
import { FaArrowLeft } from 'react-icons/fa';
import ItemCount from '../ui/ItemCount';
import Seo from '../ui/Seo';
import { Panel } from '../ui/Estilos';
import { formatearPrecio } from '../../utils/formato';

export default function DetalleProducto({ producto, volverA }) {
  return (
    <Panel>
      <Seo
        titulo={producto.nombre}
        descripcion={`Detalles y precio del producto ${producto.nombre}: ${formatearPrecio(producto.precio)}.`}
      />
      <Row className="g-4 align-items-center">
        <Col xs={12} md={6}>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded"
            style={{ maxHeight: 400, objectFit: 'contain', width: '100%' }}
          />
        </Col>
        <Col xs={12} md={6} className="text-center text-md-start">
          {producto.categoria && (
            <Badge bg="info" text="dark" className="mb-2">
              {producto.categoria}
            </Badge>
          )}
          {producto.oferta && (
            <Badge bg="danger" className="mb-2 ms-2">
              Oferta
            </Badge>
          )}
          <h1 className="h2">{producto.nombre}</h1>
          <p className="fs-3 fw-bold">{formatearPrecio(producto.precio)}</p>
          <p className="text-muted">Stock disponible: {producto.stock}</p>
          <div style={{ maxWidth: 320 }} className="mx-auto mx-md-0">
            <ItemCount producto={producto} tamanio="lg" />
          </div>
          <Button as={Link} to={volverA} variant="link" className="mt-3 px-0">
            <FaArrowLeft className="me-2" />
            Volver al catálogo
          </Button>
        </Col>
      </Row>
    </Panel>
  );
}
