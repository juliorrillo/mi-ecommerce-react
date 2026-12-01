// Footer con el equipo cargado desde Firestore (ejercicio Clase 9)
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { db, COLECCION_EQUIPO } from '../../firebase/config';
import TarjetaUsuario from '../Tarjetas/TarjetaUsuario';

export default function Footer() {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    getDocs(collection(db, COLECCION_EQUIPO))
      .then((resp) => setEquipo(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }))))
      .catch((error) => console.error('Error al cargar el equipo:', error))
      .finally(() => setCargando(false));
  }, []);

  return (
    <footer className="footer-tienda mt-auto py-4">
      <Container>
        <h2 className="h5 text-center mb-3">Nuestro equipo</h2>
        {cargando ? (
          <div className="text-center">
            <Spinner animation="border" size="sm" role="status">
              <span className="visually-hidden">Cargando equipo...</span>
            </Spinner>
          </div>
        ) : equipo.length === 0 ? (
          <p className="text-center small">Pronto vas a conocer al equipo.</p>
        ) : (
          <Row className="justify-content-center g-3">
            {equipo.map((integrante) => (
              <Col key={integrante.id} xs={12} sm={6} md={4} lg={3}>
                <TarjetaUsuario {...integrante} />
              </Col>
            ))}
          </Row>
        )}
        <p className="text-center small mt-4 mb-0">&copy; {new Date().getFullYear()} TalentoLab E-Commerce</p>
      </Container>
    </footer>
  );
}
