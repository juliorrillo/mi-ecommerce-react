// Ruta protegida por sesión y, opcionalmente, por rol (Clase 12)
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Cargando from '../ui/Cargando';

const ProtectedRoute = ({ children, rolesPermitidos }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Mientras se verifica la sesión, no redirigimos (evita mandar al login en una recarga)
  if (loading) return <Cargando />;

  // Sin sesión: al login, recordando a dónde quería ir
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  // Con sesión pero sin el rol necesario: al inicio
  if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
