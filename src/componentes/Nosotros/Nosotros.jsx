import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { db, COLECCION_EQUIPO } from '../../firebase/config';
import TarjetaUsuario from '../Tarjetas/TarjetaUsuario';
import Cargando from '../ui/Cargando';
import Seo from '../ui/Seo';

export default function Nosotros() {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getDocs(collection(db, COLECCION_EQUIPO))
      .then((resp) => setEquipo(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }))))
      .catch((err) => {
        console.error('Error al cargar el equipo:', err);
        setError('No pudimos cargar el equipo. Intentá de nuevo más tarde.');
      })
      .finally(() => setCargando(false));
  }, []);

  return (
    <Container className="py-4">
      <Seo titulo="Nosotros" descripcion="Conocé al equipo detrás de TalentoLab E-Commerce." />
      <h1 className="mb-2">Nosotros</h1>
      <p className="text-muted mb-4">El equipo que hace posible TalentoLab.</p>

      {cargando ? (
        <Cargando texto="Cargando equipo..." />
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : equipo.length === 0 ? (
        <Alert variant="info">Todavía no hay integrantes cargados.</Alert>
      ) : (
        <Row className="g-3">
          {equipo.map((integrante) => (
            <Col key={integrante.id} xs={12} sm={6} lg={4}>
              <TarjetaUsuario {...integrante} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
