import { useState, useEffect } from 'react';
import { collection, getDocs, query, limit, startAfter, orderBy, where } from 'firebase/firestore';
import { Container, Row, Col, Button, Alert, Spinner } from 'react-bootstrap';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { db, COLECCION_PRODUCTOS } from '../../firebase/config';
import Item from '../Productos/Item';
import Cargando from '../ui/Cargando';
import BarraBusqueda from '../ui/BarraBusqueda';
import Seo from '../ui/Seo';
import { useSearch, filtrarPorNombre } from '../../context/SearchContext';

const PRODUCTOS_POR_PAGINA = 6;

async function traerPagina(desde = null) {
  const restricciones = [orderBy('nombre')];
  if (desde) restricciones.push(startAfter(desde));
  restricciones.push(limit(PRODUCTOS_POR_PAGINA));
  const resp = await getDocs(query(collection(db, COLECCION_PRODUCTOS), ...restricciones));
  return {
    productos: resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })),
    ultimoDoc: resp.docs[resp.docs.length - 1] ?? null,
    hayMas: resp.docs.length === PRODUCTOS_POR_PAGINA,
  };
}

async function traerOfertas() {
  const resp = await getDocs(query(collection(db, COLECCION_PRODUCTOS), where('oferta', '==', true)));
  const productos = resp.docs
    .map((doc) => ({ ...doc.data(), id: doc.id }))
    .sort((a, b) => (a.nombre ?? '').localeCompare(b.nombre ?? ''));
  return { productos, ultimoDoc: null, hayMas: false };
}

const MENSAJE_ERROR = 'No pudimos cargar los productos. Revisá tu conexión e intentá de nuevo.';

const ItemListContainer = ({ soloOfertas = false, titulo = 'Productos' }) => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [cargandoMas, setCargandoMas] = useState(false);
  const [ultimoVisible, setUltimoVisible] = useState(null);
  const [hayMas, setHayMas] = useState(false);
  const [error, setError] = useState(null);
  const { busqueda } = useSearch();

  const traerPrimera = soloOfertas ? traerOfertas : traerPagina;

  const aplicarPrimeraPagina = (pagina) => {
    setProductos(pagina.productos);
    setUltimoVisible(pagina.ultimoDoc);
    setHayMas(pagina.hayMas);
    setError(null);
  };

  const manejarError = (err) => {
    console.error('Error al obtener productos: ', err);
    setError(MENSAJE_ERROR);
  };

  // Carga inicial
  useEffect(() => {
    const cargar = soloOfertas ? traerOfertas : traerPagina;
    cargar()
      .then(aplicarPrimeraPagina)
      .catch(manejarError)
      .finally(() => setCargando(false));
  }, [soloOfertas]);

  const reintentar = () => {
    setCargando(true);
    traerPrimera()
      .then(aplicarPrimeraPagina)
      .catch(manejarError)
      .finally(() => setCargando(false));
  };

  // Siguiente página
  const obtenerMasProductos = () => {
    if (!hayMas || cargandoMas) return;
    setCargandoMas(true);
    traerPagina(ultimoVisible)
      .then((pagina) => {
        setProductos((anteriores) => [...anteriores, ...pagina.productos]);
        setUltimoVisible(pagina.ultimoDoc);
        setHayMas(pagina.hayMas);
      })
      .catch(() => setError(MENSAJE_ERROR))
      .finally(() => setCargandoMas(false));
  };

  // Volver a la primera página
  const verMenos = () => {
    reintentar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const productosFiltrados = filtrarPorNombre(productos, busqueda);
  const TituloTag = soloOfertas ? 'h2' : 'h1';

  return (
    <Container className="py-4">
      {!soloOfertas && (
        <Seo titulo="Productos" descripcion="Catálogo completo: tecnología, hogar, deportes e indumentaria." />
      )}
      <TituloTag className="mb-4">{titulo}</TituloTag>
      <BarraBusqueda />

      {cargando ? (
        <Cargando texto="Cargando productos..." />
      ) : error ? (
        <Alert variant="danger" className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>{error}</span>
          <Button variant="outline-danger" size="sm" onClick={reintentar}>
            Reintentar
          </Button>
        </Alert>
      ) : productos.length === 0 ? (
        <Alert variant="info">
          {soloOfertas ? 'Por ahora no hay productos en oferta.' : 'Todavía no hay productos cargados.'}
        </Alert>
      ) : (
        <>
          {productosFiltrados.length === 0 ? (
            <Alert variant="light">
              Ningún producto coincide con "{busqueda}".
              {hayMas && ' Probá cargar más productos.'}
            </Alert>
          ) : (
            <Row>
              {productosFiltrados.map((prod) => (
                <Col key={prod.id} xs={12} sm={6} lg={4} className="mb-4">
                  <Item producto={prod} linkDetalle={`/producto/${prod.id}`} />
                </Col>
              ))}
            </Row>
          )}

          {/* Paginador (solo en el listado completo) */}
          {!soloOfertas && (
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
          )}
        </>
      )}
    </Container>
  );
};

export default ItemListContainer;
