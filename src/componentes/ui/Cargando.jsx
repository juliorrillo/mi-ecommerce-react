// Indicador de carga con el Spinner de React-Bootstrap (Clase 14)
import { Spinner } from 'react-bootstrap';

export default function Cargando({ texto = 'Cargando...' }) {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center gap-2"
      style={{ minHeight: '40vh' }}
    >
      <Spinner animation="border" variant="primary" role="status">
        <span className="visually-hidden">{texto}</span>
      </Spinner>
      <span className="text-muted" aria-hidden="true">
        {texto}
      </span>
    </div>
  );
}
