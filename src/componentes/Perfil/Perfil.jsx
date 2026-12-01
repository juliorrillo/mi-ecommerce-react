// Perfil del usuario logueado y cierre de sesión (ejercicio Clase 12)
import { useNavigate } from 'react-router-dom';
import { Container, Button, Badge } from 'react-bootstrap';
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { Panel } from '../ui/Estilos';
import Seo from '../ui/Seo';

const Perfil = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    toast.info('Cerraste sesión');
    navigate('/'); // Bonus: volvemos al inicio
  };

  return (
    <Container className="py-5" style={{ maxWidth: 560 }}>
      <Seo titulo="Mi perfil" />
      <Panel className="text-center">
        <FaUserCircle size={72} className="text-secondary mb-3" aria-hidden="true" />
        <h1 className="h3">¡Hola de nuevo, {user.email}!</h1>
        <p className="mb-4">
          Rol: <Badge bg={user.rol === 'admin' ? 'danger' : 'secondary'}>{user.rol === 'admin' ? 'Administrador' : 'Usuario'}</Badge>
        </p>
        <Button variant="outline-danger" size="lg" onClick={cerrarSesion}>
          <FaSignOutAlt className="me-2" aria-hidden="true" />
          Cerrar sesión
        </Button>
      </Panel>
    </Container>
  );
};

export default Perfil;
