// Panel de gestión de productos: listar, crear, editar y eliminar (Clases 10, 11, 13 y 14)
import { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { db, COLECCION_PRODUCTOS } from '../../firebase/config';
import FormularioContainer from '../FormularioContainer/FormularioContainer';
import Cargando from '../ui/Cargando';
import Seo from '../ui/Seo';
import BarraBusqueda from '../ui/BarraBusqueda';
import { useSearch, filtrarPorNombre } from '../../context/SearchContext';
import { BotonEditar, BotonEliminar, ListaGestion, ProductoItem, ProductoInfo } from '../ui/Estilos';
import { formatearPrecio } from '../../utils/formato';

async function traerProductos() {
  const resp = await getDocs(collection(db, COLECCION_PRODUCTOS));
  return resp.docs
    .map((d) => ({ ...d.data(), id: d.id }))
    .sort((a, b) => (a.nombre ?? '').localeCompare(b.nombre ?? ''));
}

const Gestion = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const { busqueda } = useSearch();

  const recargar = () =>
    traerProductos()
      .then(setProductos)
      .catch((error) => {
        console.error(error);
        toast.error('No se pudieron cargar los productos.');
      })
      .finally(() => setCargando(false));

  // Cargamos los productos una sola vez al montar
  useEffect(() => {
    recargar();
  }, []);

  const handleEditClick = (producto) => {
    setProductoAEditar(producto);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarEdicion = () => setProductoAEditar(null);

  const alGuardar = () => {
    setProductoAEditar(null);
    recargar();
  };

  const handleDelete = async (prod) => {
    const confirmacion = window.confirm(`¿Está seguro de que desea eliminar "${prod.nombre}"?`);
    if (!confirmacion) return;
    try {
      await deleteDoc(doc(db, COLECCION_PRODUCTOS, prod.id));
      // Actualizamos el estado local para que desaparezca de la lista
      setProductos((actuales) => actuales.filter((p) => p.id !== prod.id));
      if (productoAEditar?.id === prod.id) setProductoAEditar(null);
      toast.success('Producto eliminado.');
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar el producto.');
    }
  };

  const categorias = [...new Set(productos.map((p) => p.categoria).filter(Boolean))].sort();
  const productosFiltrados = filtrarPorNombre(productos, busqueda);

  return (
    <Container className="py-4">
      <Seo titulo="Gestión de productos" />
      <h1 className="mb-4">Gestión de productos</h1>
      <Row className="g-4">
        <Col xs={12} lg={5}>
          <FormularioContainer
            productoAEditar={productoAEditar}
            onGuardado={alGuardar}
            onCancelar={cancelarEdicion}
            categorias={categorias}
          />
        </Col>
        <Col xs={12} lg={7}>
          <h2 className="h4 mb-3">Lista de productos ({productos.length})</h2>
          <BarraBusqueda />
          {cargando ? (
            <Cargando texto="Cargando productos..." />
          ) : productosFiltrados.length === 0 ? (
            <Alert variant="light">No hay productos para mostrar.</Alert>
          ) : (
            <ListaGestion>
              {productosFiltrados.map((prod) => (
                <ProductoItem
                  key={prod.id}
                  style={productoAEditar?.id === prod.id ? { backgroundColor: '#fff8e1' } : undefined}
                >
                  <ProductoInfo>
                    <strong>{prod.nombre}</strong>
                    <br />
                    <small className="text-muted">
                      {prod.categoria} · {formatearPrecio(prod.precio)} · Stock: {prod.stock}
                    </small>
                  </ProductoInfo>
                  <div>
                    <BotonEditar onClick={() => handleEditClick(prod)} aria-label={`Editar ${prod.nombre}`}>
                      <FaEdit aria-hidden="true" /> Editar
                    </BotonEditar>
                    <BotonEliminar onClick={() => handleDelete(prod)} aria-label={`Eliminar ${prod.nombre}`}>
                      <FaTrash aria-hidden="true" /> Eliminar
                    </BotonEliminar>
                  </div>
                </ProductoItem>
              ))}
            </ListaGestion>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Gestion;
