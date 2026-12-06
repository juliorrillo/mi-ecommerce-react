// Tarjeta de producto con React-Bootstrap (Clases 9, 13 y 14).
// Se usa tanto en el catálogo local como en el de Firebase.
import { Link } from 'react-router-dom';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaEye } from 'react-icons/fa';
import ItemCount from '../ui/ItemCount';
import { formatearPrecio } from '../../utils/formato';
import styles from './Item.module.css';

export default function Item({ producto, linkDetalle }) {
  const { nombre, precio, stock, imagen, categoria, oferta } = producto;

  return (
    <Card className={`h-100 position-relative ${styles.card}`}>
      {oferta && (
        <Badge bg="danger" className="position-absolute top-0 end-0 m-2 fs-6 shadow-sm" style={{ zIndex: 1 }}>
          Oferta
        </Badge>
      )}
      <Link to={linkDetalle} aria-label={`Ver detalle de ${nombre}`}>
        <Card.Img variant="top" src={imagen} alt={nombre} className={styles.image} loading="lazy" />
      </Link>
      <Card.Body className="d-flex flex-column text-center">
        {categoria && (
          <Badge bg="info" text="dark" className="align-self-center mb-2">
            {categoria}
          </Badge>
        )}
        <Card.Title as="h3" className="fs-5">
          {nombre}
        </Card.Title>
        <Card.Text className="fw-bold fs-5 mb-1">{formatearPrecio(precio)}</Card.Text>
        <Card.Text className="text-muted small">Stock disponible: {stock}</Card.Text>

        <div className="mt-auto d-flex flex-column gap-2">
          <ItemCount producto={producto} />
          <Button as={Link} to={linkDetalle} variant="outline-dark" aria-label={`Ver detalle de ${nombre}`}>
            <FaEye className="me-2" />
            Ver detalle
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
