// Catálogo local (productos.json) con grilla mobile-first y búsqueda (Clases 13 y 14)
import { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import Item from '../Productos/Item';
import Cargando from '../ui/Cargando';
import BarraBusqueda from '../ui/BarraBusqueda';
import Seo from '../ui/Seo';
import { useSearch, filtrarPorNombre } from '../../context/SearchContext';

export default function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const { busqueda } = useSearch();

  useEffect(() => {
    fetch('/data/productos.json')
      .then((respuesta) => respuesta.json())
      .then((datos) => setProductos(datos))
      .catch((error) => console.error('Error al cargar:', error))
      .finally(() => setCargando(false));
  }, []);

  const productosFiltrados = filtrarPorNombre(productos, busqueda);

  return (
    <Container className="py-4">
      <Seo titulo="Catálogo" descripcion="Notebooks, monitores y teclados al mejor precio." />
      <h1 className="mb-4">Nuestro catálogo</h1>
      <BarraBusqueda />

      {cargando ? (
        <Cargando texto="Cargando catálogo..." />
      ) : productosFiltrados.length === 0 ? (
        <Alert variant="light">No encontramos productos que coincidan con "{busqueda}".</Alert>
      ) : (
        <Row>
          {productosFiltrados.map((prod) => (
            <Col key={prod.id} xs={12} sm={6} lg={4} className="mb-4">
              <Item producto={prod} linkDetalle={`/producto/${prod.id}`} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
