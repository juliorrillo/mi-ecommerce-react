// Detalle de un producto de Firestore usando su ID (Clase 10)
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { Container, Alert } from 'react-bootstrap';
import { db, COLECCION_PRODUCTOS } from '../../firebase/config';
import Cargando from '../ui/Cargando';
import DetalleProducto from '../Productos/DetalleProducto';

const ProductosNacionalesDetalle = () => {
  const { id } = useParams();
  // Guardamos el id junto al resultado para saber si la respuesta corresponde a la URL actual
  const [resultado, setResultado] = useState({ id: null, producto: null });

  useEffect(() => {
    // doc() crea la referencia al documento; getDoc() lo trae
    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    getDoc(docRef)
      .then((resp) => {
        setResultado({ id, producto: resp.exists() ? { ...resp.data(), id: resp.id } : null });
      })
      .catch((error) => {
        console.error(error);
        setResultado({ id, producto: null });
      });
  }, [id]);

  if (resultado.id !== id) return <Cargando texto="Cargando producto..." />;

  return (
    <Container className="py-4">
      {resultado.producto ? (
        <DetalleProducto producto={resultado.producto} volverA="/productos-nacionales" />
      ) : (
        <Alert variant="warning">
          No se encontró el producto. <Link to="/productos-nacionales">Volver al catálogo</Link>
        </Alert>
      )}
    </Container>
  );
};

export default ProductosNacionalesDetalle;
