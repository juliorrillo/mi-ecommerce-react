// Catálogo desde Firestore (Clase 9) con grilla Bootstrap (Clase 13),
// búsqueda (Clase 13), Spinner y paginación (Clase 14).
import { useState, useEffect } from 'react';
import { collection, getDocs, query, limit, startAfter, orderBy } from 'firebase/firestore';
import { Container, Row, Col, Button, Alert, Spinner } from 'react-bootstrap';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { db, COLECCION_PRODUCTOS } from '../../firebase/config';
import Item from '../Productos/Item';
import Cargando from '../ui/Cargando';
import BarraBusqueda from '../ui/BarraBusqueda';
import Seo from '../ui/Seo';
import { useSearch, filtrarPorNombre } from '../../context/SearchContext';

const PRODUCTOS_POR_PAGINA = 6;

// Trae una página de productos. Si recibe "desde", continúa después de ese documento.
async function traerPagina(desde = null) {
  const productosDB = collection(db, COLECCION_PRODUCTOS);
  const restricciones = [orderBy('nombre'), limit(PRODUCTOS_POR_PAGINA)];
  if (desde) restricciones.splice(1, 0, startAfter(desde));
  const resp = await getDocs(query(productosDB, ...restricciones));
  return {
    productos: resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })),
    ultimoDoc: resp.docs[resp.docs.length - 1] ?? null,
    hayMas: resp.docs.length === PRODUCTOS_POR_PAGINA,
  };
}

const ProductosNacionales = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [cargandoMas, setCargandoMas] = useState(false);
  const [ultimoVisible, setUltimoVisible] = useState(null);
  const [hayMas, setHayMas] = useState(false);
  const [error, setError] = useState(null);
  const { busqueda } = useSearch();

  const aplicarPrimeraPagina = (pagina) => {
    setProductos(pagina.productos);
    setUltimoVisible(pagina.ultimoDoc);
    setHayMas(pagina.hayMas);
    setError(null);
  };

  const manejarError = (err) => {
    console.error('Error al obtener productos: ', err);
    setError('No pudimos cargar los productos. Revisá la conexión con Firebase.');
  };

  // Carga inicial: se ejecuta una sola vez al montar el componente
  useEffect(() => {
    traerPagina()
      .then(aplicarPrimeraPagina)
      .catch(manejarError)
      .finally(() => setCargando(false));
  }, []);

  // Cargar la siguiente página
  const obtenerMasProductos = () => {
    if (!hayMas || cargandoMas) return;
    setCargandoMas(true);
    traerPagina(ultimoVisible)
      .then((pagina) => {
        setProductos((anteriores) => [...anteriores, ...pagina.productos]);
        setUltimoVisible(pagina.ultimoDoc);
        setHayMas(pagina.hayMas);
      })
      .catch(manejarError)
      .finally(() => setCargandoMas(false));
  };

  // Volver a la primera página
  const verMenos = () => {
    setCargando(true);
    traerPagina()
      .then(aplicarPrimeraPagina)
      .catch(manejarError)
      .finally(() => setCargando(false));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtro de búsqueda sobre los productos ya cargados
  const productosFiltrados = filtrarPorNombre(productos, busqueda);

  return (
    <Container className="py-4">
      <Seo
        titulo="Productos nacionales"
        descripcion="Catálogo de productos nacionales: tecnología, hogar, deportes e indumentaria."
      />
      <h1 className="mb-4">Productos nacionales</h1>
      <BarraBusqueda placeholder="Buscar en los productos cargados..." />

      {cargando ? (
        <Cargando texto="Cargando productos..." />
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : productos.length === 0 ? (
        <Alert variant="info">Todavía no hay productos cargados en la base de datos.</Alert>
      ) : (
        <>
          {productosFiltrados.length === 0 ? (
            <Alert variant="light">
              Ningún producto cargado coincide con "{busqueda}".
              {hayMas && ' Probá cargar más productos.'}
            </Alert>
          ) : (
            <Row>
              {productosFiltrados.map((prod) => (
                <Col key={prod.id} xs={12} sm={6} lg={4} className="mb-4">
                  <Item producto={prod} linkDetalle={`/productos-nacionales/${prod.id}`} />
                </Col>
              ))}
            </Row>
          )}

          {/* Paginador */}
          <Row>
            <Col className="text-center d-flex flex-wrap justify-content-center gap-2">
              {productos.length > PRODUCTOS_POR_PAGINA && (
                <Button variant="secondary" onClick={verMenos} aria-label="Mostrar solo la primera página">
                  <FaChevronUp className="me-2" />
                  Ver menos
                </Button>
              )}
              {hayMas ? (
                <Button onClick={obtenerMasProductos} disabled={cargandoMas} aria-label="Cargar más productos">
                  {cargandoMas ? (
                    <Spinner as="span" animation="border" size="sm" role="status" aria-label="Cargando" />
                  ) : (
                    <>
                      <FaChevronDown className="me-2" />
                      Cargar más
                    </>
                  )}
                </Button>
              ) : (
                productos.length > PRODUCTOS_POR_PAGINA && (
                  <Alert variant="light" className="m-0">
                    No hay más productos para mostrar.
                  </Alert>
                )
              )}
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default ProductosNacionales;
