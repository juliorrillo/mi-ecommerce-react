// Detalle de un producto del catálogo local (productos.json)
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Alert } from 'react-bootstrap';
import Cargando from '../ui/Cargando';
import DetalleProducto from './DetalleProducto';

export default function ProductoDetalle() {
  const { id } = useParams();
  const [resultado, setResultado] = useState({ id: null, producto: null });

  useEffect(() => {
    fetch('/data/productos.json')
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        const encontrado = datos.find((p) => String(p.id) === id) ?? null;
        setResultado({ id, producto: encontrado });
      })
      .catch((error) => {
        console.error('Error:', error);
        setResultado({ id, producto: null });
      });
  }, [id]);

  // Mientras no llegó la respuesta para este id, mostramos el spinner
  if (resultado.id !== id) return <Cargando texto="Cargando detalle..." />;

  return (
    <Container className="py-4">
      {resultado.producto ? (
        <DetalleProducto producto={resultado.producto} volverA="/productos" />
      ) : (
        <Alert variant="warning">
          Producto no encontrado. <Link to="/productos">Volver al catálogo</Link>
        </Alert>
      )}
    </Container>
  );
}
