// Barra de búsqueda con ícono (Clase 13). Usa el SearchContext.
import { InputGroup, Form, Button } from 'react-bootstrap';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useSearch } from '../../context/SearchContext';

export default function BarraBusqueda({ placeholder = 'Buscar productos por nombre...' }) {
  const { busqueda, setBusqueda } = useSearch();

  return (
    <InputGroup className="mb-4">
      <InputGroup.Text aria-hidden="true">
        <FaSearch />
      </InputGroup.Text>
      <Form.Control
        type="search"
        placeholder={placeholder}
        aria-label="Buscar productos por nombre"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      {busqueda && (
        <Button variant="outline-secondary" onClick={() => setBusqueda('')} aria-label="Limpiar búsqueda">
          <FaTimes />
        </Button>
      )}
    </InputGroup>
  );
}
