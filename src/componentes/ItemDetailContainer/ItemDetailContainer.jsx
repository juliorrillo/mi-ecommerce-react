import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { Container, Alert } from 'react-bootstrap';
import { db, COLECCION_PRODUCTOS } from '../../firebase/config';
import Cargando from '../ui/Cargando';
import DetalleProducto from '../Productos/DetalleProducto';

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [resultado, setResultado] = useState({ id: null, producto: null, error: false });

  useEffect(() => {
    getDoc(doc(db, COLECCION_PRODUCTOS, id))
      .then((resp) => {
        setResultado({ id, producto: resp.exists() ? { ...resp.data(), id: resp.id } : null, error: false });
      })
      .catch((error) => {
        console.error(error);
        setResultado({ id, producto: null, error: true });
      });
  }, [id]);

  if (resultado.id !== id) return <Cargando texto="Cargando producto..." />;

  return (
    <Container className="py-4">
      {resultado.producto ? (
        <DetalleProducto producto={resultado.producto} volverA="/productos" />
      ) : resultado.error ? (
        <Alert variant="danger">
          No pudimos cargar el producto. Revisá tu conexión e intentá de nuevo.{' '}
          <Link to="/productos">Volver al catálogo</Link>
        </Alert>
      ) : (
        <Alert variant="warning">
          No se encontró el producto. <Link to="/productos">Volver al catálogo</Link>
        </Alert>
      )}
    </Container>
  );
};

export default ItemDetailContainer;
