// Gestión de cupones de descuento: crear, listar y eliminar (ejercicio Clase 10)
import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { Container, Row, Col, Form, Button, Alert, Badge, InputGroup } from 'react-bootstrap';
import { FaTicketAlt, FaTrash, FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { db, COLECCION_CUPONES } from '../../firebase/config';
import Cargando from '../ui/Cargando';
import Seo from '../ui/Seo';
import { BotonEliminar, ListaGestion, ProductoItem, ProductoInfo, Panel } from '../ui/Estilos';

const GestionCupones = () => {
  const [cupones, setCupones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [codigo, setCodigo] = useState('');
  const [porcentaje, setPorcentaje] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Leemos los cupones al montar el componente
  useEffect(() => {
    getDocs(collection(db, COLECCION_CUPONES))
      .then((resp) => setCupones(resp.docs.map((d) => ({ ...d.data(), id: d.id }))))
      .catch((error) => {
        console.error(error);
        toast.error('No se pudieron cargar los cupones.');
      })
      .finally(() => setCargando(false));
  }, []);

  // Crear cupón con addDoc
  const crearCupon = async (e) => {
    e.preventDefault();
    const codigoLimpio = codigo.trim().toUpperCase();
    const valor = Number(porcentaje);

    if (codigoLimpio === '') {
      alert('El código del cupón no puede estar vacío.');
      return;
    }
    if (!Number.isFinite(valor) || valor <= 0 || valor > 100) {
      alert('El porcentaje debe ser un número entre 1 y 100.');
      return;
    }
    if (cupones.some((c) => c.codigo === codigoLimpio)) {
      alert('Ya existe un cupón con ese código.');
      return;
    }

    setEnviando(true);
    try {
      const nuevoCupon = { codigo: codigoLimpio, porcentaje: valor };
      const ref = await addDoc(collection(db, COLECCION_CUPONES), nuevoCupon);
      setCupones((actuales) => [...actuales, { ...nuevoCupon, id: ref.id }]);
      setCodigo('');
      setPorcentaje('');
      toast.success(`Cupón ${codigoLimpio} creado`);
    } catch (error) {
      console.error(error);
      toast.error('No se pudo crear el cupón.');
    } finally {
      setEnviando(false);
    }
  };

  // Eliminar cupón con doc + deleteDoc
  const eliminarCupon = async (cupon) => {
    if (!window.confirm(`¿Eliminar el cupón ${cupon.codigo}?`)) return;
    try {
      await deleteDoc(doc(db, COLECCION_CUPONES, cupon.id));
      setCupones((actuales) => actuales.filter((c) => c.id !== cupon.id));
      toast.success('Cupón eliminado');
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar el cupón.');
    }
  };

  return (
    <Container className="py-4">
      <Seo titulo="Gestión de cupones" />
      <h1 className="mb-4">
        <FaTicketAlt className="me-2" aria-hidden="true" />
        Cupones de descuento
      </h1>
      <Row className="g-4">
        <Col xs={12} lg={5}>
          <Panel>
            <Form onSubmit={crearCupon} noValidate>
              <h2 className="h4 mb-3">Nuevo cupón</h2>
              <Form.Group className="mb-3" controlId="cupon-codigo">
                <Form.Label>Código</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ej: AMIGOS10"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  maxLength={30}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="cupon-porcentaje">
                <Form.Label>Porcentaje de descuento</Form.Label>
                <InputGroup>
                  <Form.Control
                    type="number"
                    placeholder="Ej: 10"
                    min="1"
                    max="100"
                    inputMode="numeric"
                    value={porcentaje}
                    onChange={(e) => setPorcentaje(e.target.value)}
                    required
                  />
                  <InputGroup.Text>%</InputGroup.Text>
                </InputGroup>
              </Form.Group>
              <Button type="submit" variant="success" className="w-100" disabled={enviando}>
                <FaPlus className="me-2" aria-hidden="true" />
                Crear cupón
              </Button>
            </Form>
          </Panel>
        </Col>
        <Col xs={12} lg={7}>
          <h2 className="h4 mb-3">Cupones activos ({cupones.length})</h2>
          {cargando ? (
            <Cargando texto="Cargando cupones..." />
          ) : cupones.length === 0 ? (
            <Alert variant="light">Todavía no hay cupones cargados.</Alert>
          ) : (
            <ListaGestion>
              {cupones.map((cupon) => (
                <ProductoItem key={cupon.id}>
                  <ProductoInfo>
                    <code className="fs-6">{cupon.codigo}</code>{' '}
                    <Badge bg="success">{cupon.porcentaje}% OFF</Badge>
                  </ProductoInfo>
                  <BotonEliminar onClick={() => eliminarCupon(cupon)} aria-label={`Eliminar cupón ${cupon.codigo}`}>
                    <FaTrash aria-hidden="true" /> Eliminar
                  </BotonEliminar>
                </ProductoItem>
              ))}
            </ListaGestion>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default GestionCupones;
